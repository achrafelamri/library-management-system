package com.example.library.service;

import com.example.library.dto.BookDTO;
import java.util.List;

public interface BookService {
    BookDTO addBook(BookDTO bookDTO);

    List<BookDTO> getAllBooks();
    
    BookDTO getBookById(Long id);

    BookDTO updateBook(BookDTO bookDTO);

    void deleteBook(Long id);
}
