import { combineReducers } from '@reduxjs/toolkit'
import favoritesReducer from './favoritesSlice'
import productsReducer from './productsSlice'

export const rootReducer = combineReducers({
  products: productsReducer,
  favorites: favoritesReducer,
})

export type RootState = ReturnType<typeof rootReducer>
