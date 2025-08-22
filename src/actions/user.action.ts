"use server";

import { connectToDb } from "@/lib/connectToDb";
import { registerUserSchema } from "@/lib/zodValidation";
import User from "@/model/user.model";
import { RegisterState } from "@/types/types";
import z from "zod";

export const registerUser = async (
  prevState: RegisterState,
  formData: FormData,
): Promise<RegisterState> => {
  const fullname = formData.get("fullname") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  if (!fullname || !email || !password) {
    return {
      message: "All fields are required",
      success: false,
    };
  }
  const newUser = {
    fullname,
    email,
    password,
  };

  // sanitizing data with zod

  const { success, data, error } = registerUserSchema.safeParse(newUser);
  if (!success) {
    return { success: false, errors: z.flattenError(error).fieldErrors };
  }

  await connectToDb();
  try {
    const { fullname, email, password } = data;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return { success: false, errors: { message: "Email already exists" } };
    }
    const hashPassword = await User.hashPassword(password);
    const newUser = new User({
      fullname: fullname,
      email: email,
      password: hashPassword,
    });
    await newUser.save();
    return { success: true, message: "User created successfully" };
  } catch (error: any) {
    return {
      success: false,
      errors: { message: error.message || "something went wrong" },
    };
  }
};
