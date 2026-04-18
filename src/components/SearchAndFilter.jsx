import { useMemo, useCallback, useState } from 'react';
import { debounce } from '../utils/debounce';

export default function SearchAndFilter({ categories, onSearch, onFilter, activeCategory }) {
  const [searchValue, setSearchValue] = useState('');

  const debouncedSearch = useMemo(
    () => debounce((value) => onSearch(value), 300),
    [onSearch]
  );

  const handleSearchChange = useCallback(
    (e) => {
      const value = e.target.value;
      setSearchValue(value);
      debouncedSearch(value);
    },
    [debouncedSearch]
  );

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      {/* Search input */}
      <div className="relative flex-1">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">🔍</span>
        <input
          type="text"
          value={searchValue}
          onChange={handleSearchChange}
          placeholder="Search products..."
          className="w-full pl-10 pr-4 py-3 bg-white border-brutal-2 rounded-md shadow-brutal-sm focus:outline-none focus:shadow-brutal focus:ring-0 transition-all duration-150 text-sm font-bold placeholder:font-normal placeholder:text-brutalist-muted"
          id="search-input"
        />
      </div>

      {/* Category filter */}
      <select
        value={activeCategory}
        onChange={(e) => onFilter(e.target.value)}
        className="px-4 py-3 bg-white border-brutal-2 rounded-md shadow-brutal-sm focus:outline-none focus:shadow-brutal transition-all duration-150 text-sm font-bold text-brutalist-black cursor-pointer min-w-[180px] appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%231a1a1a%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_8px_center] bg-no-repeat pr-10"
        id="category-filter"
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
}
