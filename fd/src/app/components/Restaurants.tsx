import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Star, MapPin, Utensils, Store } from 'lucide-react';
import { Restaurant, restaurantApi } from '../lib/api';
import { toast } from 'sonner';

export function Restaurants() {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const data = await restaurantApi.getAll();
      setRestaurants(data);
      setError(null);
    } catch (error: any) {
      console.error('Error fetching restaurants:', error);
      setError(error.message || 'Failed to connect to backend');
      toast.error('Failed to load restaurants');
    } finally {
      setLoading(false);
    }
  };

  const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    restaurant.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-neutral-900 mb-4">Restaurants</h1>
          <p className="text-neutral-600">Discover amazing restaurants near you</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Store className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search restaurants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Restaurants Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="h-64 animate-pulse bg-neutral-200" />
            ))}
          </div>
        ) : filteredRestaurants.length === 0 ? (
          <Card className="p-12 text-center">
            <Store className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-neutral-900 mb-2">
              No restaurants found
            </h2>
            <p className="text-neutral-600">
              Try adjusting your search
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <Card
                key={restaurant.id}
                className="p-6 hover:shadow-lg transition cursor-pointer"
                onClick={() => navigate('/menu')}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-orange-100 p-4 rounded-xl">
                    <Utensils className="w-8 h-8 text-orange-500" />
                  </div>
                  <div className="flex items-center gap-1 bg-green-100 px-3 py-1.5 rounded-full">
                    <Star className="w-4 h-4 text-green-600 fill-green-600" />
                    <span className="font-semibold text-green-600">
                      {restaurant.rating}
                    </span>
                  </div>
                </div>
                
                <h3 className="font-semibold text-xl mb-3 text-neutral-900">
                  {restaurant.name}
                </h3>
                
                <div className="flex items-center gap-2 text-neutral-600 mb-6">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{restaurant.location}</span>
                </div>

                <Button
                  className="w-full bg-orange-500 hover:bg-orange-600"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('/menu');
                  }}
                >
                  View Menu
                </Button>
              </Card>
            ))}
          </div>
        )}

        {/* Info Card */}
        {!loading && filteredRestaurants.length > 0 && (
          <Card className="mt-12 p-8 bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                Want to partner with us?
              </h3>
              <p className="text-neutral-600 mb-6">
                Join our platform and reach thousands of hungry customers
              </p>
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600"
              >
                Become a Partner
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}