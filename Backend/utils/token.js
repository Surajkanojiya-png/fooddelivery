import jwt from "jsonwebtoken"

export const generateToken = async(payload)=>{

    const token =  jwt.sign(payload ,process.env.SECRET_KEY , {expiresIn:"7d"})
    return token 

}