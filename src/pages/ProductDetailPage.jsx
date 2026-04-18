import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const CATEGORY_COLORS = {
  "men's clothing": 'bg-electric-blue text-white',
  "women's clothing": 'bg-hot-pink text-white',
  electronics: 'bg-lavender text-brutalist-black',
  jewelery: 'bg-sunny text-brutalist-black',
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} onRetry={() => navigate(0)} />;
  if (!product) return <ErrorMessage message="Product not found" />;

  const categoryColor = CATEGORY_COLORS[product.category] || 'bg-mint text-brutalist-black';

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 fade-in">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm font-bold text-brutalist-muted mb-6">
        <Link to="/" className="hover:text-brutalist-black hover:underline decoration-[3px] underline-offset-4 transition-all">← Products</Link>
        <span className="text-brutalist-black">/</span>
        <span className="text-brutalist-black truncate max-w-xs">{product.title}</span>
      </nav>

      <div className="bg-white border-brutal rounded-lg shadow-brutal-xl overflow-hidden">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image Section */}
          <div className="bg-brutalist-bg border-b-[3px] md:border-b-0 md:border-r-[3px] border-brutalist-black p-8 md:p-12 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-80 md:max-h-96 object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Details Section */}
          <div className="p-6 md:p-10 flex flex-col gap-5">
            {/* Category badge */}
            <span className={`inline-block text-xs px-3 py-1.5 rounded-md font-black capitalize w-fit border-2 border-brutalist-black ${categoryColor}`}>
              {product.category}
            </span>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-black text-brutalist-black leading-tight uppercase">
              {product.title}
            </h1>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-lg">
                      {i < Math.round(product.rating.rate) ? '⭐' : '☆'}
                    </span>
                  ))}
                </div>
                <span className="bg-brutalist-bg border-brutal-2 rounded-md px-2 py-0.5 text-xs font-bold">
                  {product.rating.rate}/5 · {product.rating.count} reviews
                </span>
              </div>
            )}

            {/* Price */}
            <div className="bg-sunny border-brutal-2 rounded-md px-4 py-3 inline-block w-fit shadow-brutal-sm">
              <span className="text-3xl font-black text-brutalist-black">
                ₹{(product.price * 83).toFixed(2)}
              </span>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-sm font-black text-brutalist-black mb-2 uppercase tracking-wide">Description</h2>
              <p className="text-sm text-brutalist-muted leading-relaxed font-medium">
                {product.description}
              </p>
            </div>

            {/* Add to Cart */}
            <div className="mt-auto pt-4 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                className={`flex-1 font-black py-3.5 rounded-md border-brutal-2 transition-all duration-150 uppercase tracking-wider cursor-pointer text-lg ${
                  addedToCart
                    ? 'bg-mint text-brutalist-black shadow-brutal-sm'
                    : 'bg-brutalist-black text-sunny shadow-brutal shadow-brutal-hover shadow-brutal-active'
                }`}
                id="add-to-cart-btn"
              >
                {addedToCart ? '✓ Added to Cart!' : 'Add to Cart ➕'}
              </button>
              <Link
                to="/cart"
                className="px-6 py-3.5 bg-white border-brutal-2 text-brutalist-black hover:bg-brutalist-bg font-black rounded-md transition-all duration-150 uppercase text-center shadow-brutal-sm shadow-brutal-hover"
                id="view-cart-link"
              >
                View Cart 🛒
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
