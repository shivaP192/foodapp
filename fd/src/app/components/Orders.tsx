import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Receipt, Calendar, DollarSign, CheckCircle, Clock, Package } from 'lucide-react';
import { Order, orderApi } from '../lib/api';
import { authStorage } from '../lib/auth';
import { toast } from 'sonner';

export function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = authStorage.getUser();
    
    if (!user) {
      toast.error('Please login to view orders');
      navigate('/login');
      return;
    }

    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const user = authStorage.getUser();
    if (!user) return;

    try {
      const data = await orderApi.getOrders(user.id);
      // Sort by date, newest first
      const sortedOrders = data.sort((a, b) => 
        new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
      );
      setOrders(sortedOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'processing':
        return <Package className="w-5 h-5 text-blue-500" />;
      default:
        return <Clock className="w-5 h-5 text-neutral-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
      case 'delivered':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'processing':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">My Orders</h1>
          <p className="text-neutral-600">
            Track your order history and status
          </p>
        </div>

        {orders.length === 0 ? (
          <Card className="p-12 text-center">
            <Receipt className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-neutral-900 mb-2">
              No orders yet
            </h2>
            <p className="text-neutral-600 mb-6">
              Start ordering delicious food from our menu
            </p>
            <Button
              onClick={() => navigate('/menu')}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Browse Menu
            </Button>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order.id} className="p-6 hover:shadow-lg transition">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div className="flex items-center gap-3 mb-3 md:mb-0">
                    <div className="bg-orange-100 p-3 rounded-lg">
                      <Receipt className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-neutral-900">
                        Order #{order.id}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-neutral-600">
                        <Calendar className="w-4 h-4" />
                        {formatDate(order.orderDate)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      <span className="font-semibold capitalize">{order.status}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-neutral-600">
                      <DollarSign className="w-5 h-5" />
                      <span className="font-semibold text-2xl text-neutral-900">
                        ${order.totalPrice.toFixed(2)}
                      </span>
                    </div>
                    
                    <Button
                      variant="outline"
                      onClick={() => navigate('/menu')}
                      className="text-orange-500 hover:text-orange-600 hover:bg-orange-50"
                    >
                      Order Again
                    </Button>
                  </div>
                </div>

                {/* Optional: Add order items if backend provides them */}
                {/* <div className="mt-4 pt-4 border-t">
                  <p className="text-sm text-neutral-600 mb-2">Items:</p>
                  <div className="space-y-1">
                    {order.items?.map(item => (
                      <p key={item.id} className="text-sm text-neutral-700">
                        {item.quantity}x {item.name}
                      </p>
                    ))}
                  </div>
                </div> */}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
