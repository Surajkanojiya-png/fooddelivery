import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useNavigate } from "react-router";
import { loginuser } from "../api/authapicall";
import ClipLoader from "react-spinners/ClipLoader";

const validationSchema = Yup.object({
  
  email: Yup.string()
    .required("Email is required")
    .matches(/^[A-Za-z0-9._%+-]+@gmail\.com$/, "Only Gmail addresses are allowed"),

  

  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/\d/, "Password must contain at least one number")
    .matches(/[@$!%*?&]/, "Password must contain at least one special character"),
});

const Signup = () => {
  const navigate= useNavigate()

  const { data, isPending, isError, error, mutate } = useMutation({
      mutationFn: loginuser,
      onSuccess: (data) => {
         navigate("/");
        console.log("signup success", data);
        navigate("/")
        // You might want to navigate or show success message here
      },
      onError: (error) => {
        console.log("signup error", error);
        // Handle error appropriately
      }
    });
 

  const handleSignup = (values) => {
    alert("You are signing up" , values);
    console.log(
      values
    )
    mutate(values)
  };
 

  const formik = useFormik({
    initialValues: {
     
      email: "",
      
      password: "",
    
      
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
        <p className="text-2xl text-center mb-3">Login</p>
        <p className="text-md opacity-80 mb-2">
          Create your account to get started with the delicious food deliveries
        </p>

        <form onSubmit={formik.handleSubmit}>
        
          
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
            <p className="text-blue-700 text-sm  mt-2 cursor-pointer transition-transform transform duration-300 active:scale-95 "
            onClick={()=>navigate("/forgetpassword")}>Forget Password</p>
            {formik.touched.password && formik.errors.password && (
              <small className="text-rose-500 font-semibold">{formik.errors.password}</small>
            )}
          </div>

          
          

         

          {/* Signup Button */}
          <button
            disabled={isPending}
            type="submit"
            className="w-full text-lg font-medium mt-2 px-2 py-3 bg-[#ff4d2d] rounded-lg text-white active:scale-95 transform transition-transform duration-200"
          >
           {isPending ? <ClipLoader  size={25}  color="#ffff"/> :"Login"}
          </button>

          <p className="mt-2 text-center">
            Don't have an account? <span onClick={()=>navigate("/signup")} className="text-blue-500 cursor-pointer">Signup</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;

