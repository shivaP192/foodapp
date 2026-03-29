package com.example.foodapp.service;

import com.example.foodapp.model.Restaurant;
import com.example.foodapp.repository.RestaurantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RestaurantService {

    @Autowired
    private RestaurantRepository restaurantRepository;

    //  Get all restaurants
    public List<Restaurant> getAllRestaurants() {
        return restaurantRepository.findAll();
    }

    //  Add restaurant
    public String addRestaurant(Restaurant restaurant) {
        restaurantRepository.save(restaurant); //  FIXED
        return "Restaurant added successfully";
    }
}