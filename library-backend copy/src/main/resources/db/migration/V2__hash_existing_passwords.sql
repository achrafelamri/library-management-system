-- This script will update all plain text passwords to use BCrypt hashing
-- The default password for all users will be set to 'password123' (hashed with BCrypt)
-- In production, users should be required to change their password after first login

-- Update all users to use the same hashed password
-- The hashed value below is for 'password123' generated with BCrypt strength 10
UPDATE library_user 
SET password = '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi' 
WHERE password NOT LIKE '$2a$%' 
OR email IN (
    'achraf.elamri@example.com',
    'sanae.mansouri@example.com',
    'youssef.hamdi@example.com',
    'imane.cherkaoui@example.com',
    'karim.ouahbi@example.com',
    'admin@example.com',
    'anas@gmail.com',
    'yassine@gmail.com',
    'user@gmail.com'
);

-- Make sure admin@example.com has ADMIN role
UPDATE library_user 
SET role = 'ADMIN' 
WHERE email = 'admin@example.com';

-- Set default role for other users if not set
UPDATE library_user 
SET role = 'USER' 
WHERE role IS NULL OR role = '';

-- After running this migration, you should:
-- 1. Test logging in with each user account
-- 2. Use the "forgot password" functionality to set new, secure passwords for each user
-- 3. Consider enabling email verification for new accounts
