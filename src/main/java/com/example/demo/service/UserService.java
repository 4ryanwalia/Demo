package com.example.demo.service;

import com.example.demo.dto.UserDto;
import com.example.demo.entity.Role;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository repo;

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    public User createUser(UserDto dto) {
        User user = new User();
        user.setClerkUserId(dto.getClerkUserId());
        user.setEmail(dto.getEmail());
        user.setName(dto.getName());
        user.setImageUrl(dto.getImageUrl());
        user.setRole(Role.BUYER); // default role
        user.setStatus("ACTIVE");
        user.setCreatedAt(LocalDateTime.now());
        return repo.save(user);
    }
    
    public User findByClerkUserId(String clerkUserId) {
        return repo.findByClerkUserId(clerkUserId)
                .orElseThrow(() -> new RuntimeException("User not found with clerkUserId: " + clerkUserId));
    }
    
    public User findByEmail(String email) {
        return repo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
    }
    
    public Optional<User> findByClerkId(String clerkId) {
        return repo.findByClerkUserId(clerkId);
    }
    
    public List<User> findAllUsers() {
        return repo.findAll();
    }
}
