import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, SlidersHorizontal } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../config/supabase';
import { MARKETPLACE_CATEGORIES } from '../../config/constants';
import Button from '../../components/common/Button';
import ProductCard from '../../components/marketplace/ProductCard';
import CategoryFilter from '../../components/marketplace/CategoryFilter';
import SearchBar from '../../components/marketplace/SearchBar';
import './Marketplace.css';

const Marketplace = () => {
  const { profile } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, sortBy, profile]);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      let query = supabase
        .from('marketplace_products')
        .select(`
          *,
          profiles:user_id (
            id,
            full_name,
            username,
            avatar_url,
            verified
          )
        `)
        .eq('status', 'active');

      // Filter by village
      if (profile?.village_id) {
        query = query.eq('village_id', profile.village_id);
      }

      // Filter by category
      if (selectedCategory !== 'All') {
        query = query.eq('category', selectedCategory);
      }

      // Apply sorting
      if (sortBy === 'newest') {
        query = query.order('created_at', { ascending: false });
      } else if (sortBy === 'price_low') {
        query = query.order('price', { ascending: true });
      } else if (sortBy === 'price_high') {
        query = query.order('price', { ascending: false });
      }

      query = query.limit(50);

      const { data, error } = await query;

      if (error) throw error;

      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      const filtered = products.filter(product =>
        product.title.toLowerCase().includes(query.toLowerCase()) ||
        product.description?.toLowerCase().includes(query.toLowerCase())
      );
      setProducts(filtered);
    } else {
      fetchProducts();
    }
  };

  const filteredProducts = searchQuery
    ? products.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products;

  return (
    <div className="marketplace-page">
      <div className="marketplace-header">
        <div className="header-content">
          <h1 className="marketplace-title">Marketplace</h1>
          <p className="marketplace-subtitle">
            Buy and sell in {profile?.village || 'your village'}
          </p>
        </div>
        <Link to="/marketplace/create">
          <Button icon={<Plus size={18} />}>
            Sell Something
          </Button>
        </Link>
      </div>

      <SearchBar onSearch={handleSearch} />

      <div className="marketplace-controls">
        <CategoryFilter
          categories={['All', ...MARKETPLACE_CATEGORIES]}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <div className="sort-controls">
          <label htmlFor="sort">Sort by:</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="newest">Newest First</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="products-container">
        {loading ? (
          <div className="loading-state">
            <div className="skeleton-product"></div>
            <div className="skeleton-product"></div>
            <div className="skeleton-product"></div>
            <div className="skeleton-product"></div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🛍️</div>
            <h3>No products found</h3>
            <p>
              {searchQuery
                ? 'Try adjusting your search or filters'
                : 'Be the first to list something for sale!'}
            </p>
            <Link to="/marketplace/create">
              <Button icon={<Plus size={18} />}>
                List Your First Item
              </Button>
            </Link>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Marketplace;
