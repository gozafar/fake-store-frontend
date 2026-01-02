import type { PropsWithChildren, ReactElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { render } from '@testing-library/react'
import type { RenderOptions } from '@testing-library/react'
import { setupStore, type PreloadedState } from '../store'
import { Provider } from 'react-redux'

type ExtendedRenderOptions = Omit<RenderOptions, 'queries'> & {
  route?: string
  preloadedState?: PreloadedState
  withRouter?: boolean
}

export function createTestStore(preloadedState?: PreloadedState) {
  return setupStore(preloadedState)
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
