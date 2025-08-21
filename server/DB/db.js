import mongoose from "mongoose";
export const connectDB = async () => {
  try{
    return await mongoose.connect(`${process.env.MONGO_URI}`, {
      dbName: "DOPPLEGANGER",
    });
  } catch(err){
    console.log(err);
  }

}