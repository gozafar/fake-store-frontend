/// <reference types="vitest" />
import { vi } from 'vitest'
import {
  fetchProductsThunk,
  resetFilters,
  selectFilteredProducts,
  setCategory,
  setSearch,
  setSort,
} from '../../store/productsSlice'
import { createTestStore } from '../../test/utils'

const sampleProducts = [
  {
    id: 1,
    title: 'Sample Shirt',
    price: 20,
    description: 'Comfortable cotton shirt',
    category: 'clothing',
    image: 'shirt.png',
  },
  {
    id: 2,
    title: 'Tech Gadget',
    price: 120,
    description: 'Latest tech gadget',
    category: 'electronics',
    image: 'gadget.png',
  },
]

describe('productsSlice', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('updates filters with reducers', () => {
    const store = createTestStore()
    store.dispatch(setSearch('shirt'))
    store.dispatch(setCategory('clothing'))
    store.dispatch(setSort('asc'))

    const state = store.getState().products
    expect(state.filters.search).toBe('shirt')
    expect(state.filters.category).toBe('clothing')
    expect(state.filters.sort).toBe('asc')

    store.dispatch(resetFilters())
    const resetState = store.getState().products
    expect(resetState.filters.search).toBe('')
    expect(resetState.filters.category).toBe('all')
    expect(resetState.filters.sort).toBe('none')
  })

  it('fetches products and normalizes state', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(sampleProducts),
    } as Response)

    const store = createTestStore()
    await store.dispatch(fetchProductsThunk())
    const state = store.getState().products

    expect(state.status).toBe('succeeded')
    expect(state.ids).toEqual([1, 2])
    expect(state.items[1].title).toBe('Sample Shirt')
    expect(state.categories).toContain('clothing')
    expect(state.categories[0]).toBe('all')
  })

  it('derives filtered products with selectors', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(sampleProducts),
    } as Response)

    const store = createTestStore()
    await store.dispatch(fetchProductsThunk())
    store.dispatch(setSearch('tech'))
    store.dispatch(setCategory('electronics'))
    store.dispatch(setSort('desc'))

    const filtered = selectFilteredProducts(store.getState())
    expect(filtered).toHaveLength(1)
    expect(filtered[0].title).toBe('Tech Gadget')
  })

  it('handles fetch failures', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    } as Response)

    const store = createTestStore()
    await store.dispatch(fetchProductsThunk())

    const state = store.getState().products
    expect(state.status).toBe('failed')
    expect(state.error).toContain('500')
  })
})
