-- Insert test users with encrypted passwords (password is 'password' for all)
-- The password is BCrypt encoded version of 'password'
INSERT INTO library_user (email, password, full_name, role, username)
VALUES 
    ('admin@library.com', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMxs.AQubh4a', 'Admin User', 'ADMIN', 'admin'),
    ('librarian@library.com', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMxs.AQubh4a', 'Librarian User', 'LIBRARIAN', 'librarian'),
    ('user@library.com', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMxs.AQubh4a', 'Regular User', 'USER', 'user');
