package com.example.foodapp.service;

import com.example.foodapp.model.FoodItem;
import com.example.foodapp.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FoodService {

    @Autowired
    private FoodRepository foodRepository;

    public List<FoodItem> getAllFoods() {

        return foodRepository.findAll();
    }
}
