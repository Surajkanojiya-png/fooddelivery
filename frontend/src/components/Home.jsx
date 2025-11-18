import React from 'react';
import useCheck from '../hooks/useCheck';
import Userdashboard from "../components/Userdashboard";
import Ownerdashboard from "../components/Ownerdashboard";
import Dileverydashboard from "../components/Dileverydashboard";


const Home = () => {
  const { user, isLoading, isError } = useCheck();

  

 // ✅ Define user here

  console.log(user.user.role); // Now it works

  return (
    <div className='w-screen min-h-[100vh]  bg-[#fff9f6] flex flex-col items-center'> 

      {user?.user.role === "user" && <Userdashboard />}
      {user?.user.role === "owner" && <Ownerdashboard />}
      {user?.user.role === "deliveryboy" && <Dileverydashboard />}
  
    </div>
  );
};

export default Home;
