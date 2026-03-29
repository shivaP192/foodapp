# Food App - Setup Guide

## ⚠️ Important: Backend Required

This application **REQUIRES** your Spring Boot backend to function. It will not work without the backend server running.

## Prerequisites

1. **Spring Boot Backend** running on `http://localhost:8080`
2. **Database** with proper tables and data
3. **CORS Configuration** on all controllers

---

## 🚀 Quick Start

### Step 1: Start Your Spring Boot Backend

```bash
cd your-spring-boot-project
./mvnw spring-boot:run
```

You should see:
```
Tomcat started on port(s): 8080 (http)
```

### Step 2: Add CORS to Your Controllers

Add this annotation to **ALL** your REST controllers:

```java
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class YourController {
    // Your endpoints
}
```

### Step 3: Populate Your Database

Your database needs these tables with data:

#### Required Tables:
- `users` (id, name, email, password, address, phone)
- `restaurants` (id, name, location, rating)
- `food_items` (id, name, price, category, description)
- `cart_items` (id, user_id, food_id, quantity)
- `orders` (id, user_id, status, total_price, order_date)
- `reviews` (id, user_id, food_id, rating, comment)

#### Sample Data:

```sql
-- Add restaurants
INSERT INTO restaurants (name, location, rating) VALUES
('Pizza Palace', '123 Main St, Downtown', 4.5),
('Burger House', '456 Oak Ave, Uptown', 4.8),
('Sushi Express', '789 Pine Rd, Midtown', 4.6),
('Pasta Paradise', '321 Elm St, West End', 4.7);

-- Add food items
INSERT INTO food_items (name, price, category, description) VALUES
('Classic Burger', 12.99, 'Burger', 'Juicy beef patty with fresh lettuce and tomatoes'),
('Margherita Pizza', 14.99, 'Pizza', 'Fresh mozzarella, tomatoes, and basil'),
('California Roll', 10.99, 'Sushi', 'Fresh crab, avocado, and cucumber'),
('Spaghetti Carbonara', 13.99, 'Pasta', 'Creamy pasta with bacon and parmesan'),
('Caesar Salad', 9.99, 'Salad', 'Crisp romaine with caesar dressing'),
('Chicken Wings', 11.99, 'Appetizer', 'Crispy wings with your choice of sauce');

-- Add a test user (password should be hashed in real app)
INSERT INTO users (name, email, password, address, phone) VALUES
('Test User', 'test@example.com', 'password123', '123 Test St', '+1234567890');
```

---

## 🔍 Troubleshooting

### Backend Not Connected Error

If you see a red banner saying "Backend Not Connected":

1. **Check if Spring Boot is running:**
   ```bash
   curl http://localhost:8080/api/food
   ```
   - Should return JSON, not an error

2. **Check CORS configuration:**
   - Make sure `@CrossOrigin(origins = "*")` is on all controllers

3. **Check database connection:**
   - Verify `application.properties` has correct DB settings
   - Check Spring Boot console for SQL errors

4. **Test individual endpoints:**
   - http://localhost:8080/api/restaurants
   - http://localhost:8080/api/food
   - Should both return JSON arrays

### 500 Internal Server Error

If you see "Backend Error" with status 500:

1. **Database is likely empty** - Add test data (see SQL above)
2. **Tables might not exist** - Check your database schema
3. **Check Spring Boot console** - Look for stack traces

### Login Not Working

1. **Make sure users table has data**
2. **Check endpoint:** `POST http://localhost:8080/api/auth/login`
3. **Expected response format:**
   ```json
   {
     "user": {
       "id": 1,
       "name": "Test User",
       "email": "test@example.com",
       "address": "123 Test St",
       "phone": "+1234567890"
     }
   }
   ```
   OR
   ```json
   {
     "id": 1,
     "name": "Test User",
     "email": "test@example.com",
     "address": "123 Test St",
     "phone": "+1234567890"
   }
   ```

---

## 📋 Required Backend Endpoints

Your Spring Boot application must have these endpoints:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Food Items
- `GET /api/food` - Get all food items

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `POST /api/restaurants` - Add restaurant

### Cart
- `POST /api/cart/add` - Add item to cart
- `GET /api/cart/{userId}` - Get user's cart
- `DELETE /api/cart/{itemId}` - Remove item from cart
- `DELETE /api/cart/clear/{userId}` - Clear user's cart

### Orders
- `POST /api/orders/place/{userId}` - Place order
- `GET /api/orders/{userId}` - Get user's orders

### Reviews
- `GET /api/reviews` - Get all reviews
- `POST /api/reviews` - Add review

---

## ✅ Verify Everything Works

1. **Start backend** - Check for "Tomcat started on port(s): 8080"
2. **Open frontend** - Red banner should disappear
3. **Register account** - Should redirect to home page
4. **Login** - Should show logout button in top-right
5. **Browse menu** - Should see food items from database
6. **Add to cart** - Cart count should update
7. **Place order** - Order should appear in Orders page

---

## 🎯 Features

- ✅ User Authentication (Login/Register)
- ✅ Browse Restaurants
- ✅ View Food Menu with Search & Filters
- ✅ Shopping Cart Management
- ✅ Order Placement & History
- ✅ Restaurant Reviews
- ✅ Real-time Backend Status Monitoring

---

## 🔧 Technical Details

- **Frontend:** React + TypeScript + Tailwind CSS
- **Backend:** Spring Boot (Required)
- **API Base URL:** `http://localhost:8080/api`
- **No Mock Data:** App requires real backend

---

## 📞 Need Help?

1. Check browser console (F12) for error messages
2. Check Spring Boot console for backend errors
3. Verify all CORS configurations are in place
4. Make sure database has test data

The red status banner at the top will provide specific troubleshooting guidance based on the error detected.
