// API Configuration
const API_BASE_URL = 'http://localhost:8080/api';

// Types
export interface User {
  id: number;
  name: string;
  email: string;
  address: string;
  phone: string;
}

export interface FoodItem {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image?: string;
}

export interface CartItem {
  id: number;
  userId: number;
  foodId: number;
  quantity: number;
}

export interface Order {
  id: number;
  userId: number;
  status: string;
  totalPrice: number;
  orderDate: string;
}

export interface Restaurant {
  id: number;
  name: string;
  location: string;
  rating: number;
}

export interface Review {
  id: number;
  userId: number;
  foodId: number;
  rating: number;
  comment: string;
}

// Auth APIs
export const authApi = {
  register: async (data: {
    name: string;
    email: string;
    password: string;
    address: string;
    phone: string;
  }) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || `Registration failed with status: ${response.status}`);
    }
    
    return response.json();
  },

  login: async (data: { email: string; password: string }) => {
    console.log('Attempting backend login...');
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || `Login failed with status: ${response.status}`);
    }
    
    const result = await response.json();
    console.log('Login response:', result);
    return result;
  },
};

// Food APIs
export const foodApi = {
  getAll: async (): Promise<FoodItem[]> => {
    const response = await fetch(`${API_BASE_URL}/food`);
    if (!response.ok) {
      throw new Error('Failed to fetch foods. Make sure backend is running.');
    }
    return response.json();
  },
};

// Cart APIs
export const cartApi = {
  add: async (data: { userId: number; foodId: number; quantity: number }) => {
    const response = await fetch(`${API_BASE_URL}/cart/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error('Failed to add item to cart');
    }
    
    return response.json();
  },

  getCart: async (userId: number): Promise<CartItem[]> => {
    const response = await fetch(`${API_BASE_URL}/cart/${userId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch cart');
    }
    return response.json();
  },

  removeItem: async (itemId: number) => {
    const response = await fetch(`${API_BASE_URL}/cart/${itemId}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to remove item from cart');
    }
    
    return response.json();
  },

  clearCart: async (userId: number) => {
    const response = await fetch(`${API_BASE_URL}/cart/clear/${userId}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to clear cart');
    }
    
    return response.json();
  },
};

// Order APIs
export const orderApi = {
  placeOrder: async (userId: number) => {
    const response = await fetch(`${API_BASE_URL}/orders/place/${userId}`, {
      method: 'POST',
    });
    
    if (!response.ok) {
      throw new Error('Failed to place order');
    }
    
    return response.json();
  },

  getOrders: async (userId: number): Promise<Order[]> => {
    const response = await fetch(`${API_BASE_URL}/orders/${userId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch orders');
    }
    return response.json();
  },
};

// Restaurant APIs
export const restaurantApi = {
  getAll: async (): Promise<Restaurant[]> => {
    const response = await fetch(`${API_BASE_URL}/restaurants`);
    if (!response.ok) {
      throw new Error('Failed to fetch restaurants');
    }
    return response.json();
  },

  add: async (data: { name: string; location: string; rating: number }) => {
    const response = await fetch(`${API_BASE_URL}/restaurants`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error('Failed to add restaurant');
    }
    
    return response.text();
  },
};

// Review APIs
export const reviewApi = {
  getAll: async (): Promise<Review[]> => {
    const response = await fetch(`${API_BASE_URL}/reviews`);
    if (!response.ok) {
      throw new Error('Failed to fetch reviews');
    }
    return response.json();
  },

  add: async (data: { userId: number; foodId: number; rating: number; comment: string }) => {
    const response = await fetch(`${API_BASE_URL}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error('Failed to add review');
    }
    
    return response.json();
  },
};
