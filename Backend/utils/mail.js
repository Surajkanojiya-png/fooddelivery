import nodemailer from "nodemailer"

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.APP_EMAIL,
    pass: process.env.APP_PASSWORD,
  },
});


   export const SendOTP = async(to , otp)=>{
  await transporter.sendMail({
    from: process.env.APP_EMAIL,
    to,
    subject: "Reset your password",
    html:`<p> your otp to reset password ${otp} ` // HTML body
  });

  
  };