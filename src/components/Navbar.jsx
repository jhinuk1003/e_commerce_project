import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();

  return (
    <nav className="sticky top-0 z-50 bg-sunny border-b-4 border-brutalist-black">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brutalist-black rounded-md flex items-center justify-center border-brutal-2 shadow-brutal-sm shadow-brutal-hover transition-all duration-150">
            <svg className="w-6 h-6 text-sunny" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <span className="text-2xl font-extrabold text-brutalist-black tracking-tight uppercase">
            ShopSphere
          </span>
        </Link>

        {/* Right section */}
        <div className="flex items-center gap-3">
          {isAuthenticated && (
            <>
              {/* Cart link */}
              <Link
                to="/cart"
                className="relative bg-white border-brutal-2 rounded-md px-3 py-2 shadow-brutal-sm shadow-brutal-hover transition-all duration-150 flex items-center gap-1.5"
                id="cart-nav-link"
              >
                <svg className="w-5 h-5 text-brutalist-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                <span className="text-sm font-bold hidden sm:inline">Cart</span>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-hot-pink text-white text-xs font-black rounded-full w-6 h-6 flex items-center justify-center border-2 border-brutalist-black" id="cart-badge">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </Link>

              {/* User greeting & logout */}
              <div className="flex items-center gap-2">
                <span className="hidden md:inline bg-mint border-brutal-2 rounded-md px-3 py-1.5 text-sm font-bold text-brutalist-black shadow-brutal-sm">
                  👋 {user?.username}
                </span>
                <button
                  onClick={logout}
                  className="bg-white border-brutal-2 rounded-md px-3 py-1.5 text-sm font-bold text-brutalist-black hover:bg-hot-pink hover:text-white shadow-brutal-sm shadow-brutal-hover transition-all duration-150 cursor-pointer"
                  id="logout-btn"
                >
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
