package com.example.library.entity;

import jakarta.persistence.*;
import java.util.Set;
import com.fasterxml.jackson.annotation.JsonBackReference;

@Entity
@Table(name = "book")
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "book_id")
    private Long id;

    @Column(name = "book_title", length = 45, nullable = false)
    private String title;

    @Column(name = "book_category", length = 45)
    private String bookCategory;

    @ManyToOne
    @JoinColumn(name = "author_id")
    @JsonBackReference
    private Author author;

    @OneToMany(mappedBy = "book")
    private Set<Borrow> borrows;

    public Book() {}

    public Book(Long id, String title, String bookCategory, Author author) {
        this.id = id;
        this.title = title;
        this.bookCategory = bookCategory;
        this.author = author;
    }

    public Book(String title, String bookCategory, Author author) {
        this.title = title;
        this.bookCategory = bookCategory;
        this.author = author;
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

    public String getBookCategory() {
        return bookCategory;
    }

    public void setBookCategory(String bookCategory) {
        this.bookCategory = bookCategory;
    }

    public Author getAuthor() {
        return author;
    }

    public void setAuthor(Author author) {
        this.author = author;
    }

    public Set<Borrow> getBorrows() {
        return borrows;
    }

    public void setBorrows(Set<Borrow> borrows) {
        this.borrows = borrows;
    }

    @Override
    public String toString() {
        return "Book{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", bookCategory='" + bookCategory + '\'' +
                ", author=" + (author != null ? author.getId() : null) +
                '}';
    }
}
