package com.example.library.service;

import com.example.library.dto.BorrowDTO;
import java.util.List;

/**
 * Service interface for managing book borrow operations.
 */
public interface BorrowService {
    
    /**
     * Add a new borrow record or update an existing one.
     */
    BorrowDTO addOrUpdateBorrow(BorrowDTO borrowDTO);
    
    /**
     * Get all borrow records.
     */
    List<BorrowDTO> getAllBorrow();
    
    /**
     * Get a borrow record by its ID.
     */
    BorrowDTO getBorrowById(Long id);
    
    /**
     * Get all borrow records for a specific user.
     */
    List<BorrowDTO> getBorrowsByUserId(Long userId);
    
    /**
     * Delete a borrow record by its ID.
     */
    void deleteBorrow(Long id);
}
