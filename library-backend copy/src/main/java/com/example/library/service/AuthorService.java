package com.example.library.service;

import com.example.library.dto.AuthorDTO;

import java.util.List;

public interface AuthorService {
    AuthorDTO addAuthor(AuthorDTO dto);
    
    List<AuthorDTO> getAllAuthors();
    
    AuthorDTO getAuthorById(Long id);
    
    AuthorDTO updateAuthor(AuthorDTO dto);
    
    void deleteAuthor(Long id);
}
