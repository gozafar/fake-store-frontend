/// <reference types="vitest" />
import favoritesReducer, {
  clearFavorites,
  toggleFavorite,
} from '../../store/favoritesSlice'

describe('favoritesSlice', () => {
  it('toggles favorites', () => {
    const initial = favoritesReducer(undefined, { type: 'unknown' })
    const added = favoritesReducer(initial, toggleFavorite(1))
    expect(added.ids).toContain(1)

    const removed = favoritesReducer(added, toggleFavorite(1))
    expect(removed.ids).toEqual([])
  })

  it('clears favorites', () => {
    const state = favoritesReducer(
      { ids: [1, 2, 3] },
      clearFavorites(),
    )
    expect(state.ids).toEqual([])
  })
})
