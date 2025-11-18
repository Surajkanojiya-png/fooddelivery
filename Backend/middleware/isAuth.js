
import jwt from "jsonwebtoken"



export const isAuth = async(req , res , next)=>{

   try {
     const {token} = req.cookies
     
    if(!token){
        return res.status(400).json({
            success: false,
            message: "token not found"
        })
    }
    console.log("hii")
    const decodetoken = await jwt.verify(token , process.env.SECRET_KEY)
   
   
    if(!decodetoken){
        return res.status(400).json({
            success: false,
            message: "token is not valid"


        })
    }
    req.userId = decodetoken.id;
   
    next()
   } catch (error) {
    console.log(error.message)
    
   }
}