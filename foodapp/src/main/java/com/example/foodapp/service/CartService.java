package com.example.foodapp.service;

import com.example.foodapp.DTO.CartRequest;
import com.example.foodapp.model.CartItem;
import com.example.foodapp.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    public Map<String, String> addToCart(CartRequest request) {
        CartItem cartItem = new CartItem();
        cartItem.setUserId(request.getUserId());
        cartItem.setFoodId(request.getFoodId());
        cartItem.setQuantity(request.getQuantity());

        cartRepository.save(cartItem);
        return Map.of("message", "Item added to cart");
    }

    public List<CartItem> getCart(Long userId) {
        return cartRepository.findByUserId(userId);
    }

    public Map<String, String> removeItem(Long itemId) {
        cartRepository.deleteById(itemId);
        return Map.of("message", "Item removed");
    }

    @Transactional
    public Map<String, String> clearCart(Long userId) {
        cartRepository.deleteByUserId(userId);
        return Map.of("message", "Cart cleared");
    }
}