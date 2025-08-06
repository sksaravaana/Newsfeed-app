package com.newsfeed.service;

import com.newsfeed.dto.AuthRequest;
import com.newsfeed.dto.RegisterRequest;
import com.newsfeed.dto.AuthResponse;
import com.newsfeed.model.User;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import java.util.Date;
import java.util.Optional;

@Service
public class AuthService {
    
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final String jwtSecret = "your-secret-key-here-make-it-long-enough-for-hs256-algorithm";
    
    public AuthService(PasswordEncoder passwordEncoder, AuthenticationManager authenticationManager) {
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
    }
    
    public AuthResponse register(RegisterRequest request) {
        // In a real application, you would check if user already exists
        // and save to database. For now, we'll just return a success response.
        
        String encodedPassword = passwordEncoder.encode(request.getPassword());
        String token = generateToken(request.getUsername());
        
        return new AuthResponse(token, "User registered successfully", true);
    }
    
    public AuthResponse authenticate(AuthRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
            );
            
            String token = generateToken(request.getUsername());
            return new AuthResponse(token, "Login successful", true);
        } catch (Exception e) {
            return new AuthResponse(null, "Invalid credentials", false);
        }
    }
    
    public void verifyEmail(String token) {
        // Implementation would verify email token
        // For now, just a placeholder
    }
    
    private String generateToken(String username) {
        return Jwts.builder()
                .setSubject(username)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 86400000)) // 24 hours
                .signWith(Keys.hmacShaKeyFor(jwtSecret.getBytes()), SignatureAlgorithm.HS256)
                .compact();
    }
} 