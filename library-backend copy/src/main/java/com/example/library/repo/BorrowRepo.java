package com.example.library.repo;

import com.example.library.entity.Book;
import com.example.library.entity.Borrow;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for Borrow entity operations.
 */
@Repository
public interface BorrowRepo extends JpaRepository<Borrow, Long> {
    
    /**
     * Find all borrows for a specific user.
     * @param userId the ID of the user
     * @return list of borrows for the user
     */
    List<Borrow> findByUserId(Long userId);
    
    /**
     * Find all borrows for a specific book.
     * @param book the book entity
     * @return list of borrows for the book
     */
    List<Borrow> findByBook(Book book);
    
    /**
     * Find all borrows by their returned status.
     * @param isReturned whether the book has been returned
     * @return list of borrows matching the returned status
     */
    List<Borrow> findByReturned(boolean isReturned);
    
    /**
     * Check if a book is currently borrowed (not returned).
     * @param book the book to check
     * @return true if the book is currently borrowed, false otherwise
     */
    @Query("SELECT CASE WHEN COUNT(b) > 0 THEN true ELSE false END " +
           "FROM Borrow b WHERE b.book = :book AND b.returned = false")
    boolean isBookBorrowed(@Param("book") Book book);
    
    /**
     * Find all active (not returned) borrows for a book.
     * @param book the book to check
     * @return list of active borrows for the book
     */
    List<Borrow> findByBookAndReturnedFalse(Book book);
}
