package com.example.library.service.impl;

import com.example.library.dto.BookDTO;
import com.example.library.entity.Author;
import com.example.library.entity.Book;
import com.example.library.repo.AuthorRepo;
import com.example.library.repo.BookRepo;
import com.example.library.repo.BorrowRepo;
import com.example.library.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

@Service
@Transactional
public class BookServiceImpl implements BookService {

    private final BookRepo bookRepo;
    private final AuthorRepo authorRepo;
    private final BorrowRepo borrowRepo;

    @Autowired
    public BookServiceImpl(BookRepo bookRepo, AuthorRepo authorRepo, BorrowRepo borrowRepo) {
        this.bookRepo = bookRepo;
        this.authorRepo = authorRepo;
        this.borrowRepo = borrowRepo;
    }

    @Override
    public BookDTO addBook(BookDTO bookDTO) {
        if (bookDTO.getTitle() == null || bookDTO.getTitle().trim().isEmpty()) {
            throw new IllegalArgumentException("Book title is required");
        }
        if (bookDTO.getAuthorId() == null) {
            throw new IllegalArgumentException("Author ID is required");
        }

        Author author = authorRepo.findById(bookDTO.getAuthorId())
                .orElseThrow(() -> new NoSuchElementException("Author not found with id: " + bookDTO.getAuthorId()));

        Book book = new Book();
        book.setTitle(bookDTO.getTitle().trim());
        book.setBookCategory(bookDTO.getBookCategory());
        book.setAuthor(author);

        Book savedBook = bookRepo.save(book);
        return convertToDTO(savedBook);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BookDTO> getAllBooks() {
        return bookRepo.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public BookDTO getBookById(Long id) {
        Book book = bookRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Book not found with id: " + id));
        return convertToDTO(book);
    }

    @Override
    public BookDTO updateBook(BookDTO bookDTO) {
        if (bookDTO.getId() == null) {
            throw new IllegalArgumentException("Book ID is required for update");
        }

        Book existingBook = bookRepo.findById(bookDTO.getId())
                .orElseThrow(() -> new NoSuchElementException("Book not found with id: " + bookDTO.getId()));

        if (bookDTO.getAuthorId() != null) {
            Author author = authorRepo.findById(bookDTO.getAuthorId())
                    .orElseThrow(() -> new NoSuchElementException("Author not found with id: " + bookDTO.getAuthorId()));
            existingBook.setAuthor(author);
        }

        if (bookDTO.getTitle() != null && !bookDTO.getTitle().trim().isEmpty()) {
            existingBook.setTitle(bookDTO.getTitle().trim());
        }

        if (bookDTO.getBookCategory() != null) {
            existingBook.setBookCategory(bookDTO.getBookCategory());
        }

        Book updatedBook = bookRepo.save(existingBook);
        return convertToDTO(updatedBook);
    }

    @Override
    public void deleteBook(Long id) {
        Book book = bookRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Book not found with id: " + id));
            
        if (borrowRepo.isBookBorrowed(book)) {
            throw new IllegalStateException("Cannot delete book because it is currently borrowed");
        }
        
        bookRepo.delete(book);
    }

    private BookDTO convertToDTO(Book book) {
        if (book == null) {
            return null;
        }
        
        BookDTO dto = new BookDTO();
        dto.setId(book.getId());
        dto.setTitle(book.getTitle());
        dto.setBookCategory(book.getBookCategory());
        
        if (book.getAuthor() != null) {
            dto.setAuthorId(book.getAuthor().getId());
        }
        
        return dto;
    }
}
