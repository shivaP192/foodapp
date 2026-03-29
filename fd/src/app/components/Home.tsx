import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Star, MapPin, Utensils, ShoppingBag } from 'lucide-react';
import { FoodItem, Restaurant, foodApi, restaurantApi } from '../lib/api';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Home() {
  const navigate = useNavigate();
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [foodsData, restaurantsData] = await Promise.all([
          foodApi.getAll(),
          restaurantApi.getAll(),
        ]);
        setFoods(foodsData.slice(0, 6)); // Show first 6 items
        setRestaurants(restaurantsData.slice(0, 4)); // Show first 4 restaurants
        setError(null);
      } catch (error: any) {
        console.error('Error fetching data:', error);
        setError(error.message || 'Failed to connect to backend. Please make sure Spring Boot is running on http://localhost:8080');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Mock images for demo (since backend doesn't provide images)
  const foodImages = [
    "https://images.unsplash.com/photo-1625331725309-83e4f3c1373b?w=400",
    "https://images.unsplash.com/photo-1546993641-097e8366bba0?w=400",
    "https://images.unsplash.com/photo-1700324822763-956100f79b0d?w=400",
    "https://images.unsplash.com/photo-1609166639722-47053ca112ea?w=400",
    "https://images.unsplash.com/photo-1620019989479-d52fcedd99fe?w=400",
    "https://images.unsplash.com/photo-1625331725309-83e4f3c1373b?w=400",
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Delicious Food Delivered to Your Door
            </h1>
            <p className="text-xl mb-8 text-orange-50">
              Order from the best restaurants in your area
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate('/menu')}
                className="bg-white text-orange-500 hover:bg-orange-50 text-lg px-8"
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                Order Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/restaurants')}
                className="border-white text-white hover:bg-white/10 text-lg px-8"
              >
                View Restaurants
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Restaurants */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-neutral-900">
            Popular Restaurants
          </h2>
          <Button
            variant="ghost"
            onClick={() => navigate('/restaurants')}
            className="text-orange-500 hover:text-orange-600"
          >
            View All →
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="h-48 animate-pulse bg-neutral-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {restaurants.map((restaurant) => (
              <Card
                key={restaurant.id}
                className="p-6 hover:shadow-lg transition cursor-pointer"
                onClick={() => navigate('/menu')}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Utensils className="w-6 h-6 text-orange-500" />
                  </div>
                  <div className="flex items-center gap-1 bg-green-100 px-2 py-1 rounded">
                    <Star className="w-4 h-4 text-green-600 fill-green-600" />
                    <span className="text-sm font-semibold text-green-600">
                      {restaurant.rating}
                    </span>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2 text-neutral-900">
                  {restaurant.name}
                </h3>
                <div className="flex items-center gap-2 text-neutral-600 text-sm">
                  <MapPin className="w-4 h-4" />
                  {restaurant.location}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Featured Food Items */}
      <div className="bg-neutral-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-neutral-900">
              Featured Dishes
            </h2>
            <Button
              variant="ghost"
              onClick={() => navigate('/menu')}
              className="text-orange-500 hover:text-orange-600"
            >
              View Full Menu →
            </Button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="h-96 animate-pulse bg-neutral-200" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {foods.map((food, index) => (
                <Card
                  key={food.id}
                  className="overflow-hidden hover:shadow-xl transition cursor-pointer"
                  onClick={() => navigate('/menu')}
                >
                  <div className="relative h-48 bg-neutral-200">
                    <ImageWithFallback
                      src={foodImages[index]}
                      alt={food.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      ${food.price.toFixed(2)}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg text-neutral-900">
                        {food.name}
                      </h3>
                      <span className="text-xs bg-neutral-200 px-2 py-1 rounded">
                        {food.category}
                      </span>
                    </div>
                    <p className="text-neutral-600 text-sm line-clamp-2 mb-4">
                      {food.description}
                    </p>
                    <Button
                      className="w-full bg-orange-500 hover:bg-orange-600"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/menu');
                      }}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Order?
          </h2>
          <p className="text-xl mb-8 text-orange-50">
            Join thousands of satisfied customers enjoying delicious food
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/menu')}
            className="bg-white text-orange-500 hover:bg-orange-50 text-lg px-12"
          >
            Browse Menu
          </Button>
        </div>
      </div>
    </div>
  );
}