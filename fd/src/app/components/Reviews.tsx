import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Star, MessageSquare, Plus, User } from 'lucide-react';
import { Review, FoodItem, reviewApi, foodApi } from '../lib/api';
import { authStorage } from '../lib/auth';
import { toast } from 'sonner';

export function Reviews() {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const [newReview, setNewReview] = useState({
    foodId: '',
    rating: 5,
    comment: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [reviewsData, foodsData] = await Promise.all([
        reviewApi.getAll(),
        foodApi.getAll(),
      ]);
      setReviews(reviewsData);
      setFoods(foodsData);
    } catch (error) {
      // Silently handle error - API lib provides fallback
      console.warn('Using mock data for reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const user = authStorage.getUser();
    if (!user) {
      toast.error('Please login to submit a review');
      navigate('/login');
      return;
    }

    if (!newReview.foodId) {
      toast.error('Please select a food item');
      return;
    }

    setSubmitting(true);

    try {
      await reviewApi.add({
        userId: user.id,
        foodId: parseInt(newReview.foodId),
        rating: newReview.rating,
        comment: newReview.comment,
      });

      toast.success('Review submitted successfully!');
      setIsDialogOpen(false);
      setNewReview({ foodId: '', rating: 5, comment: '' });
      fetchData(); // Refresh reviews
    } catch (error) {
      console.error('Error submitting review:', error);
      toast.error('Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const getFoodName = (foodId: number) => {
    const food = foods.find(f => f.id === foodId);
    return food?.name || 'Unknown Food';
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating
                ? 'text-yellow-500 fill-yellow-500'
                : 'text-neutral-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const renderRatingSelector = () => {
    return (
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setNewReview({ ...newReview, rating: star })}
            className="p-1 hover:scale-110 transition"
          >
            <Star
              className={`w-8 h-8 ${
                star <= newReview.rating
                  ? 'text-yellow-500 fill-yellow-500'
                  : 'text-neutral-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900 mb-2">Reviews</h1>
            <p className="text-neutral-600">See what others are saying</p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <div>
                <Button className="bg-orange-500 hover:bg-orange-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Write Review
                </Button>
              </div>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Write a Review</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmitReview} className="space-y-5 mt-4">
                <div>
                  <Label>Select Food Item</Label>
                  <Select
                    value={newReview.foodId}
                    onValueChange={(value) =>
                      setNewReview({ ...newReview, foodId: value })
                    }
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Choose a food item" />
                    </SelectTrigger>
                    <SelectContent>
                      {foods.map((food) => (
                        <SelectItem key={food.id} value={food.id.toString()}>
                          {food.name} - {food.category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Rating</Label>
                  <div className="mt-2">{renderRatingSelector()}</div>
                </div>

                <div>
                  <Label htmlFor="comment">Your Review</Label>
                  <Textarea
                    id="comment"
                    value={newReview.comment}
                    onChange={(e) =>
                      setNewReview({ ...newReview, comment: e.target.value })
                    }
                    placeholder="Tell us about your experience..."
                    rows={4}
                    className="mt-1"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-orange-500 hover:bg-orange-600"
                >
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Reviews List */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="h-40 animate-pulse bg-neutral-200" />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <Card className="p-12 text-center">
            <MessageSquare className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-neutral-900 mb-2">
              No reviews yet
            </h2>
            <p className="text-neutral-600 mb-6">
              Be the first to share your experience
            </p>
            <Button
              onClick={() => setIsDialogOpen(true)}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Write First Review
            </Button>
          </Card>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <Card key={review.id} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-full flex-shrink-0">
                    <User className="w-6 h-6 text-orange-500" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg text-neutral-900">
                          User #{review.userId}
                        </h3>
                        <p className="text-sm text-neutral-600">
                          Review for: {getFoodName(review.foodId)}
                        </p>
                      </div>
                      {renderStars(review.rating)}
                    </div>
                    
                    <p className="text-neutral-700 mt-3">
                      {review.comment}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}