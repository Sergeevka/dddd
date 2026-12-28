export const API_URL = 'http://127.0.0.1:8000'

export type ProductId = 'gos' | 'hud' | 'ai-helper' | 'binder'

export type ProductAccess = {
  product_id: ProductId
  purchased: boolean
  has_access: boolean
  trial_available: boolean
  trial_started_at: string | null
  trial_expires_at: string | null
  access_expires_at: string | null
}

export type AccessResponse = {
  products: ProductAccess[]
}

function getToken(): string | null {
  if (typeof window === 'undefined') return null

  return localStorage.getItem('helper_player_token')
}

function authHeaders(): HeadersInit {
  const token = getToken()

  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

export async function getProductAccess(): Promise<ProductAccess[]> {
  const token = getToken()

  if (!token) {
    throw new Error('Необходимо войти в аккаунт')
  }

  const response = await fetch(`${API_URL}/access`, {
    method: 'GET',
    headers: authHeaders(),
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error('Не удалось получить информацию о доступах')
  }

  const data = await response.json()

  return Array.isArray(data) ? data : data.products ?? []
}

export async function getSingleProductAccess(
  productId: ProductId,
): Promise<ProductAccess> {
  const token = getToken()

  if (!token) {
    throw new Error('Необходимо войти в аккаунт')
  }

  const response = await fetch(`${API_URL}/access/${productId}`, {
    method: 'GET',
    headers: authHeaders(),
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error('Не удалось получить информацию о продукте')
  }

  return response.json()
}

export async function startProductTrial(
  productId: Exclude<ProductId, 'binder'>,
): Promise<ProductAccess> {
  const token = getToken()

  if (!token) {
    throw new Error('Необходимо войти в аккаунт')
  }

  const response = await fetch(`${API_URL}/access/start-trial`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({
      product_id: productId,
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || 'Не удалось активировать пробный период')
  }

  return data
}
