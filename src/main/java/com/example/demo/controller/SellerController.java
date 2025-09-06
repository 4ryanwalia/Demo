package com.example.demo.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/seller")
public class SellerController {

    @PreAuthorize("hasRole('SELLER') or hasRole('ADMIN')")
    @GetMapping("/products")
    public String manageProducts() {
        return "Product management - Sellers and Admins only";
    }

    @PreAuthorize("hasRole('SELLER') or hasRole('ADMIN')")
    @GetMapping("/orders")
    public String viewOrders() {
        return "Order management - Sellers and Admins only";
    }
}


