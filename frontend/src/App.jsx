import React from 'react';
import { Routes, Route } from 'react-router'; 
import Signup from './components/signup';
import Signin from "./components/Signin"
import Forgetpassword from './components/Forgetpassword';


const App = () => {
  
  


  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element ={<Signin />} />
      <Route path="/forgetpassword" element={<Forgetpassword />} />
    </Routes>
  );
};

export default App;
