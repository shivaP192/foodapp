package com.example.foodapp.controller;

import com.example.foodapp.model.FoodItem;
import com.example.foodapp.service.FoodService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/food")
@CrossOrigin(origins = "*")
public class FoodController {

    @Autowired
    private FoodService foodService;

    @GetMapping
    public List<FoodItem> getFoods(){

        return foodService.getAllFoods();

    }
}
