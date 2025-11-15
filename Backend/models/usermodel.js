import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema(
  {
    fullname: {
      type: String,
      required: true,
      minlength: [5, "Minimum length should be 5 characters long"],
      maxlength: [20, "Maximum length should be 20 characters long"],
      trim: true,
    },

    email: {
      type: String,
      unique: true,
      trim: true,
      required: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters long"],
     
    },

    role: {
      type: String,
      enum: ["user", "owner", "deliveryboy"],
      default: "user",
    },

    mobileNo: {
      type: String,
      minlength: [10, "Minimum length should be 10 characters long"],
      maxlength: [10, "Maximum length should be 10 characters long"],
      required: true,
      trim: true,
    },

    resetOtp: {
      type: String,
     
    },

    OtpExpires: {
      type: Date,
      
    },

    isOtpVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
