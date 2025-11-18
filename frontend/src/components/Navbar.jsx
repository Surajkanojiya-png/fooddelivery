import React, { useState, useRef, useEffect } from 'react';
import { CiLocationOn } from "react-icons/ci";
import { IoMdSearch, IoMdClose } from "react-icons/io";
import { FaShoppingCart } from "react-icons/fa";

const Navbar = ({ role }) => {
  const [open, setOpen] = useState(false);
  const [modal, setModal] = useState(false);
  const modalRef = useRef(null);
  const username = role?.fullname?.charAt(0) || "U";

  const handleOption = () => {
    setModal(prev => !prev);
  };

  const closeModal = () => {
    setModal(false);
  };

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setModal(false);
      }
    };

    if (modal) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [modal]);

  return (
    <div className="w-full h-[80px] flex items-center px-4 md:px-6 relative">
      {/* Main Container */}
      <div className="flex items-center justify-between w-full max-w-[1200px] mx-auto">
        
        {/* Left Section - Logo */}
        <div className="flex-shrink-0">
          <h1 className="text-2xl font-semibold text-[#ff4d2d]">Vingo</h1>
        </div>

        {/* Center Section - Search and Location (Desktop only) */}
        <div className="hidden md:flex items-center justify-center flex-1 max-w-[500px] mx-8">
          <div className="flex items-center bg-white shadow-lg rounded-md w-full">
            {/* Location Section */}
            <div className="flex items-center gap-x-2 px-4 py-3 border-r-2 border-gray-300 flex-shrink-0">
              <CiLocationOn size={20} color="#ff4d2d" />
              <p className="text-sm font-medium truncate">Vikhroli</p>
            </div>

            {/* Search Section with increased padding */}
            <div className="flex items-center flex-1 px-4">
              <IoMdSearch size={20} color="#ff4d2d" />
              <input 
                type="text" 
                placeholder="Search food here" 
                className="flex-1 outline-0 px-3 py-3 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Right Section - Icons and Buttons */}
        <div className="flex items-center gap-x-4 md:gap-x-6">
          {/* Search Icon (Mobile only) - Toggles between search and close */}
          <div className="md:hidden cursor-pointer">
            {open ? (
              <IoMdClose 
                size={24} 
                color="#ff4d2d" 
                onClick={() => setOpen(false)}
              />
            ) : (
              <IoMdSearch 
                size={24} 
                color="#ff4d2d" 
                onClick={() => setOpen(true)}
              />
            )}
          </div>

          {/* Cart with badge - Hidden when search is open on mobile */}
          <div className={`relative cursor-pointer ${open ? 'hidden md:block' : 'block'}`}>
            <FaShoppingCart size={24} color="#ff4d2d" />
            <span className="absolute -top-2 -right-2 bg-[#ff4d2d] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              0
            </span>
          </div>

          {/* My Orders Button (Desktop only) */}
          <button className="hidden md:block bg-[#ff4d2d] hover:bg-[#ff4d2d]/80 text-white px-4 py-2 cursor-pointer text-sm rounded-lg transition-colors">
            My Orders
          </button>

          {/* User Avatar */}
          <button
            onClick={handleOption}
            className={`w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#ff4d2d] cursor-pointer flex items-center justify-center text-white text-sm md:text-xl font-medium ${open ? 'hidden md:flex' : 'flex'}`}
          >
            {username}
          </button>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div 
          ref={modalRef}
          className="absolute top-[70px] right-4 md:right-6 w-[200px] bg-white shadow-xl rounded-lg border border-gray-200 z-50 py-2"
        >
          {/* Header with Close Icon */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100">
            <p className="text-sm font-medium text-gray-800">{role?.fullname || 'User'}</p>
            <IoMdClose 
              size={18} 
              className="cursor-pointer text-gray-500 hover:text-gray-700 transition-colors"
              onClick={closeModal}
            />
          </div>

          {/* My Orders Button - Hidden on md screens and above */}
          <button className="w-full md:hidden text-left px-4 py-3 hover:bg-gray-50 text-sm text-gray-700 transition-colors border-b border-gray-100">
            My Orders
          </button>

          {/* Logout Button */}
          <button className="w-full text-left px-4 py-3 hover:bg-gray-50 text-sm text-red-600 font-medium transition-colors">
            Logout
          </button>
        </div>
      )}

      {/* Mobile Search Bar (Conditional) */}
      {open && (
        <div className="absolute top-20 left-4 right-4 bg-white shadow-lg rounded-md border border-gray-200 md:hidden z-40">
          <div className="flex items-center w-full">
            {/* Location Section in Mobile Search */}
            <div className="flex items-center gap-x-2 px-4 py-3 border-r-2 border-gray-300 flex-shrink-0">
              <CiLocationOn size={20} color="#ff4d2d" />
              <p className="text-sm font-medium truncate">Vikhroli</p>
            </div>

            {/* Search Input */}
            <div className="flex items-center flex-1 px-3">
              <input 
                type="text" 
                placeholder="Search food here" 
                className="flex-1 outline-0 py-3 text-sm"
                autoFocus
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;