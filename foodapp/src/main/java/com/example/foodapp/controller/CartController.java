package com.example.foodapp.controller;

import com.example.foodapp.DTO.CartRequest;
import com.example.foodapp.model.CartItem;
import com.example.foodapp.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {

    @Autowired
    private CartService cartService;

    @PostMapping("/add")
    public Map<String, String> addToCart(@RequestBody CartRequest request) {
        return cartService.addToCart(request);
    }

    @GetMapping("/{userId}")
    public List<CartItem> getCart(@PathVariable Long userId) {
        return cartService.getCart(userId);
    }

    @DeleteMapping("/{itemId}")
    public Map<String, String> removeItem(@PathVariable Long itemId) {
        return cartService.removeItem(itemId);
    }

    @DeleteMapping("/clear/{userId}")
    public Map<String, String> clearCart(@PathVariable Long userId) {
        return cartService.clearCart(userId);
    }
}