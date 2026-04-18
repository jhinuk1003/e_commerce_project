import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }
    if (!password.trim()) {
      setError('Please enter a password');
      return;
    }

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    login(username.trim());
    setIsLoading(false);
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-screen bg-brutalist-bg flex items-center justify-center px-4 relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-sunny border-brutal rounded-md rotate-12 opacity-40"></div>
      <div className="absolute bottom-20 right-16 w-24 h-24 bg-hot-pink border-brutal rounded-full opacity-30"></div>
      <div className="absolute top-1/3 right-10 w-16 h-16 bg-electric-blue border-brutal rounded-md -rotate-6 opacity-30"></div>
      <div className="absolute bottom-10 left-1/4 w-20 h-20 bg-mint border-brutal rounded-md rotate-3 opacity-30"></div>

      <div className="w-full max-w-md fade-in relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brutalist-black border-brutal rounded-md flex items-center justify-center mx-auto mb-4 shadow-brutal-lg">
            <span className="text-3xl">🛍️</span>
          </div>
          <h1 className="text-4xl font-black text-brutalist-black uppercase tracking-tight">
            ShopSphere
          </h1>
          <p className="text-brutalist-muted mt-2 text-sm font-medium">Sign in to explore amazing products</p>
        </div>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white border-brutal rounded-lg shadow-brutal-xl p-8 space-y-5"
          id="login-form"
        >
          {error && (
            <div className="bg-hot-pink/10 text-hot-pink text-sm px-4 py-3 rounded-md border-brutal-2 font-bold" id="login-error">
              ⚠️ {error}
            </div>
          )}

          <div>
            <label htmlFor="username" className="block text-sm font-black text-brutalist-black mb-2 uppercase tracking-wide">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full px-4 py-3 bg-brutalist-bg border-brutal-2 rounded-md focus:outline-none focus:shadow-brutal transition-all duration-150 text-sm font-bold placeholder:font-normal placeholder:text-brutalist-muted"
              autoFocus
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-black text-brutalist-black mb-2 uppercase tracking-wide">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter any password"
              className="w-full px-4 py-3 bg-brutalist-bg border-brutal-2 rounded-md focus:outline-none focus:shadow-brutal transition-all duration-150 text-sm font-bold placeholder:font-normal placeholder:text-brutalist-muted"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-sunny text-brutalist-black font-black py-3.5 rounded-md border-brutal-2 shadow-brutal shadow-brutal-hover shadow-brutal-active transition-all duration-150 uppercase tracking-wider text-lg disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
            id="login-btn"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-5 h-5 border-[3px] border-brutalist-black border-t-transparent rounded-full animate-spin inline-block"></span>
                Signing in...
              </span>
            ) : (
              'Sign In →'
            )}
          </button>

          <p className="text-xs text-center text-brutalist-muted mt-3 font-medium">
            No real auth needed — enter any credentials ✨
          </p>
        </form>
      </div>
    </div>
  );
}
