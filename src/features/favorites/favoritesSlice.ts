import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../store'

interface FavoritesState {
  ids: number[]
}

const initialState: FavoritesState = {
  ids: [],
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<number>) {
      const id = action.payload
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((item) => item !== id)
      } else {
        state.ids.push(id)
      }
    },
    clearFavorites(state) {
      state.ids = []
    },
  },
})

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions

export const selectFavoriteIds = (state: RootState) => state.favorites.ids
export const selectIsFavorite = (state: RootState, id: number) =>
  state.favorites.ids.includes(id)

export default favoritesSlice.reducer
