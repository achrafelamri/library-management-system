package com.example.library.service.impl;

import com.example.library.dto.AuthorDTO;
import com.example.library.entity.Author;
import com.example.library.repo.AuthorRepo;
import com.example.library.service.AuthorService;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

@Service
@Transactional
public class AuthorServiceImpl implements AuthorService {

    private final AuthorRepo authorRepo;

    @Autowired
    public AuthorServiceImpl(AuthorRepo authorRepo) {
        this.authorRepo = authorRepo;
    }

    @Override
    public AuthorDTO addAuthor(AuthorDTO dto) {
        if (dto == null || dto.getName() == null || dto.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("Author name must not be empty");
        }
        
        Author author = new Author();
        author.setName(dto.getName().trim());
        
        Author savedAuthor = authorRepo.save(author);
        return convertToDTO(savedAuthor);
    }


    @Override
    @Transactional(readOnly = true)
    public List<AuthorDTO> getAllAuthors() {
        return authorRepo.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public AuthorDTO getAuthorById(Long id) {
        Author author = authorRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Author not found with id: " + id));
        return convertToDTO(author);
    }

    @Override
    public AuthorDTO updateAuthor(AuthorDTO dto) {
        if (dto == null || dto.getId() == null) {
            throw new IllegalArgumentException("Author ID is required for update");
        }

        Author author = authorRepo.findById(dto.getId())
                .orElseThrow(() -> new NoSuchElementException("Author not found with id: " + dto.getId()));

        if (dto.getName() != null && !dto.getName().trim().isEmpty()) {
            author.setName(dto.getName().trim());
        }

        Author updatedAuthor = authorRepo.save(author);
        return convertToDTO(updatedAuthor);
    }

    @Override
    public void deleteAuthor(Long id) {
        if (id == null) {
            throw new IllegalArgumentException("Author ID cannot be null");
        }
        
        if (!authorRepo.existsById(id)) {
            throw new NoSuchElementException("Author not found with id: " + id);
        }
        
        authorRepo.deleteById(id);
    }
    
    private AuthorDTO convertToDTO(Author author) {
        if (author == null) {
            return null;
        }
        AuthorDTO dto = new AuthorDTO();
        dto.setId(author.getId());
        dto.setName(author.getName());
        return dto;
    }
}
