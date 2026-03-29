import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Trash2, ShoppingCart, Minus, Plus } from 'lucide-react';
import { CartItem, FoodItem, cartApi, foodApi, orderApi } from '../lib/api';
import { authStorage } from '../lib/auth';
import { toast } from 'sonner';

interface CartItemWithFood extends CartItem {
  food?: FoodItem;
}

export function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItemWithFood[]>([]);
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  useEffect(() => {
    const user = authStorage.getUser();
    
    if (!user) {
      toast.error('Please login to view cart');
      navigate('/login');
      return;
    }

    fetchCart();
  }, []);

  const fetchCart = async () => {
    const user = authStorage.getUser();
    if (!user) return;

    try {
      const [cartData, foodsData] = await Promise.all([
        cartApi.getCart(user.id),
        foodApi.getAll(),
      ]);

      setFoods(foodsData);
      
      // Merge cart items with food details
      const itemsWithFood = cartData.map(item => ({
        ...item,
        food: foodsData.find(f => f.id === item.foodId),
      }));
      
      setCartItems(itemsWithFood);
    } catch (error) {
      console.error('Error fetching cart:', error);
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = async (itemId: number) => {
    try {
      await cartApi.removeItem(itemId);
      setCartItems(cartItems.filter(item => item.id !== itemId));
      toast.success('Item removed from cart');
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (error) {
      console.error('Error removing item:', error);
      toast.error('Failed to remove item');
    }
  };

  const handleClearCart = async () => {
    const user = authStorage.getUser();
    if (!user) return;

    try {
      await cartApi.clearCart(user.id);
      setCartItems([]);
      toast.success('Cart cleared');
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (error) {
      console.error('Error clearing cart:', error);
      toast.error('Failed to clear cart');
    }
  };

  const handlePlaceOrder = async () => {
    const user = authStorage.getUser();
    if (!user) return;

    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setPlacingOrder(true);

    try {
      const response = await orderApi.placeOrder(user.id);
      toast.success(response.message || 'Order placed successfully!');
      setCartItems([]);
      window.dispatchEvent(new Event('cartUpdated'));
      navigate('/orders');
    } catch (error) {
      console.error('Error placing order:', error);
      toast.error('Failed to place order');
    } finally {
      setPlacingOrder(false);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.food?.price || 0;
      return total + (price * item.quantity);
    }, 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading cart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Shopping Cart</h1>
          <p className="text-neutral-600">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        {cartItems.length === 0 ? (
          <Card className="p-12 text-center">
            <ShoppingCart className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-neutral-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-neutral-600 mb-6">
              Add some delicious food items to get started
            </p>
            <Button
              onClick={() => navigate('/menu')}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Browse Menu
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id} className="p-6">
                  <div className="flex gap-6">
                    <div className="w-24 h-24 bg-neutral-200 rounded-lg flex-shrink-0">
                      {/* Food image placeholder */}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-lg text-neutral-900">
                            {item.food?.name || 'Unknown Item'}
                          </h3>
                          <p className="text-sm text-neutral-600">
                            {item.food?.category}
                          </p>
                        </div>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-red-500 hover:text-red-600 p-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center gap-3 bg-neutral-100 rounded-lg p-1">
                          <button
                            className="p-1 hover:bg-neutral-200 rounded"
                            disabled
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-3 font-semibold">{item.quantity}</span>
                          <button
                            className="p-1 hover:bg-neutral-200 rounded"
                            disabled
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-sm text-neutral-600">
                            ${item.food?.price.toFixed(2)} each
                          </p>
                          <p className="text-lg font-semibold text-neutral-900">
                            ${((item.food?.price || 0) * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}

              <Button
                variant="outline"
                onClick={handleClearCart}
                className="w-full text-red-500 hover:text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Cart
              </Button>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                <h2 className="text-xl font-semibold text-neutral-900 mb-6">
                  Order Summary
                </h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-neutral-600">
                    <span>Subtotal</span>
                    <span>${calculateTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-600">
                    <span>Delivery Fee</span>
                    <span>$5.00</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-lg font-semibold text-neutral-900">
                    <span>Total</span>
                    <span>${(calculateTotal() + 5).toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  onClick={handlePlaceOrder}
                  disabled={placingOrder}
                  className="w-full bg-orange-500 hover:bg-orange-600"
                >
                  {placingOrder ? 'Placing Order...' : 'Place Order'}
                </Button>

                <Button
                  variant="outline"
                  onClick={() => navigate('/menu')}
                  className="w-full mt-3"
                >
                  Continue Shopping
                </Button>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
