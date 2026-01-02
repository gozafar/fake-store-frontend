import {
  createAsyncThunk,
  createSelector,
  createSlice,
} from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchProductById, fetchProducts } from '../../services/productsApi'
import type { PriceSort, Product } from '../../types'
import type { RootState } from '../../store'

type RequestState = 'idle' | 'loading' | 'succeeded' | 'failed'

interface FiltersState {
  search: string
  category: string
  sort: PriceSort
}

interface ProductsState {
  status: RequestState
  detailStatus: RequestState
  error: string | null
  detailError: string | null
  items: Record<number, Product>
  ids: number[]
  categories: string[]
  filters: FiltersState
}

const initialState: ProductsState = {
  status: 'idle',
  detailStatus: 'idle',
  error: null,
  detailError: null,
  items: {},
  ids: [],
  categories: ['all'],
  filters: {
    search: '',
    category: 'all',
    sort: 'none',
  },
}

export const fetchProductsThunk = createAsyncThunk<Product[]>(
  'products/fetchAll',
  async () => {
    return fetchProducts()
  },
)

export const fetchProductByIdThunk = createAsyncThunk<
  Product,
  number,
  { state: RootState }
>('products/fetchById', async (id, { getState }) => {
  const existing = getState().products.items[id]
  if (existing) {
    return existing
  }
  return fetchProductById(id)
})

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.filters.search = action.payload
    },
    setCategory(state, action: PayloadAction<string>) {
      state.filters.category = action.payload
    },
    setSort(state, action: PayloadAction<PriceSort>) {
      state.filters.sort = action.payload
    },
    resetFilters(state) {
      state.filters = initialState.filters
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsThunk.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchProductsThunk.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.error = null

        const products = action.payload
        state.items = products.reduce<Record<number, Product>>((acc, product) => {
          acc[product.id] = product
          return acc
        }, {})
        state.ids = products.map((product) => product.id)

        const uniqueCategories = Array.from(
          new Set(products.map((product) => product.category)),
        ).sort()
        state.categories = ['all', ...uniqueCategories]
      })
      .addCase(fetchProductsThunk.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Failed to load products'
      })
      .addCase(fetchProductByIdThunk.pending, (state) => {
        state.detailStatus = 'loading'
        state.detailError = null
      })
      .addCase(fetchProductByIdThunk.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded'
        state.detailError = null
        const product = action.payload
        state.items[product.id] = product
        if (!state.ids.includes(product.id)) {
          state.ids.push(product.id)
        }
        if (!state.categories.includes(product.category)) {
          const normalizedCategories = [
            ...new Set(
              [...state.categories, product.category].filter(
                (category) => category && category !== 'all',
              ),
            ),
          ].sort()
          state.categories = ['all', ...normalizedCategories]
        }
      })
      .addCase(fetchProductByIdThunk.rejected, (state, action) => {
        state.detailStatus = 'failed'
        state.detailError = action.error.message ?? 'Failed to load product'
      })
  },
})

export const { setSearch, setCategory, setSort, resetFilters } =
  productsSlice.actions

const selectProductsState = (state: RootState) => state.products

export const selectFilters = (state: RootState) => state.products.filters

export const selectAllProducts = createSelector(
  selectProductsState,
  (productsState) =>
    productsState.ids.map((id) => productsState.items[id]).filter(Boolean),
)

export const selectProductById = (state: RootState, id: number) =>
  state.products.items[id]

export const selectCategories = (state: RootState) => state.products.categories

export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectFilters],
  (products, filters) => {
    const query = filters.search.trim().toLowerCase()
    const filtered = products.filter((product) => {
      const matchesSearch =
        query.length === 0 ||
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      const matchesCategory =
        filters.category === 'all' || product.category === filters.category
      return matchesSearch && matchesCategory
    })

    if (filters.sort === 'asc') {
      return [...filtered].sort((a, b) => a.price - b.price)
    }
    if (filters.sort === 'desc') {
      return [...filtered].sort((a, b) => b.price - a.price)
    }
    return filtered
  },
)

export const selectStatus = (state: RootState) => state.products.status
export const selectDetailStatus = (state: RootState) =>
  state.products.detailStatus
export const selectError = (state: RootState) => state.products.error
export const selectDetailError = (state: RootState) =>
  state.products.detailError

export default productsSlice.reducer
