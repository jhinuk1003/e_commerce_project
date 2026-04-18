import { useState, useEffect, useCallback } from 'react';
import { getProducts, getCategories } from '../services/api';
import ProductCard from '../components/ProductCard';
import SearchAndFilter from '../components/SearchAndFilter';
import SkeletonGrid from '../components/SkeletonGrid';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [productsData, categoriesData] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      setError(err.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory
      ? product.category === activeCategory
      : true;
    return matchesSearch && matchesCategory;
  });

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const handleFilter = useCallback((category) => {
    setActiveCategory(category);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Page Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <h1 className="text-3xl font-black text-brutalist-black uppercase tracking-tight">
            Discover Products 🔥
          </h1>
          <p className="text-sm font-medium text-brutalist-muted mt-1">
            Browse our curated collection of {products.length} products
          </p>
        </div>
        {!loading && !error && (
          <span className="bg-lime border-brutal-2 rounded-md px-3 py-1 text-xs font-black text-brutalist-black shadow-brutal-sm uppercase">
            {filteredProducts.length} Results
          </span>
        )}
      </div>

      {/* Search & Filter */}
      <SearchAndFilter
        categories={categories}
        onSearch={handleSearch}
        onFilter={handleFilter}
        activeCategory={activeCategory}
      />

      {/* Content States */}
      {loading && <SkeletonGrid />}

      {error && <ErrorMessage message={error} onRetry={fetchData} />}

      {!loading && !error && filteredProducts.length === 0 && (
        <EmptyState message="No products found" />
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
