import type {
  ResponseEnvelope,
  TokenResponse,
  UserResponse,
} from '@/types';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1').replace(/\/+$/, '');

export const TOKEN_KEY = 'garnet_access_token';
export const USER_KEY = 'garnet_user_profile';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export class ApiError extends Error {
  code?: string;
  status: number;
  details?: unknown;

  constructor(message: string, status = 500, code?: string, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

/**
 * Universal API fetcher that unwraps FastAPI ResponseEnvelope<T>
 */
export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${API_BASE}${normalizedPath}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(url, {
      ...options,
      headers,
    });
  } catch (networkErr: unknown) {
    const rawMsg = networkErr instanceof Error ? networkErr.message : 'Koneksi jaringan terputus';
    const isCorsOrRefused =
      rawMsg.toLowerCase().includes('failed to fetch') ||
      rawMsg.toLowerCase().includes('network error') ||
      rawMsg.toLowerCase().includes('networkerror') ||
      rawMsg.toLowerCase().includes('connection refused');

    let helpfulMsg = `Tidak dapat terhubung ke Backend API (${url}): ${rawMsg}`;
    if (isCorsOrRefused) {
      helpfulMsg = `Tidak dapat terhubung ke Backend API (${url}). Pastikan backend Uvicorn sudah aktif di port 8000 dan frontend berjalan di port 5173 (diizinkan oleh aturan CORS backend).`;
    }
    throw new ApiError(helpfulMsg, 0, 'NETWORK_ERROR');
  }

  // Handle 401 Unauthorized
  if (res.status === 401) {
    removeToken();
  }

  let body: ResponseEnvelope<T> | null = null;
  try {
    body = (await res.json()) as ResponseEnvelope<T>;
  } catch {
    if (!res.ok) {
      throw new ApiError(`HTTP Error ${res.status}: ${res.statusText}`, res.status);
    }
  }

  // If response is wrapped in standard envelope
  if (body && typeof body === 'object' && 'success' in body) {
    if (!body.success || !res.ok) {
      const errObj = body.error;
      const errMsg = errObj?.message || `Request gagal dengan kode status HTTP ${res.status}`;
      throw new ApiError(errMsg, res.status, errObj?.code, errObj?.details);
    }
    return body.data as T;
  }

  // Fallback for non-enveloped endpoints
  if (!res.ok) {
    throw new ApiError(`HTTP Error ${res.status}: ${res.statusText}`, res.status);
  }

  return (body as unknown) as T;
}

/**
 * Login user via POST /api/v1/auth/login
 */
export async function login(username: string, password: string): Promise<TokenResponse> {
  const data = await apiFetch<TokenResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });

  if (data?.access_token) {
    setToken(data.access_token);
    if (data.user) {
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    }
  }

  return data;
}

/**
 * Get current authenticated user profile via GET /api/v1/auth/me
 */
export async function getCurrentUser(): Promise<UserResponse> {
  return apiFetch<UserResponse>('/auth/me');
}

/**
 * Logout user
 */
export async function logout(): Promise<void> {
  removeToken();
}
