import mongoose from "mongoose";

export const connectToDb = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      console.log("Already connected");
      return;
    }
    await mongoose.connect(process.env.MONGO_LOCAL_URI as string);
    
    console.log("conection to db established");
    console.log(mongoose.connection.readyState);
  } catch (error) {
    if (error instanceof Error) {
      console.log(error);
      console.log("Error connecting to the databse: ", error.message);
      process.exit(1);
    }
  }
};
