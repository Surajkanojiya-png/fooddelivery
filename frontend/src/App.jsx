import React from 'react';
import { Routes, Route, Navigate } from 'react-router';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import Signup from './components/Signup';
import Signin from "./components/Signin";
import Forgetpassword from './components/Forgetpassword';
import Home from './components/Home';
import useCheck from './hooks/useCheck';

const App = () => {
  const { user, isLoading, isError } = useCheck();

  // Show loader while fetching user
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <AiOutlineLoading3Quarters 
          size={50} 
          className="text-blue-500 animate-spin"
        />
      </div>
    );
  }

  // If error occurs while checking auth, treat as NOT authenticated
  const isAuthenticated = Boolean(user) && !isError;

  return (
    <Routes>
      {/* Public routes (blocked if user is logged in) */}
      <Route 
        path="/signup" 
        element={isAuthenticated ? <Navigate to="/" replace /> : <Signup />} 
      />

      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/" replace /> : <Signin />} 
      />

      <Route 
        path="/forgetpassword" 
        element={isAuthenticated ? <Navigate to="/" replace /> : <Forgetpassword />} 
      />

      {/* Protected Home route */}
      <Route 
        path="/" 
        element={isAuthenticated ? <Home /> : <Navigate to="/login" replace />} 
      />
    </Routes>
  );
};

export default App;
