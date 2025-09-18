package com.example.library.service.impl;

import com.example.library.dto.UserDTO;
import com.example.library.entity.User;
import com.example.library.repo.UserRepo;
import com.example.library.service.UserService;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepo userRepo;
    private final ModelMapper modelMapper;

    @Autowired
    public UserServiceImpl(UserRepo userRepo, ModelMapper modelMapper) {
        this.userRepo = userRepo;
        this.modelMapper = modelMapper;
    }

    @Override
    public List<UserDTO> getAllUsers() {
        return userRepo.findAll().stream()
                .map(user -> modelMapper.map(user, UserDTO.class))
                .collect(Collectors.toList());
    }

    @Override
    public Optional<UserDTO> getUserById(Long id) {
        return userRepo.findById(id)
                .map(user -> modelMapper.map(user, UserDTO.class));
    }

    @Override
    public UserDTO createUser(User user) {
        User savedUser = userRepo.save(user);
        return modelMapper.map(savedUser, UserDTO.class);
    }

    @Override
    public UserDTO updateUser(Long id, User user) {
        return userRepo.findById(id).map(existingUser -> {
            if (user.getEmail() != null) existingUser.setEmail(user.getEmail());
            if (user.getFullName() != null) existingUser.setFullName(user.getFullName());
            if (user.getUsername() != null) existingUser.setUsername(user.getUsername());
            if (user.getRole() != null) existingUser.setRole(user.getRole());
            if (user.getPassword() != null && !user.getPassword().isEmpty()) {
                existingUser.setPassword(user.getPassword());
            }
            User updatedUser = userRepo.save(existingUser);
            return modelMapper.map(updatedUser, UserDTO.class);
        }).orElse(null);
    }

    @Override
    public void deleteUser(Long id) {
        userRepo.deleteById(id);
    }

    @Override
    public Optional<User> findByEmail(String email) {
        return userRepo.findByEmail(email);
    }

    @Override
    public boolean existsByEmail(String email) {
        return userRepo.existsByEmail(email);
    }

    @Override
    public boolean existsByUsername(String username) {
        return userRepo.existsByUsername(username);
    }
}
