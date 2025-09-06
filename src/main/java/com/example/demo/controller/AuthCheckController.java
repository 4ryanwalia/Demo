package com.example.demo.controller;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AuthCheckController {

    @GetMapping("/me")
    public Object me(@AuthenticationPrincipal Jwt jwt) {
        return jwt.getClaims(); // includes sub, email, etc.
    }
    
    @GetMapping("/user-info")
    public UserInfo userInfo(@AuthenticationPrincipal Jwt jwt) {
        return new UserInfo(
            jwt.getSubject(), // Clerk user ID
            jwt.getClaimAsString("email"),
            jwt.getClaimAsString("given_name"),
            jwt.getClaimAsString("family_name")
        );
    }
    
    // Simple record for user info
    public record UserInfo(String clerkUserId, String email, String firstName, String lastName) {}
}

