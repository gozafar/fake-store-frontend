import { useEffect, useState } from 'react'
import { useDebouncedValue } from '../hooks/useDebounce'
import type { PriceSort } from '../types'

type SearchFilterBarProps = {
  search: string
  category: string
  categories: string[]
  sort: PriceSort
  onSearchChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onSortChange: (value: PriceSort) => void
}

const SearchFilterBar = ({
  search,
  category,
  categories,
  sort,
  onSearchChange,
  onCategoryChange,
  onSortChange,
}: SearchFilterBarProps) => {
  const [searchValue, setSearchValue] = useState(search)
  const debouncedSearch = useDebouncedValue(searchValue, 350)

  useEffect(() => {
    setSearchValue(search)
  }, [search])

  useEffect(() => {
    onSearchChange(debouncedSearch)
  }, [debouncedSearch, onSearchChange])

  return (
    <div className="panel controls" role="search">
      <div className="control">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          name="search"
          type="search"
          className="input"
          placeholder="Search products..."
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
        />
      </div>
      <div className="control">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          className="input"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'All categories' : cat}
            </option>
          ))}
        </select>
      </div>
      <div className="control">
        <label htmlFor="sort">Sort by price</label>
        <select
          id="sort"
          name="sort"
          className="input"
          value={sort}
          onChange={(event) =>
            onSortChange(event.target.value as PriceSort)
          }
        >
          <option value="none">Default</option>
          <option value="asc">Low to High</option>
          <option value="desc">High to Low</option>
        </select>
      </div>
    </div>
  )
}

export default SearchFilterBar
