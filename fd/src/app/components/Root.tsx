import { Outlet, useNavigate, useLocation } from 'react-router';
import { Button } from './ui/button';
import { ShoppingCart, User, Utensils, Home as HomeIcon, Receipt, Star, Store } from 'lucide-react';
import { authStorage } from '../lib/auth';
import { useEffect, useState } from 'react';
import { BackendStatusBanner } from './BackendStatusBanner';
import { toast } from 'sonner';

export function Root() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(authStorage.getUser());
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    setUser(authStorage.getUser());
    
    // Update cart count
    const updateCartCount = () => {
      const currentUser = authStorage.getUser();
      if (currentUser) {
        fetch(`http://localhost:8080/api/cart/${currentUser.id}`)
          .then(res => res.json())
          .then(items => setCartCount(items.length))
          .catch(() => setCartCount(0));
      }
    };
    
    // Update user info when user logs in/out
    const updateUser = () => {
      setUser(authStorage.getUser());
    };
    
    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);
    window.addEventListener('userUpdated', updateUser);
    
    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
      window.removeEventListener('userUpdated', updateUser);
    };
  }, [location]);

  const handleLogout = () => {
    authStorage.clearUser();
    setUser(null);
    setCartCount(0);
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => navigate('/')}
            >
              <Utensils className="w-8 h-8 text-orange-500" />
              <span className="text-xl font-bold text-neutral-900">FoodApp</span>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-neutral-700 hover:text-orange-500 transition"
              >
                <HomeIcon className="w-5 h-5" />
                Home
              </button>
              <button
                onClick={() => navigate('/restaurants')}
                className="flex items-center gap-2 text-neutral-700 hover:text-orange-500 transition"
              >
                <Store className="w-5 h-5" />
                Restaurants
              </button>
              <button
                onClick={() => navigate('/menu')}
                className="flex items-center gap-2 text-neutral-700 hover:text-orange-500 transition"
              >
                <Utensils className="w-5 h-5" />
                Menu
              </button>
              <button
                onClick={() => navigate('/reviews')}
                className="flex items-center gap-2 text-neutral-700 hover:text-orange-500 transition"
              >
                <Star className="w-5 h-5" />
                Reviews
              </button>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {user ? (
                <>
                  <button
                    onClick={() => navigate('/cart')}
                    className="relative p-2 text-neutral-700 hover:text-orange-500 transition"
                  >
                    <ShoppingCart className="w-6 h-6" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => navigate('/orders')}
                    className="p-2 text-neutral-700 hover:text-orange-500 transition"
                  >
                    <Receipt className="w-6 h-6" />
                  </button>
                  <div className="flex items-center gap-3 ml-2">
                    <div className="flex items-center gap-2">
                      <User className="w-5 h-5 text-neutral-600" />
                      <span className="text-sm text-neutral-700">{user.name}</span>
                    </div>
                    <Button 
                      onClick={handleLogout}
                      variant="outline"
                      size="sm"
                    >
                      Logout
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <Button 
                    onClick={() => navigate('/login')}
                    variant="ghost"
                  >
                    Login
                  </Button>
                  <Button 
                    onClick={() => navigate('/register')}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Backend Status Banner */}
      <BackendStatusBanner />

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Utensils className="w-6 h-6 text-orange-500" />
              <span className="text-lg font-semibold">FoodApp</span>
            </div>
            <div className="text-neutral-400 text-sm">
              © 2026 FoodApp. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}