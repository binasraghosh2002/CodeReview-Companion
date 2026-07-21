package com.binasra.codereview.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.binasra.codereview.dto.AuthResponse;
import com.binasra.codereview.dto.LoginRequest;
import com.binasra.codereview.dto.RegisterRequest;
import com.binasra.codereview.entity.User;
import com.binasra.codereview.service.UserService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<User> register(
            @Validated @RequestBody RegisterRequest request) {

        return new ResponseEntity<>(
                userService.registerUser(request),
                HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Validated @RequestBody LoginRequest request) {

        String token = userService.loginUser(request);

        return ResponseEntity.ok(new AuthResponse(token));
    }
}