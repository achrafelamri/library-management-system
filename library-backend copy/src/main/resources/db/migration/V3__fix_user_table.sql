-- Drop the existing table if it exists
DROP TABLE IF EXISTS library_user;

-- Recreate the table with the correct schema
CREATE TABLE library_user (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert the admin user if it doesn't exist
INSERT INTO library_user (email, password, full_name, role)
SELECT 'admin@library.com', '$2a$10$XFDq2XHX9XKzZJ6v6Z5sIuJ8JvX1zJpYQ5JvX8XJXJXJXJXJXJXJX', 'Admin User', 'ADMIN'
WHERE NOT EXISTS (SELECT 1 FROM library_user WHERE email = 'admin@library.com');
