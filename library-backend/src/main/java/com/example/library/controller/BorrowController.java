package com.example.library.controller;

import com.example.library.dto.BorrowDTO;
import com.example.library.service.BorrowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.NoSuchElementException;

/**
 * REST controller for managing borrow operations.
 */
@RestController
@RequestMapping("/api/borrows")
public class BorrowController {

    private final BorrowService borrowService;

    @Autowired
    public BorrowController(BorrowService borrowService) {
        this.borrowService = borrowService;
    }

    /**
     * Get all borrow records.
     */
    @GetMapping
    public ResponseEntity<List<BorrowDTO>> getAllBorrows() {
        try {
            List<BorrowDTO> borrows = borrowService.getAllBorrow();
            return ResponseEntity.ok(borrows);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Get a borrow record by ID.
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getBorrowById(@PathVariable Long id) {
        try {
            BorrowDTO borrow = borrowService.getBorrowById(id);
            return ResponseEntity.ok(borrow);
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error retrieving borrow: " + e.getMessage());
        }
    }

    /**
     * Get all borrows for a specific user.
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getBorrowsByUser(@PathVariable Long userId) {
        try {
            List<BorrowDTO> borrows = borrowService.getBorrowsByUserId(userId);
            return ResponseEntity.ok(borrows);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error fetching user borrows: " + e.getMessage());
        }
    }

    /**
     * Create a new borrow record.
     */
    @PostMapping
    public ResponseEntity<?> createBorrow(@RequestBody BorrowDTO borrowDTO) {
        try {
            BorrowDTO createdBorrow = borrowService.addOrUpdateBorrow(borrowDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdBorrow);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error creating borrow: " + e.getMessage());
        }
    }

    /**
     * Update an existing borrow record.
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateBorrow(@PathVariable Long id, @RequestBody BorrowDTO borrowDTO) {
        try {
            borrowDTO.setId(id);
            BorrowDTO updatedBorrow = borrowService.addOrUpdateBorrow(borrowDTO);
            return ResponseEntity.ok(updatedBorrow);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error updating borrow: " + e.getMessage());
        }
    }

    /**
     * Delete a borrow record.
     */
    /**
     * Delete a borrow record.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBorrow(@PathVariable Long id) {
        try {
            borrowService.deleteBorrow(id);
            return ResponseEntity.noContent().build();
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error deleting borrow: " + e.getMessage());
        }
    }
}
