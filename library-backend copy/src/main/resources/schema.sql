-- Create library_user table
CREATE TABLE IF NOT EXISTS library_user (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    username VARCHAR(100)
);

-- Create author table
CREATE TABLE IF NOT EXISTS author (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    biography TEXT
);

-- Create book table
CREATE TABLE IF NOT EXISTS book (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    isbn VARCHAR(20) UNIQUE,
    publication_year INT,
    quantity_available INT NOT NULL DEFAULT 0,
    author_id BIGINT,
    FOREIGN KEY (author_id) REFERENCES author(id)
);

-- Create borrow table
CREATE TABLE IF NOT EXISTS borrow (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    book_id BIGINT NOT NULL,
    borrow_date DATE NOT NULL,
    due_date DATE NOT NULL,
    return_date DATE,
    status VARCHAR(20) NOT NULL DEFAULT 'BORROWED',
    FOREIGN KEY (user_id) REFERENCES library_user(id),
    FOREIGN KEY (book_id) REFERENCES book(id)
);

-- Create indexes for better performance
CREATE INDEX idx_author_name ON author(name);
CREATE INDEX idx_book_title ON book(title);
CREATE INDEX idx_borrow_user ON borrow(user_id);
CREATE INDEX idx_borrow_book ON borrow(book_id);
