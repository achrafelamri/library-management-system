package com.example.library.dto;

public class BookDTO {
    private Long id;
    private String title;
    private Long authorId;
    private String bookCategory;

    public BookDTO() {}

    public BookDTO(Long id, String title, Long authorId, String bookCategory) {
        this.id = id;
        this.title = title;
        this.authorId = authorId;
        this.bookCategory = bookCategory;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Long getAuthorId() {
        return authorId;
    }

    public void setAuthorId(Long authorId) {
        this.authorId = authorId;
    }

    public String getBookCategory() {
        return bookCategory;
    }

    public void setBookCategory(String bookCategory) {
        this.bookCategory = bookCategory;
    }
}
