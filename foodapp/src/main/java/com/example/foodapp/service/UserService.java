package com.example.foodapp.service;

import com.example.foodapp.DTO.LoginRequest;
import com.example.foodapp.DTO.RegisterRequest;
import com.example.foodapp.model.User;
import com.example.foodapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public Map<String, Object> registerUser(RegisterRequest request) {
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setPhone(request.getPhone());
        user.setAddress(request.getAddress());

        User savedUser = userRepository.save(user);

        Map<String, Object> response = new HashMap<>();
        response.put("id", savedUser.getId());
        response.put("message", "User Registration successful");
        return response;
    }

    public Map<String, Object> loginUser(LoginRequest request) {
        Optional<User> optionalUser = userRepository.findByEmail(request.getEmail());

        Map<String, Object> response = new HashMap<>();
        if (optionalUser.isPresent() && optionalUser.get().getPassword().equals(request.getPassword())) {
            response.put("id", optionalUser.get().getId());
            response.put("message", "Login Successful");
        } else {
            response.put("message", "Invalid Credentials");
        }
        return response;
    }
}
