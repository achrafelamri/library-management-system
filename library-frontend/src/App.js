import React from "react";
import { Outlet, BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { I18nextProvider } from "react-i18next";
import i18n from './i18n';
import { AuthProvider } from './AuthProvider';
import { Box } from '@mui/material';
import Login from './Login';
import ProtectedRoute from './ProtectedRoute';
import Dashboard from './Dashboard';
import Books from './Books';
import Authors from './Authors';
import Users from './Users';
import Borrows from './Borrows';
import Welcome from './Welcome';

const theme = createTheme();

function App() {
  return (
    <div className="App" style={{ backgroundColor: 'var(--background-color)', minHeight: '100vh' }}>
      <ThemeProvider theme={theme}>
        <I18nextProvider i18n={i18n}>
          <BrowserRouter>
            <AuthProvider>
              <AppLayout>
                <Box sx={{ 
                  flexGrow: 1, 
                  p: 3,
                  backgroundColor: 'var(--background-color)',
                  minHeight: 'calc(100vh - 64px)'
                }}>
                  <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                    <Route path="/books" element={<ProtectedRoute><Books /></ProtectedRoute>} />
                    <Route path="/authors" element={<ProtectedRoute><Authors /></ProtectedRoute>} />
                    <Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
                    <Route path="/borrows" element={<ProtectedRoute><Borrows /></ProtectedRoute>} />
                    <Route path="/welcome" element={<Welcome />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                  </Routes>
                </Box>
              </AppLayout>
            </AuthProvider>
          </BrowserRouter>
        </I18nextProvider>
      </ThemeProvider>
    </div>
  );
}

export default App;
