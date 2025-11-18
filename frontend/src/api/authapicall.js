import axiosClient from "../axios/axiosClient"



export const signupuser = async (payload) => {
  const response = await axiosClient.post("/auth/signup", payload);
  return response.data;   // MUST return the promise result
};

export const loginuser = async(payload) => {
    const response = await axiosClient.post("/auth/signin" , payload);
    return response.data

}


export const Sendotp = async(payload)=>{
    const response = await axiosClient.post("/auth/otp" , payload)
    return response.data;
}
export const verifyotp = async(payload)=>{
    const response = await axiosClient.post("/auth/verifyotp" , payload)
    return response.data
}
export const  changepassword = async(payload)=>{
    const response = await axiosClient.post("/auth/changepassword" , payload)
    return response.data
}

export const  fetchuser = async()=>{
    const response = await axiosClient.get("/auth/check")
    console.log(response.data)
    return response.data
}