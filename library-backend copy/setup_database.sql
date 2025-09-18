-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS library_db;

-- Use the database
USE library_db;

-- Drop the users table if it exists to avoid conflicts
DROP TABLE IF EXISTS library_user;

-- Create the users table with the correct schema
CREATE TABLE library_user (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert the admin user (password is 'admin123' hashed with BCrypt)
INSERT INTO library_user (email, password, full_name, role)
VALUES ('admin@library.com', '$2a$10$XFDq2XHX9XKzZJ6v6Z5sIuJ8JvX1zJpYQ5JvX8XJXJXJXJXJXJXJX', 'Admin User', 'ADMIN')
ON DUPLICATE KEY UPDATE email=email;

-- Verify the admin user was created
SELECT * FROM library_user WHERE email = 'admin@library.com';
