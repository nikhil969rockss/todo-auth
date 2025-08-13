import mongoose from "mongoose";

export const connectToDb = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      console.log("Already connected");
      return;
    }
    await mongoose.connect("mongodb://127.0.0.1:27017/todo_app");

    console.log(process.env.MONGO_LOCAL_URI);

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
