/// <reference types="vitest" />
import { waitFor, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import App from './App'
import { renderWithProviders } from './test/utils'

const mockProducts = [
  {
    id: 1,
    title: 'Comfy Shirt',
    price: 25,
    description: 'A soft cotton shirt',
    category: 'clothing',
    image: 'shirt.png',
  },
  {
    id: 2,
    title: 'Gaming Laptop',
    price: 1200,
    description: 'Powerful laptop for gaming',
    category: 'electronics',
    image: 'laptop.png',
  },
]

describe('App integration', () => {
  beforeEach(() => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockProducts),
    } as Response)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders products and supports search and filter', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />)

    await waitFor(() =>
      expect(screen.getAllByTestId('product-card').length).toBe(2),
    )

    await user.type(screen.getByLabelText('Search'), 'Laptop')
    await waitFor(() =>
      expect(screen.getByText('Gaming Laptop')).toBeInTheDocument(),
    )
    await waitFor(() =>
      expect(screen.queryByText('Comfy Shirt')).not.toBeInTheDocument(),
    )

    await user.clear(screen.getByLabelText('Search'))
    await user.selectOptions(screen.getByLabelText('Category'), 'clothing')

    await waitFor(() =>
      expect(screen.getAllByTestId('product-card').length).toBe(1),
    )
    expect(screen.getByText('Comfy Shirt')).toBeInTheDocument()
  })

  it('favorites a product and shows it on the favorites page', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />)

    await screen.findByText('Comfy Shirt')
    await user.click(screen.getAllByRole('button', { name: /favorite/i })[0])

    await user.click(screen.getByRole('link', { name: /favorites/i }))
    await screen.findByText('Comfy Shirt')
    expect(screen.getAllByTestId('product-card').length).toBe(1)
  })
})
