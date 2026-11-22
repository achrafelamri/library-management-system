package com.example.library.service.impl;

import com.example.library.dto.BorrowDTO;
import com.example.library.entity.Book;
import com.example.library.entity.Borrow;
import com.example.library.repo.BookRepo;
import com.example.library.repo.BorrowRepo;
import com.example.library.service.BorrowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

@Service
@Transactional
public class BorrowServiceImpl implements BorrowService {

    private final BorrowRepo borrowRepo;
    private final BookRepo bookRepo;

    @Autowired
    public BorrowServiceImpl(BorrowRepo borrowRepo, BookRepo bookRepo) {
        this.borrowRepo = borrowRepo;
        this.bookRepo = bookRepo;
    }

    @Override
    public BorrowDTO addOrUpdateBorrow(BorrowDTO borrowDTO) {
        if (borrowDTO == null) {
            throw new IllegalArgumentException("Borrow data must not be null");
        }
        if (borrowDTO.getBookId() == null || borrowDTO.getUserId() == null) {
            throw new IllegalArgumentException("Book ID and User ID must be provided");
        }

        // Verify the book exists
        Book book = bookRepo.findById(borrowDTO.getBookId())
                .orElseThrow(() -> new NoSuchElementException("Book not found with ID: " + borrowDTO.getBookId()));

        Borrow borrow;
        if (borrowDTO.getId() != null && borrowDTO.getId() != 0) {
            borrow = borrowRepo.findById(borrowDTO.getId())
                    .orElseThrow(() -> new NoSuchElementException("Borrow not found with ID: " + borrowDTO.getId()));
        } else {
            borrow = new Borrow();
            // Set borrow date to current date for new borrows if not provided
            if (borrowDTO.getBorrowDate() == null) {
                borrow.setBorrowDate(LocalDate.now());
            }
        }

        borrow.setBook(book);
        borrow.setUserId(borrowDTO.getUserId());
        
        // Only update these fields if they are provided in the DTO
        if (borrowDTO.getBorrowDate() != null) {
            borrow.setBorrowDate(borrowDTO.getBorrowDate());
        }
        if (borrowDTO.getReturnDate() != null) {
            borrow.setReturnDate(borrowDTO.getReturnDate());
        }
        // For updates, only change returned status if explicitly set
        if (borrowDTO.getId() == null || borrowDTO.getId() == 0 || borrowDTO.isReturned() != borrow.isReturned()) {
            borrow.setReturned(borrowDTO.isReturned());
        }

        Borrow saved = borrowRepo.save(borrow);
        return convertToDTO(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BorrowDTO> getAllBorrow() {
        return borrowRepo.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public BorrowDTO getBorrowById(Long id) {
        Borrow borrow = borrowRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Borrow not found with ID: " + id));
        return convertToDTO(borrow);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<BorrowDTO> getBorrowsByUserId(Long userId) {
        return borrowRepo.findByUserId(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteBorrow(Long id) {
        if (!borrowRepo.existsById(id)) {
            throw new NoSuchElementException("Borrow not found with ID: " + id);
        }
        borrowRepo.deleteById(id);
    }

    private BorrowDTO convertToDTO(Borrow borrow) {
        BorrowDTO dto = new BorrowDTO();
        dto.setId(borrow.getId());
        dto.setBookId(borrow.getBook().getId());
        dto.setUserId(borrow.getUserId());
        dto.setBorrowDate(borrow.getBorrowDate());
        dto.setReturnDate(borrow.getReturnDate());
        dto.setReturned(borrow.isReturned());
        return dto;
    }
}
