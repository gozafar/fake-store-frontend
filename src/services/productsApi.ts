import type { Product } from '../types'

const BASE_URL = 'https://fakestoreapi.com'

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = `Request failed with status ${response.status}`
    throw new Error(message)
  }
  return response.json() as Promise<T>
}

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/products`)
  return handleResponse<Product[]>(response)
}

export async function fetchProductById(id: number): Promise<Product> {
  const response = await fetch(`${BASE_URL}/products/${id}`)
  return handleResponse<Product>(response)
}
