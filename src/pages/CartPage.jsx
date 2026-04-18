import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col items-center justify-center gap-6 fade-in">
        <div className="w-24 h-24 bg-lavender border-brutal rounded-md flex items-center justify-center shadow-brutal-lg text-4xl">
          🛒
        </div>
        <h2 className="text-2xl font-black text-brutalist-black uppercase">Your cart is empty</h2>
        <p className="text-sm font-medium text-brutalist-muted">Looks like you haven't added any products yet</p>
        <Link
          to="/"
          className="px-8 py-3 bg-sunny border-brutal-2 text-brutalist-black font-black rounded-md shadow-brutal shadow-brutal-hover shadow-brutal-active transition-all duration-150 uppercase tracking-wide cursor-pointer"
          id="continue-shopping-link"
        >
          Continue Shopping →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black text-brutalist-black uppercase tracking-tight">
            Shopping Cart 🛒
          </h1>
          <p className="text-sm font-medium text-brutalist-muted mt-1">
            {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart
          </p>
        </div>
        <button
          onClick={clearCart}
          className="bg-hot-pink text-white border-brutal-2 rounded-md px-4 py-2 text-sm font-black shadow-brutal-sm shadow-brutal-hover transition-all duration-150 uppercase cursor-pointer"
          id="clear-cart-btn"
        >
          Clear All 🗑️
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border-brutal rounded-lg shadow-brutal p-4 flex gap-4 hover:shadow-brutal-lg transition-all duration-150"
              id={`cart-item-${item.id}`}
            >
              {/* Image */}
              <Link to={`/product/${item.id}`} className="shrink-0">
                <div className="w-24 h-24 bg-brutalist-bg border-brutal-2 rounded-md flex items-center justify-center p-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-auto object-contain"
                  />
                </div>
              </Link>

              {/* Details */}
              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <Link to={`/product/${item.id}`}>
                  <h3 className="text-sm font-black text-brutalist-black hover:underline decoration-[3px] underline-offset-4 transition-all truncate">
                    {item.title}
                  </h3>
                </Link>
                <span className="text-xs font-bold text-brutalist-muted capitalize">{item.category}</span>
                <span className="text-lg font-black text-brutalist-black mt-auto">
                  ₹{(item.price * item.quantity * 83).toFixed(2)}
                </span>
              </div>

              {/* Quantity Controls */}
              <div className="flex flex-col items-end gap-2 shrink-0">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-white border-brutal-2 rounded-md w-8 h-8 flex items-center justify-center text-brutalist-black hover:bg-hot-pink hover:text-white transition-all duration-150 cursor-pointer shadow-brutal-sm shadow-brutal-hover text-sm font-black"
                  id={`remove-item-${item.id}`}
                  title="Remove item"
                >
                  ✕
                </button>

                <div className="flex items-center border-brutal-2 rounded-md mt-auto overflow-hidden">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-9 h-9 flex items-center justify-center font-black text-brutalist-black hover:bg-sunny transition-colors cursor-pointer border-r-2 border-brutalist-black"
                    id={`decrease-qty-${item.id}`}
                  >
                    −
                  </button>
                  <span className="w-10 text-center text-sm font-black text-brutalist-black bg-white">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-9 h-9 flex items-center justify-center font-black text-brutalist-black hover:bg-sunny transition-colors cursor-pointer border-l-2 border-brutalist-black"
                    id={`increase-qty-${item.id}`}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white border-brutal rounded-lg shadow-brutal-lg p-6 sticky top-20">
            <h2 className="text-lg font-black text-brutalist-black uppercase mb-4">Order Summary</h2>

            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-brutalist-muted">Subtotal</span>
                <span className="font-black text-brutalist-black">₹{(totalPrice * 83).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-medium text-brutalist-muted">Shipping</span>
                <span className="font-black text-mint">Free ✨</span>
              </div>
              <hr className="border-2 border-brutalist-black" />
              <div className="flex justify-between items-center">
                <span className="font-black text-brutalist-black uppercase">Total</span>
                <span className="bg-sunny border-brutal-2 rounded-md px-3 py-1.5 text-xl font-black text-brutalist-black shadow-brutal-sm">
                  ₹{(totalPrice * 83).toFixed(2)}
                </span>
              </div>
            </div>

            <button
              className="w-full bg-brutalist-black text-sunny font-black py-3.5 rounded-md border-brutal-2 shadow-brutal shadow-brutal-hover shadow-brutal-active transition-all duration-150 uppercase tracking-wider text-lg cursor-pointer"
              id="checkout-btn"
              onClick={() => alert('Checkout is a demo feature! 🎉')}
            >
              Checkout →
            </button>

            <Link
              to="/"
              className="block text-center text-sm text-brutalist-black hover:underline decoration-[3px] underline-offset-4 font-black mt-4 transition-all uppercase"
              id="back-to-shopping-link"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
