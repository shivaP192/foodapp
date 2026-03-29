package com.example.foodapp.DTO;

import lombok.Data;

@Data
public class CartRequest {
    private Long userId;
    private Long foodId;
    private int quantity;
}
