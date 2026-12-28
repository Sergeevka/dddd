
const API_URL = 'http://127.0.0.1:8000'

export type AuthUser = {
  id: number
  helper_id: string
  username: string
  vk_verified: boolean
  created_at: string
}

export type AuthResponse = {
  message: string
  access_token: string
  token_type: string
  user: AuthUser
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string,
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.detail || 'Произошла ошибка')
  }

  return data as T
}

export function register(username: string, password: string) {
  return request<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
}

export function login(username: string, password: string) {
  return request<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
}

export async function getMe(token: string) {
  const result = await request<{ user: AuthUser }>('/auth/me', {}, token)
  return result.user
}

export function logout(token: string) {
  return request<{ message: string }>(
    '/auth/logout',
    { method: 'POST' },
    token,
  )
}
