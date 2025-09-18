#!/bin/bash

# User details
FULL_NAME="Admin User"
EMAIL="admin@example.com"
PASSWORD="password123"

# Make the API request to register
curl -X POST http://localhost:8081/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"fullName\":\"$FULL_NAME\",\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\"}"

echo -e "\n\nUser registration completed. If successful, you can now login with:"
echo "Email: $EMAIL"
echo "Password: $PASSWORD" 