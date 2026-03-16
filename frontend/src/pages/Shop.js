import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const TOAST_DURATION = 2500;

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [filters, setFilters] = useState({
    search: '', category: '', minPrice: '', maxPrice: ''
  });

  const showToast = (msg, type = 'success') => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), TOAST_DURATION);
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.category) params.category = filters.category;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      const { data } = await axios.get('/api/products', { params });
      setProducts(data);
    } catch {
      showToast('Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    axios.get('/api/categories').then(r => setCategories(r.data));
  }, []);

  useEffect(() => {
    const timer = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timer);
  }, [fetchProducts]);

  const updateFilter = (key, val) => setFilters(f => ({ ...f, [key]: val }));
  const clearFilters = () => setFilters({ search: '', category: '', minPrice: '', maxPrice: '' });
  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <div className="shop-page">
      {/* Hero */}
      <div className="shop-hero fade-up">
        <p className="hero-sub">Curated Collection</p>
        <h1 className="hero-title">Discover Products<br />You'll Love</h1>
      </div>

      {/* Filters */}
      <div className="filter-bar fade-up-1">
        <div className="search-wrap">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            className="search-input"
            placeholder="Search products..."
            value={filters.search}
            onChange={e => updateFilter('search', e.target.value)}
          />
        </div>

        <select value={filters.category} onChange={e => updateFilter('category', e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>

        <input type="number" placeholder="Min ₹" value={filters.minPrice}
          onChange={e => updateFilter('minPrice', e.target.value)} style={{ maxWidth: 100 }} />
        <input type="number" placeholder="Max ₹" value={filters.maxPrice}
          onChange={e => updateFilter('maxPrice', e.target.value)} style={{ maxWidth: 100 }} />

        {hasFilters && (
          <button className="btn btn-ghost btn-sm" onClick={clearFilters}>✕ Clear</button>
        )}
      </div>

      {/* Results */}
      <div className="shop-meta fade-up-2">
        {!loading && <span>{products.length} product{products.length !== 1 ? 's' : ''} found</span>}
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🔍</div>
          <h3>No products found</h3>
          <p>Try adjusting your filters</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((p, i) => (
            <div key={p.id} style={{ animationDelay: `${i * 0.05}s` }}>
              <ProductCard product={p} onToast={showToast} />
            </div>
          ))}
        </div>
      )}

      {/* Toasts */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            <span>{t.type === 'success' ? '✓' : '✕'}</span> {t.msg}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
