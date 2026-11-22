-- Add role column to library_user table
ALTER TABLE library_user ADD COLUMN role VARCHAR(20) NOT NULL DEFAULT 'USER';
