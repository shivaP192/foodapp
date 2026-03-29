import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Search, Plus } from 'lucide-react';
import { FoodItem, foodApi, cartApi } from '../lib/api';
import { authStorage } from '../lib/auth';
import { toast } from 'sonner';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Menu() {
  const navigate = useNavigate();
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [filteredFoods, setFilteredFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [addingToCart, setAddingToCart] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Mock images for demo
  const foodImages: { [key: string]: string } = {
    'Burger': 'https://images.unsplash.com/photo-1625331725309-83e4f3c1373b?w=400',
    'Pizza': 'https://images.unsplash.com/photo-1546993641-097e8366bba0?w=400',
    'Sushi': 'https://images.unsplash.com/photo-1700324822763-956100f79b0d?w=400',
    'Pasta': 'https://images.unsplash.com/photo-1609166639722-47053ca112ea?w=400',
    'Salad': 'https://images.unsplash.com/photo-1620019989479-d52fcedd99fe?w=400',
    'default': 'https://images.unsplash.com/photo-1625331725309-83e4f3c1373b?w=400',
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  useEffect(() => {
    filterFoods();
  }, [foods, searchQuery, selectedCategory]);

  const fetchFoods = async () => {
    try {
      const data = await foodApi.getAll();
      setFoods(data);
      setFilteredFoods(data);
      setError(null);
    } catch (error: any) {
      console.error('Error fetching foods:', error);
      setError(error.message || 'Failed to connect to backend');
    } finally {
      setLoading(false);
    }
  };

  const filterFoods = () => {
    let filtered = foods;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(food => food.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(food =>
        food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        food.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredFoods(filtered);
  };

  const categories = ['All', ...Array.from(new Set(foods.map(f => f.category)))];

  const handleAddToCart = async (foodId: number) => {
    const user = authStorage.getUser();
    
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }

    setAddingToCart(foodId);

    try {
      await cartApi.add({
        userId: user.id,
        foodId: foodId,
        quantity: 1,
      });
      
      toast.success('Added to cart!');
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart');
    } finally {
      setAddingToCart(null);
    }
  };

  const getFoodImage = (food: FoodItem) => {
    return foodImages[food.category] || foodImages.default;
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-neutral-900 mb-4">Our Menu</h1>
          <p className="text-neutral-600">Discover delicious food from our collection</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search for food..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? 'bg-orange-500 hover:bg-orange-600' : ''}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Food Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="h-96 animate-pulse bg-neutral-200" />
            ))}
          </div>
        ) : filteredFoods.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-neutral-500 text-lg">No food items found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFoods.map((food) => (
              <Card key={food.id} className="overflow-hidden hover:shadow-xl transition">
                <div className="relative h-48 bg-neutral-200">
                  <ImageWithFallback
                    src={getFoodImage(food)}
                    alt={food.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full font-semibold">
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
                  <p className="text-neutral-600 text-sm mb-4 line-clamp-2">
                    {food.description}
                  </p>
                  <Button
                    onClick={() => handleAddToCart(food.id)}
                    disabled={addingToCart === food.id}
                    className="w-full bg-orange-500 hover:bg-orange-600"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    {addingToCart === food.id ? 'Adding...' : 'Add to Cart'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}