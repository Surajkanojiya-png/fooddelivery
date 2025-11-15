import mongoose  from "mongoose";

 export const main = async()=>{
  try{
  await mongoose.connect(process.env.MONGODBURL);
  console.log("Databse connected successfully");
  }
  catch(error){
    console.log("failed to connect Database")
  }
}