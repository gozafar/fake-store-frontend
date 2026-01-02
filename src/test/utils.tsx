import type { PropsWithChildren, ReactElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import { render } from '@testing-library/react'
import type { RenderOptions } from '@testing-library/react'
import favoritesReducer from '../features/favorites/favoritesSlice'
import productsReducer from '../features/products/productsSlice'
import type { RootState } from '../store'
import { Provider } from 'react-redux'

type ExtendedRenderOptions = Omit<RenderOptions, 'queries'> & {
  route?: string
  preloadedState?: Partial<RootState>
  withRouter?: boolean
}

export function createTestStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: {
      products: productsReducer,
      favorites: favoritesReducer,
    },
    preloadedState,
  })
}

export function renderWithProviders(
  ui: ReactElement,
  {
    route = '/',
    preloadedState,
    withRouter = false,
    ...renderOptions
  }: ExtendedRenderOptions = {},
) {
  const store = createTestStore(preloadedState)

  function Wrapper({ children }: PropsWithChildren) {
    const content = withRouter ? (
      <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
    ) : (
      children
    )

    return (
      <Provider store={store}>
        {content}
      </Provider>
    )
  }

  return {
    store,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  }
}
