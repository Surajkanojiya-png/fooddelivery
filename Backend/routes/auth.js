import express from "express"
import { changepassword, checkUser, sendOtp, signIn, signup, verifyOtp } from "../controller/userauth.js"
import { isAuth } from "../middleware/isAuth.js";

const authRouter = express.Router()


authRouter.post("/signup" , signup);
authRouter.post("/signin" , signIn);
authRouter.post("/otp" , sendOtp);
authRouter.post("/verifyotp"  , verifyOtp);
authRouter.post("/changepassword", changepassword);
authRouter.get("/check", isAuth , checkUser )

export default authRouter;