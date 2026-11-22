import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import reportWebVitals from "./reportWebVitals";
import { createBrowserRouter, RouterProvider, Navigate, useNavigate, useLocation } from "react-router-dom";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { ThemeProvider } from '@mui/material/styles';
import { SnackbarProvider } from 'notistack';

// Import components
import Login from "./components/Login";
import Books from "./components/Books";
import Authors from "./components/Authors";
import Users from "./components/Users";
import Borrows from "./components/Borrows";
import UserProfile from "./components/UserProfile";
import Unauthorized from "./pages/Unauthorized";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AppLayout from "./components/AppLayout";
import Welcome from "./components/Welcome";
import theme from './theme';
import { Box, CircularProgress } from '@mui/material';


// Configure i18next
i18n
  .use(initReactI18next)
  .init({
    lng: "fr", // Set French as default language
    fallbackLng: ["fr", "en"],
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: true,
    },
    detection: {
      order: [],
      caches: []
    },
    resources: {
      en: {
        translation: {
          // Welcome page translations
          "welcome": {
            "title": "Library Management System",
            "subtitle": "Efficiently manage your library resources with our comprehensive solution",
            "get_started": "Get Started"
          },
          "features": {
            "title": "Key Features",
            "books": "Book Management",
            "books_desc": "Easily manage your book collection",
            "authors": "Authors",
            "authors_desc": "View and manage authors",
            "borrow": "Borrowing",
            "borrow_desc": "Track book loans and returns"
          },
          "about": {
            "title": "About the Project",
            "parliament": "This project was developed as part of an internship at the Parliament of Morocco, aiming to modernize and optimize document resource management.",
            "supmti": "Developed by a 3rd year Information Systems Engineering student at SUPMTI Rabat, this project demonstrates the application of skills acquired in web development and project management.",
            "profile": "View Profile"
          },
          "footer": {
            "rights": "All rights reserved",
            "parliament": "Parliament of Morocco",
            "supmti": "SUPMTI Rabat",
            "developed_by": "Developed by"
          },
          // Common translations
          "common": {
            "save": "Save",
            "cancel": "Cancel",
            "delete": "Delete",
            "edit": "Edit",
            "id": "ID",
            "status": "Status",
            "actions": "Actions",
            "loading": "Loading...",
            "saving": "Saving...",
            "error_occurred": "An error occurred"
          },
          // Borrows translations
          "borrows": {
            "title": "Borrows",
            "new_borrow": "New Borrow",
            "edit_borrow": "Edit Borrow",
            "book": "Book",
            "user": "User",
            "borrow_date": "Borrow Date",
            "return_date": "Return Date",
            "returned": "Returned",
            "mark_returned": "Mark as Returned",
            "select_book": "Select a book",
            "select_user": "Select a user",
            "borrow_success": "Borrow saved successfully",
            "update_success": "Borrow updated successfully",
            "return_success": "Book marked as returned",
            "delete_success": "Borrow deleted successfully",
            "no_borrows": "No borrows found",
            "borrow_list": "Borrows List",
            "confirm_return": "Are you sure you want to mark this book as returned?"
          },
          // Books translations
          "books": {
            "all_fields": "Please fill in all fields",
            "title": "Books",
            "add_book": "Add Book",
            "edit_book": "Edit Book",
            "book_name": "Book Name",
            "book_category": "Book Category",
            "select_author": "Select Author",
            "book_title": "Book Title",
            "author_id": "Author ID",
            "actions": "Actions"
          },
          // Login translations
          "login": {
            "title": "Sign In",
            "username": "Email",
            "password": "Password",
            "submit": "Sign In",
            "error": "Invalid credentials. Please try again."
          },
          // User profile translations
          "user": {
            "profile_info": "Profile Information",
            "fullName": "Full Name",
            "email": "Email",
            "username": "Username",
            "roles": "Roles",
            "noRoles": "No roles assigned",
            "permissions": "Permissions",
            "canViewBorrows": "View borrows",
            "canManageBooks": "Manage books",
            "canManageUsers": "Manage users",
            "permission_note": "Permissions depend on your role.",
            "contact_admin": "Contact an administrator to request more access.",
            "joined": "Joined",
            "lastLogin": "Last login",
            "never": "Never"
          },
          // Auth translations
          "auth": {
            "login": "Login",
            "logout": "Logout",
            "session_expired": "Your session has expired. Please log in again."
          },
          
          // Authors translations
          "authors": {
            "title": "Authors",
            "add_author": "Add Author",
            "edit_author": "Edit Author",
            "name": "Author Name",
            "name_placeholder": "Author name",
            "name_help": "Enter the full name of the author",
            "add_success": "Author added successfully",
            "update_success": "Author updated successfully",
            "delete_success": "Author deleted successfully",
            "error_fetch": "Error loading authors",
            "error_add": "Error adding author",
            "error_update": "Error updating author",
            "error_delete": "Error deleting author",
            "error_delete_id": "Cannot delete: Invalid author ID",
            "confirm_delete": "Are you sure you want to delete this author?"
          },
          
          // Users translations
          "users": {
            "title": "Users",
            "add_user": "Add User",
            "actions": "Actions",
            "edit_user": "Edit User",
            "email": "Email Address",
            "email_placeholder": "user@example.com",
            "email_help": "We'll never share your email with anyone else.",
            "full_name": "Full Name",
            "full_name_placeholder": "Full Name",
            "full_name_help": "User's full name as it should appear in the system.",
            "password": "Password",
            "password_placeholder": "••••••••",
            "password_help": "Password must be at least 8 characters long.",
            "new_password": "New Password",
            "new_password_placeholder": "Leave blank to keep current password",
            "new_password_help": "Leave blank if you don't want to change the password.",
            "role": "Role",
            "required_fields": "Please fill in all required fields",
            "password_required": "Password is required for new users",
            "created_success": "User created successfully",
            "updated_success": "User updated successfully",
            "deleted_success": "User deleted successfully",
            "error_fetch": "Error loading users",
            "error_create": "Error creating user",
            "error_update": "Error updating user",
            "error_delete": "Error deleting user",
            "confirm_delete": "Are you sure you want to delete this user?",
            "admin": "Administrator",
            "user": "Regular User"
          }
        }
      }
    }
  });

// Component to handle initial auth check and redirect
const AuthInitializer = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      const isLoginPage = location.pathname === '/login';
      
      if (!isAuthenticated() && !isLoginPage) {
        // Redirect to login if not authenticated and not already on login page
        navigate('/login', { 
          state: { from: location },
          replace: true 
        });
      } else if (isAuthenticated() && isLoginPage) {
        // Redirect from login to home if already authenticated
        navigate('/books', { replace: true });
      }
    }
  }, [isAuthenticated, loading, location, navigate]);

  if (loading) {
    return (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="100vh"
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  return children;
};

const router = createBrowserRouter(
  [
    // Public routes
    {
      path: "/login",
      element: <Login />
    },
    {
      path: "/unauthorized",
      element: <Unauthorized />
    },
    
    // Protected routes with role-based access
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <AppLayout>
            <AuthInitializer>
              <Welcome />
            </AuthInitializer>
          </AppLayout>
        </ProtectedRoute>
      )
    },
    {
      path: "/books",
      element: (
        <ProtectedRoute>
          <AppLayout>
            <AuthInitializer>
              <Books />
            </AuthInitializer>
          </AppLayout>
        </ProtectedRoute>
      )
    },
    {
      path: "/authors",
      element: (
        <ProtectedRoute>
          <AppLayout>
            <AuthInitializer>
              <Authors />
            </AuthInitializer>
          </AppLayout>
        </ProtectedRoute>
      )
    },
    // Admin and Librarian only routes
    {
      path: "/users",
      element: (
        <ProtectedRoute requiredRole="ADMIN">
          <AppLayout>
            <AuthInitializer>
              <Users />
            </AuthInitializer>
          </AppLayout>
        </ProtectedRoute>
      )
    },
    {
      path: "/borrows",
      element: (
        <ProtectedRoute requiredRole="LIBRARIAN">
          <AppLayout>
            <AuthInitializer>
              <Borrows />
            </AuthInitializer>
          </AppLayout>
        </ProtectedRoute>
      )
    },
    // User profile route
    {
      path: "/profile",
      element: (
        <ProtectedRoute>
          <AppLayout>
            <AuthInitializer>
              <UserProfile />
            </AuthInitializer>
          </AppLayout>
        </ProtectedRoute>
      )
    },
    // Catch-all route
    {
      path: "*",
      element: <Navigate to="/books" replace />
    }
  ],
  {
    future: {
      v7_relativeSplatPath: false,
      v7_throwAbortReason: true,
      v7_startTransition: true
    },
    unstable_enableV5Compat: true
  }
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <SnackbarProvider 
        maxSnack={3}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        autoHideDuration={5000}
      >
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </SnackbarProvider>
    </ThemeProvider>
  </React.StrictMode>
);

reportWebVitals();
