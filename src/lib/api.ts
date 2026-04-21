export type ApiMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api").replace(/\/$/, "");
const TOKEN_KEY = "samaaj_auth_token";

export function getStoredToken() {
  return typeof window === "undefined" ? null : localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (!token) localStorage.removeItem(TOKEN_KEY);
  else localStorage.setItem(TOKEN_KEY, token);
}

async function request<T>(path: string, method: ApiMethod, body?: unknown, token?: string | null): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const authToken = token ?? getStoredToken();
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await response.json() : await response.text();

  if (!response.ok) {
    const message = typeof data === "object" && data && "message" in data ? String((data as { message: string }).message) : "Request failed";
    throw new Error(message);
  }

  return data as T;
}

export const api = {
  get: <T>(path: string, token?: string | null) => request<T>(path, "GET", undefined, token),
  post: <T>(path: string, body?: unknown, token?: string | null) => request<T>(path, "POST", body, token),
  patch: <T>(path: string, body?: unknown, token?: string | null) => request<T>(path, "PATCH", body, token),
  put: <T>(path: string, body?: unknown, token?: string | null) => request<T>(path, "PUT", body, token),
  delete: <T>(path: string, body?: unknown, token?: string | null) => request<T>(path, "DELETE", body, token),
};
