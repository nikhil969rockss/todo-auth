// This route end point is for if you use fetch from the client

import validator from "validator";
import { ApiErrorResponse } from "@/lib/ApiErrorResponse";
import { ApiResponse } from "@/lib/ApiResonse";
import User from "@/model/user.model";
import { connectToDb } from "@/lib/connectToDb";

export async function POST(request: Request) {
  await connectToDb();
  try {
    const { fullname, email, password } = await request.json();

    // sanitize data
    if (!fullname || !email || !password) {
      return ApiResponse("All fields are required", null, 400);
    }
    if (!validator.isEmail(email)) {
      return ApiResponse("Enter a valid Email address", null, 400);
    }
    if (password.length < 6) {
      return ApiResponse(
        "Password must contain at least 6 characters",
        null,
        400,
      );
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return ApiResponse("This email is already exists", null, 400);
    }
    const hashPassword = await User.hashPassword(password);
    const newUser = new User({
      fullname: fullname,
      email: email,
      password: hashPassword,
    });
    await newUser.save();
    return ApiResponse("user created", null, 201);
  } catch (error) {
    if (error instanceof Error) {
      return ApiErrorResponse("Something went wrong", error, 500);
    }
  }
}
