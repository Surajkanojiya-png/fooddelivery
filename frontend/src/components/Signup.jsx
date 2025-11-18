import React, { useState } from "react";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";
import { useNavigate } from "react-router";
import { signupuser } from "../api/authapicall";
import ClipLoader from "react-spinners/ClipLoader";
const validationSchema = Yup.object({
  fullname: Yup.string()
    .required("Fullname is required")
    .min(3, "Minimum 3 letters required")
    .matches(/^[A-Za-z ]*$/, "Only letters and spaces are allowed"),

  email: Yup.string()
    .required("Email is required")
    .matches(/^[A-Za-z0-9._%+-]+@gmail\.com$/, "Only Gmail addresses are allowed"),

  mobileNo: Yup.string() // Changed from mobileNO to mobileNo
    .required("Mobile number is required")
    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number starting with 6-9"),

  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/\d/, "Password must contain at least one number")
    .matches(/[@$!%*?&]/, "Password must contain at least one special character"),
});

const Signup = () => {
  const navigate = useNavigate();
  const [activerole, setActiverole] = useState("user");

  // Fixed useMutation hook - removed extra comma and fixed typo
  const { data, isPending, isError, error, mutate } = useMutation({
    mutationFn: signupuser,
    onSuccess: (data) => {
      navigate("/")
      console.log("signup success", data);
      // You might want to navigate or show success message here
    },
    onError: (error) => {
      console.log("signup error", error);
      // Handle error appropriately
    }
  });

  const handleSignup = (values) => {
    console.log("You are signing up", values);
    mutate(values);
  };

  const handlerolechange = (role) => {
    setActiverole(role);
    formik.setFieldValue("role", role);
  };

  const formik = useFormik({
    initialValues: {
      fullname: "",
      email: "",
      mobileNo: "", // Consistent naming
      password: "",
      role: "user",
    },
    validationSchema,
    onSubmit: handleSignup,
  });

  const primarycolor = "#ff4d2d";
  const bordercolor = "#ddd";

  return (
    <div className="min-h-screen w-full px-2 py-3 flex items-center justify-center bg-[#beaeaa]">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-5">
        <h2 className="text-3xl font-semibold mb-2" style={{ color: primarycolor }}>
          Vingo
        </h2>
        <p className="text-2xl text-center mb-3">Signup</p>
        <p className="text-md opacity-80 mb-2">
          Create your account to get started with the delicious food deliveries
        </p>

        <form onSubmit={formik.handleSubmit}>
          {/* Full Name */}
          <div className="mb-3">
            <label htmlFor="fullname" className="block text-md">
              FullName:
            </label>
            <input
              name="fullname"
              className="w-full px-2 py-3 border-2 rounded-lg mt-0.5"
              type="text"
              placeholder="Enter your fullname here"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.fullname}
              style={{ borderColor: bordercolor }}
            />
            {formik.touched.fullname && formik.errors.fullname && (
              <small className="text-rose-500 font-semibold">{formik.errors.fullname}</small>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label htmlFor="email" className="block text-md">
              Email:
            </label>
            <input
              name="email"
              className="w-full px-2 py-3 border-2 rounded-lg mt-0.5"
              type="email"
              placeholder="xyz@gmail.com"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              style={{ borderColor: bordercolor }}
            />
            {formik.touched.email && formik.errors.email && (
              <small className="text-rose-500 font-semibold">{formik.errors.email}</small>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="password" className="block text-md">
              Password:
            </label>
            <input
              name="password"
              className="w-full px-2 py-3 border-2 rounded-lg mt-0.5"
              type="password"
              placeholder="*********"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              style={{ borderColor: bordercolor }}
            />
            {formik.touched.password && formik.errors.password && (
              <small className="text-rose-500 font-semibold">{formik.errors.password}</small>
            )}
          </div>

          {/* Mobile Number */}
          <div className="mb-3">
            <label htmlFor="mobileNo" className="block text-md">
              Mobile No:
            </label>
            <input
              name="mobileNo"
              className="w-full px-2 py-3 border-2 rounded-lg mt-0.5"
              type="text"
              placeholder="Enter your phone no"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.mobileNo}
              style={{ borderColor: bordercolor }}
            />
            {formik.touched.mobileNo && formik.errors.mobileNo && (
              <small className="text-rose-500 font-semibold">{formik.errors.mobileNo}</small>
            )}
          </div>

          {/* Role */}
          <div className="mb-3">
            <label className="block text-md">
              Role:
            </label>
            <div
              className="w-full flex items-center justify-between px-2 py-1 mt-0.5 rounded-lg text-white text-lg font-medium shadow-lg"
              style={{ backgroundColor: primarycolor }}
            >
              {["user", "owner", "deliveryboy"].map((role, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handlerolechange(role)}
                  className={`w-full text-center hover:bg-white hover:text-black cursor-pointer p-2 overflow-x-auto rounded-lg transition-all duration-200 active:scale-90 ${
                    activerole === role ? "bg-white text-black scale-90" : "bg-transparent text-white"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full text-lg font-medium mt-2 px-2 py-3 bg-[#ff4d2d] rounded-lg text-white active:scale-95 transform transition-transform duration-200 disabled:opacity-50"
          >
            {isPending ? <ClipLoader  size={25}  color="#ffff"/> :"Signup"}
          </button>

          {isError && (
            <div className="mt-3 p-2 bg-red-100 border border-red-400 text-red-700 rounded">
              {error?.message || "Signup failed. Please try again."}
            </div>
          )}

          <p className="mt-2 text-center">
            Already have an account? <span onClick={() => navigate("/login")} className="text-blue-500 cursor-pointer">Login</span> 
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;