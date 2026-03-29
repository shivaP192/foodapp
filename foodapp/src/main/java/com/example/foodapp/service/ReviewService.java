package com.example.foodapp.service;

import com.example.foodapp.model.Review;
import com.example.foodapp.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    public List<Review> getAllReviews() {
        return reviewRepository.findAllByOrderByIdDesc();
    }

    public Map<String, String> addReview(Review review) {
        reviewRepository.save(review);
        return Map.of("message", "Review added successfully");
    }
}