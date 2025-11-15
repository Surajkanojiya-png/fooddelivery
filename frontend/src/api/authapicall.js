import axiosClient from "../axios/axiosClient"



export  const signupuser = async(payload)=>{
     const response = await axiosClient.post("/auth/signup" , payload);
     return response.data
}
export const loginuser = async(payload)=>{
    const response = await axiosClient.post("/auth/signin" , payload);
    return response.data

}