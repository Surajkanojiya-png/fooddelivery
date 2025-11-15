import React ,{useState} from 'react'
import { MdKeyboardBackspace } from "react-icons/md";
import { useNavigate } from 'react-router';


const Forgetpassword = () => {
    const [step , setStep] = useState(  3)
    const navigate  = useNavigate()
  return (
    <div className="w- h-screen flex items-center justify-center bg-[#beaeaa]">
    {step===1 &&
    <div className="w-full max-w-md  shadow-xl bg-white p-5 rounded-lg">
    <div className=' gap-x-3'>
       <MdKeyboardBackspace  size={25} className="text-[#ff4d2d]"
       onClick={()=>navigate(-1)}/>
        <p className=' text-lg text-center mt-4 font-medium opacity-70'>Forget Password</p>

    </div>
    <div>
        <label htmlFor="email" className="block mt-1 text-gray-600">Email:</label>
        <input type="email" placeholder="Enter your Email here" 
        className=" w-full p-2 mt-2 outline-0 border-2 border-zinc-600 rounded-lg px-2" />
    </div>
    <button className="w-full mt-3 bg-[#ff4d2d] p-3 text-lg font-medium rounded-lg text-white cursor-pointer">Submit</button>
    </div>
       }
       {
        step===2 &&
        <div className="w-full max-w-md  shadow-xl bg-white p-5 rounded-lg">
    <div className=' gap-x-3'>
       <MdKeyboardBackspace  size={25} className="text-[#ff4d2d]"
       onClick={()=>navigate(-1)}/>
        <p className=' text-lg text-center mt-4 font-medium opacity-70'>Forget Password</p>

    </div>
    <div>
        <label htmlFor="otp" className="block mt-1 text-gray-600">OTP:</label>
        <input type="text" placeholder="Enter you 6 digit OTP here" 
        className=" w-full p-2 mt-2 outline-0 border-2 border-zinc-600 rounded-lg px-2" />
    </div>
    <button className="w-full mt-3 bg-[#ff4d2d] p-3 text-lg font-medium rounded-lg text-white cursor-pointer">Verify OTP</button>
    </div>

       }
       {
        step ===3 &&
        <div className="w-full max-w-md  shadow-xl bg-white p-5 rounded-lg">
    <div className=' gap-x-3'>
       <MdKeyboardBackspace  size={25} className="text-[#ff4d2d]"
       onClick={()=>navigate(-1)}/>
        <p className=' text-lg text-center mt-4 font-medium opacity-70'>Change Password</p>

    </div>
    <div>
        <label htmlFor="password" className="block mt-1 text-gray-600">New Password:</label>
        <input type="password" placeholder="**********" 
        className=" w-full p-2 mt-2 outline-0 border-2 border-zinc-600 rounded-lg px-2" />
    </div>
    <div>
        <label htmlFor="Confirm Password" className="block mt-1 text-gray-600">Confirm password:</label>
        <input type="password" placeholder="**********" 
        className=" w-full p-2 mt-2 outline-0 border-2 border-zinc-600 rounded-lg px-2" />
    </div>
    <button className="w-full mt-3 bg-[#ff4d2d] p-3 text-lg font-medium rounded-lg text-white cursor-pointer">Submit</button>
    </div>
       }
    </div>
  )
}

export default Forgetpassword
