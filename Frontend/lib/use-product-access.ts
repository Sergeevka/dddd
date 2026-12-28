
'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  getProductAccess,
  startProductTrial,
  type ProductAccess,
  type ProductId,
} from './access'

const AUTH_EVENT = 'helper-player-auth-changed'

export function useProductAccess() {
  const [products, setProducts] = useState<ProductAccess[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const result = await getProductAccess()
      setProducts(result)
    } catch (err) {
      setProducts([])
      setError(
        err instanceof Error ? err.message : 'Ошибка проверки доступа',
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()

    const handleAuthChange = () => {
      void refresh()
    }

    window.addEventListener(AUTH_EVENT, handleAuthChange)

    return () => {
      window.removeEventListener(AUTH_EVENT, handleAuthChange)
    }
  }, [refresh])

  const hasAccess = useCallback(
    (productId: ProductId) => {
      if (productId === 'binder') return true

      return products.some(
        (product) =>
          product.product_id === productId && product.has_access,
      )
    },
    [products],
  )

  const getAccess = useCallback(
    (productId: ProductId) =>
      products.find((product) => product.product_id === productId),
    [products],
  )

  const activateTrial = useCallback(
    async (productId: Exclude<ProductId, 'binder'>) => {
      const result = await startProductTrial(productId)
      await refresh()
      return result
    },
    [refresh],
  )

  return {
    products,
    loading,
    error,
    refresh,
    hasAccess,
    getAccess,
    activateTrial,
  }
}
