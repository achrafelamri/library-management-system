package com.example.library.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "library_user")
@Data
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false, length = 100)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    @Column(name = "full_name", length = 100)
    private String fullName;
    
    @Column(nullable = false, length = 20)
    private String role = "USER";
    
    @Column(unique = true, length = 100)
    private String username;
}
