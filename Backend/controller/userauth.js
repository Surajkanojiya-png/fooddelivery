import bcrypt from "bcrypt";
import User from "../models/usermodel.js";
import { generateToken } from "../utils/token.js";
import crypto from "crypto"
import {SendOTP} from "../utils/mail.js"
export const signup = async (req, res) => {
  try {
    const { fullname, email, password, mobileNo, role } = req.body;
    console.log(fullname, email, password, mobileNo, role)

    if (!fullname || !email || !password || !mobileNo || !role) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (mobileNo.length !== 10) {
      return res.status(400).json({
        success: false,
        message: "Mobile number must be exactly 10 digits long",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      fullname,
      email,
      mobileNo,
      role,
      password: hashedPassword,
    });

    const token = generateToken({ id: newUser._id });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser._id,
        fullname: newUser.fullname,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during signup",
    });
  }
};

export const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email, password);

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const user = await User.findOne({ email });
    console.log("Found user:", user); // Add this for debugging
    
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User does Not exist",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Password does not match"
      });
    }

    const token = generateToken({ id: user._id });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // FIXED: Changed newUser to user
    return res.status(200).json({ // Changed from 201 to 200 for login
      success: true,
      message: "User logged in successfully",
      user: {
        id: user._id, // Fixed: was newUser._id
        fullname: user.fullname, // Fixed: was newUser.fullname
        email: user.email, // Fixed: was newUser.email
        role: user.role, // Fixed: was newUser.role
      },
    });
  } catch (error) {
    console.error("SignIn error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during login",
    });
  }
};




export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    console.log(email)

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // Check if user exists
    const findUser = await User.findOne({ email });

    if (!findUser) {
      return res.status(404).json({
        success: false,
        message: "User doesn't exist",
      });
    }

    // Generate OTP
    const otp = crypto.randomInt(100000, 999999).toString();

    // Save OTP in DB
    findUser.resetOtp = otp;
    findUser.OtpExpires = Date.now() + 5 * 60 * 1000;// for 5 minute only
    findUser.isOtpVerified = false

    await findUser.save();

    // Send OTP email
    await SendOTP(email, otp);

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Check required fields
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    // Find user
    const user = await User.findOne({ email });

    if (
      !user || 
      user.resetOtp !== otp || 
      (user.OtpExpires && user.OtpExpires < Date.now())
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid or unexpired OTP",
      });
    }

    // Mark OTP as verified
    user.isOtpVerified = true;
    user.resetOtp = undefined;
    user.OtpExpires = undefined;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "OTP verified successfully",
    });

  } catch (error) {
    console.error("OTP Verification Error:", error);
    
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};



export const changepassword = async (req, res) => {
  try {
    const { email, password, confirmpassword } = req.body;
    console.log(email , password , confirmpassword)

    // Validate fields
    if (!email || !password || !confirmpassword) {
      return res.status(400).json({
        success: false,
        message: "Email, password, and confirm password are required",
      });
    }

    // Check password match
    if (password !== confirmpassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Optionally enforce OTP verification
    if (!user.isOtpVerified) {
      return res.status(403).json({
        success: false,
        message: "OTP verification required before changing password",
      });
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    user.isOtpVerified = false; // reset after use

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });

  } catch (error) {
    console.error("Change Password Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};



export const checkUser = async (req, res) => {
  try {
    const userId = req.userId; 
    console.log(userId)

    if (!userId) {
      return res.status(401).json({
        message: "User not authenticated"
      });
    }

    const user = await User.findById(userId).select('-password'); // Exclude password

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "User  fetched successfully",
      user
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};
