package com.binasra.codereview.service;

import com.binasra.codereview.dto.LoginRequest;
import com.binasra.codereview.dto.RegisterRequest;
import com.binasra.codereview.entity.User;

public interface UserService {

    User registerUser(RegisterRequest request);

    String loginUser(LoginRequest request);
}