package com.example.foodapp.service;

import com.example.foodapp.model.Order;
import com.example.foodapp.repository.CartRepository;
import com.example.foodapp.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private CartRepository cartRepository;

    @Transactional
    public Map<String, String> placeOrder(Long userId) {
        Order order = new Order();
        order.setUserId(userId);
        order.setStatus("Processing");
        order.setTotalPrice(calculateTotal(userId));
        order.setOrderDate(LocalDateTime.now());

        orderRepository.save(order);
        cartRepository.deleteByUserId(userId);
        
        return Map.of("message", "Order placed successfully");
    }

    public List<Order> getOrders(Long userId) {
        return orderRepository.findByUserIdOrderByOrderDateDesc(userId);
    }
    
    // Simple mock total for rapid completion
    private double calculateTotal(Long userId) {
        return cartRepository.findByUserId(userId).size() * 450.0; 
    }
}