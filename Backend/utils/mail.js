import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config(); // MUST be at the top

const transporter = nodemailer.createTransport({
  service: "gmail", // lowercase
  auth: {
    user: process.env.APP_EMAIL,
    pass: process.env.APP_PASSWORD, // Gmail App Password
  },
});

console.log("Email:", process.env.APP_EMAIL);

export const SendOTP = async (to, otp) => {
  try {
    await transporter.sendMail({
      from: process.env.APP_EMAIL,
      to,
      subject: "Reset your password",
      html: `<p>Your OTP to reset password is ${otp}</p>`,
    });
    console.log("OTP sent successfully");
  } catch (error) {
    console.error("Error sending OTP:", error);
    throw error;
  }
};
