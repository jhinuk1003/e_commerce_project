import { Link } from 'react-router-dom';
import { truncate } from '../utils/truncate';
import { useCart } from '../context/CartContext';

const CATEGORY_COLORS = {
  "men's clothing": 'bg-electric-blue text-white',
  "women's clothing": 'bg-hot-pink text-white',
  electronics: 'bg-lavender text-brutalist-black',
  jewelery: 'bg-sunny text-brutalist-black',
};

export default function ProductCard({ product, index }) {
  const { addToCart } = useCart();
  const categoryColor = CATEGORY_COLORS[product.category] || 'bg-mint text-brutalist-black';

  return (
    <div
      className="stagger-in bg-brutalist-card border-brutal rounded-lg shadow-brutal hover:shadow-brutal-sm transition-all duration-150 p-4 flex flex-col gap-3 group"
      style={{ animationDelay: `${index * 60}ms` }}
      id={`product-card-${product.id}`}
    >
      {/* Image */}
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative h-44 flex items-center justify-center p-4 bg-brutalist-bg border-brutal-2 rounded-md overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-auto object-contain group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
        </div>
      </Link>

      {/* Info */}
      <div className="flex flex-col gap-2 flex-1">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-bold text-brutalist-black leading-tight hover:underline decoration-4 underline-offset-2 transition-all duration-200" title={product.title}>
            {truncate(product.title, 45)}
          </h3>
        </Link>

        <span className={`inline-block text-xs px-2.5 py-1 rounded-md font-bold capitalize w-fit border-2 border-brutalist-black ${categoryColor}`}>
          {product.category}
        </span>

        <div className="flex items-center gap-1 mt-auto">
          <span className="text-xl font-black text-brutalist-black">₹{(product.price * 83).toFixed(2)}</span>
          {product.rating && (
            <span className="ml-auto flex items-center gap-1 text-xs font-bold bg-sunny border-2 border-brutalist-black rounded-md px-1.5 py-0.5">
              ⭐ {product.rating.rate}
            </span>
          )}
        </div>
      </div>

      {/* Add to Cart */}
      <button
        onClick={() => addToCart(product)}
        className="w-full bg-brutalist-black text-sunny text-sm font-black py-2.5 rounded-md border-brutal-2 shadow-brutal-sm shadow-brutal-hover shadow-brutal-active transition-all duration-150 uppercase tracking-wide cursor-pointer"
        id={`add-to-cart-${product.id}`}
      >
        Add to Cart ➕
      </button>
    </div>
  );
}
