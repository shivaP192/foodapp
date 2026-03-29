package com.example.foodapp.controller;

import com.example.foodapp.DTO.LoginRequest;
import com.example.foodapp.DTO.RegisterRequest;
import com.example.foodapp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public Map<String, Object> registerUser(@RequestBody RegisterRequest request){
        return userService.registerUser(request);
    }
    
    @PostMapping("/login")
    public Map<String, Object> loginUser(@RequestBody LoginRequest request){
        return userService.loginUser(request);
    }
}
