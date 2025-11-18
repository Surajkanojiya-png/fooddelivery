import { useMutation } from '@tanstack/react-query';
import React, { useState } from 'react'
import { MdKeyboardBackspace } from "react-icons/md";
import { useNavigate } from "react-router";
import { Sendotp, verifyotp, changepassword } from "../api/authapicall";

const Forgetpassword = () => {
  const [step, setStep] = useState(1);
  const [formdata, setFormdata] = useState({
    email: "",
    otp: "",
    password: "",
    confirmpassword: "",
  });
  const navigate = useNavigate();

  // --- 1️⃣ Send OTP ---
  const sendOtpMutation = useMutation({
    mutationFn: Sendotp, // Fixed: added mutationFn property
    onSuccess: () => {
      console.log("OTP sent successfully");
      setStep(2);
    },
    onError: (error) => console.error(error),
  });

  // --- 2️⃣ Verify OTP ---
  const verifyOtpMutation = useMutation({
    mutationFn: verifyotp, // Fixed: added mutationFn property
    onSuccess: () => {
      console.log("OTP verified successfully");
      setStep(3);
    },
    onError: (error) => console.error(error),
  });

  // --- 3️⃣ Change Password ---
  const changePasswordMutation = useMutation({
    mutationFn: changepassword, // Fixed: added mutationFn property
    onSuccess: () => {
      console.log("Password changed successfully");
      navigate("/login");
    },
    onError: (error) => console.error(error),
  });

  // --- Handlers ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendOtp = () => {
    sendOtpMutation.mutate({ email: formdata.email });
  };

  const handleVerifyOtp = () => {
    verifyOtpMutation.mutate({ email: formdata.email, otp: formdata.otp });
  };

  const handleChangePassword = () => {
    if (formdata.password !== formdata.confirmpassword) {
      alert("Passwords do not match!");
      return;
    }
    changePasswordMutation.mutate({
      email: formdata.email,
      password: formdata.password,
      confirmpassword : formdata.confirmpassword
    });
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-[#beaeaa]">
      {step === 1 && (
        <div className="w-full max-w-md shadow-xl bg-white p-5 rounded-lg">
          <div className="flex gap-x-3 items-center">
            <MdKeyboardBackspace
              size={25}
              className="text-[#ff4d2d] cursor-pointer" // Added cursor-pointer
              onClick={() => navigate(-1)}
            />
            <p className="text-lg text-center mt-4 font-medium opacity-70">
              Forget Password
            </p>
          </div>
          <div className="mt-4"> {/* Added margin top */}
            <label htmlFor="email" className="block mt-1 text-gray-600">
              Email:
            </label>
            <input
              type="email"
              placeholder="Enter your Email here"
              name="email"
              value={formdata.email}
              className="w-full p-2 mt-2 outline-0 border-2 border-zinc-600 rounded-lg"
              onChange={handleChange}
            />
          </div>
          <button
            className="w-full mt-3 bg-[#ff4d2d] p-3 text-lg font-medium rounded-lg text-white cursor-pointer disabled:opacity-50" // Added disabled style
            onClick={handleSendOtp}
            disabled={sendOtpMutation.isPending} // Changed from isLoading to isPending
          >
            {sendOtpMutation.isPending ? "Sending OTP..." : "Submit"} {/* Changed from isLoading to isPending */}
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="w-full max-w-md shadow-xl bg-white p-5 rounded-lg">
          <div className="flex gap-x-3 items-center">
            <MdKeyboardBackspace
              size={25}
              className="text-[#ff4d2d] cursor-pointer" // Added cursor-pointer
              onClick={() => setStep(1)}
            />
            <p className="text-lg text-center mt-4 font-medium opacity-70">
              Verify OTP
            </p>
          </div>
          <div className="mt-4"> {/* Added margin top */}
            <label htmlFor="otp" className="block mt-1 text-gray-600">
              OTP:
            </label>
            <input
              type="text"
              placeholder="Enter your 6 digit OTP here"
              name="otp"
              value={formdata.otp}
              className="w-full p-2 mt-2 outline-0 border-2 border-zinc-600 rounded-lg"
              onChange={handleChange}
            />
          </div>
          <button
            className="w-full mt-3 bg-[#ff4d2d] p-3 text-lg font-medium rounded-lg text-white cursor-pointer disabled:opacity-50" // Added disabled style
            onClick={handleVerifyOtp}
            disabled={verifyOtpMutation.isPending} // Changed from isLoading to isPending
          >
            {verifyOtpMutation.isPending ? "Verifying..." : "Verify OTP"} {/* Changed from isLoading to isPending */}
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="w-full max-w-md shadow-xl bg-white p-5 rounded-lg">
          <div className="flex gap-x-3 items-center">
            <MdKeyboardBackspace
              size={25}
              className="text-[#ff4d2d] cursor-pointer" // Added cursor-pointer
              onClick={() => setStep(2)}
            />
            <p className="text-lg text-center mt-4 font-medium opacity-70">
              Change Password
            </p>
          </div>
          <div className="mt-4"> {/* Added margin top */}
            <label htmlFor="password" className="block mt-1 text-gray-600">
              New Password:
            </label>
            <input
              type="password"
              placeholder="**********"
              name="password"
              value={formdata.password}
              className="w-full p-2 mt-2 outline-0 border-2 border-zinc-600 rounded-lg"
              onChange={handleChange}
            />
          </div>
          <div className="mt-3"> {/* Added margin top */}
            <label
              htmlFor="confirmpassword"
              className="block mt-1 text-gray-600"
            >
              Confirm Password:
            </label>
            <input
              type="password"
              placeholder="**********"
              name="confirmpassword"
              value={formdata.confirmpassword}
              className="w-full p-2 mt-2 outline-0 border-2 border-zinc-600 rounded-lg"
              onChange={handleChange}
            />
          </div>
          <button
            className="w-full mt-3 bg-[#ff4d2d] p-3 text-lg font-medium rounded-lg text-white cursor-pointer disabled:opacity-50" // Added disabled style
            onClick={handleChangePassword}
            disabled={changePasswordMutation.isPending} // Changed from isLoading to isPending
          >
            {changePasswordMutation.isPending ? "Updating..." : "Submit"} {/* Changed from isLoading to isPending */}
          </button>
        </div>
      )}
    </div>
  );
};

export default Forgetpassword;