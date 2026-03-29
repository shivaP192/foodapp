# 🍔 Food Ordering Full Stack Application

## 🚀 Project Overview

This is a **Full Stack Food Ordering Web Application** built using **Java Spring Boot (Backend)** and **React.js (Frontend)**.
The application allows users to browse food items, add them to cart, place orders, and manage their account.

---

## 🧩 Features

### 👤 User Module

* User Registration
* User Login
* Session handling using localStorage

### 🍽️ Food Module

* View all food items
* Display price and details

### 🏪 Restaurant Module

* View restaurants
* Add restaurants (Admin functionality)

### 🛒 Cart Module

* Add items to cart
* View cart items

### 📦 Order Module

* Place order
* View order history

### ⭐ Review Module

* Add reviews for food
* View all reviews

---

## 🛠️ Tech Stack

### Backend:

* Java
* Spring Boot
* JDBC
* MySQL

### Frontend:

* React.js
* Axios
* React Router

### Tools:

* IntelliJ IDEA
* Postman
* MySQL Workbench

---

## 📁 Project Structure

### Backend (Spring Boot)

```
com.example.foodapp
│
├── controller
├── service
├── repository
├── model
├── DTO
├── config
```

### Frontend (React)

```
src/
├── pages/
├── components/
├── services/
```

---

## ⚙️ Installation & Setup

### 🔹 Backend Setup

1. Clone the repository
2. Open in IntelliJ IDEA
3. Configure MySQL in `application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/foodapp
spring.datasource.username=root
spring.datasource.password=your_password
```

4. Run the application

---

### 🔹 Frontend Setup

```bash
npx create-react-app food-frontend
cd food-frontend
npm install
npm start
```

---

## 🔗 API Endpoints

### Auth

* POST `/api/auth/register`
* POST `/api/auth/login`

### Food

* GET `/api/food`

### Cart

* POST `/api/cart/add`
* GET `/api/cart/{userId}`

### Orders

* POST `/api/orders/place/{userId}`
* GET `/api/orders/{userId}`

### Reviews

* POST `/api/reviews`
* GET `/api/reviews`

---

## 🔐 Authentication

* Basic authentication using login API
* User ID stored in localStorage
* Used for cart and order operations

---

## 🚀 Future Enhancements

* JWT Authentication
* Payment Integration
* AI-based Food Recommendation
* Admin Dashboard
* UI Improvements (Tailwind/Bootstrap)
* Deployment (AWS / Render / Vercel)

---

## 🌐 Deployment

* Backend: Render / Railway
* Frontend: Netlify / Vercel

---

## 👨‍💻 Author

* Developed by: **Your Name**

---

## 📌 Notes

* Ensure MySQL is running before starting backend
* Backend runs on `http://localhost:8080`
* Frontend runs on `http://localhost:3000`

---

## ⭐ Conclusion

This project demonstrates a complete **Full Stack Application** with real-world features like authentication, cart system, and order management.

---
