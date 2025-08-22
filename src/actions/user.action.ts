"use server";

import { connectToDb } from "@/lib/connectToDb";
import { cookieSignIn } from "@/lib/cookieVerify";
import { registerUserSchema } from "@/lib/zodValidation";
import Session from "@/model/session.model";
import User from "@/model/user.model";
import { LoginState, RegisterState } from "@/types/types";
import { cookies } from "next/headers";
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
      errors: { message: "All fields are required" },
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
  } catch (error) {
    if (error instanceof Error) {
      return {
        success: false,
        errors: { message: error.message },
      };
    } else {
      return {
        success: false,
        errors: { message: "something went wrong" },
      };
    }
  }
};

// login

export const loginUser = async (
  prevState: LoginState,
  formData: FormData,
): Promise<LoginState> => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { success: false, errors: { message: "All fields are required" } };
  }
  await connectToDb();
  try {
    const cookieStore = await cookies();

    const user = await User.findOne({ email });
    if (!user) {
      return { success: false, errors: { message: "Invalid credentials" } };
    }
    const isValidPassword = await user.comparePassword(password);

    if (!isValidPassword) {
      return { success: false, errors: { message: "Invalid credentials" } };
    }

    const session = await Session.create({
      userId: user._id,
    });
    const { sessionId } = cookieSignIn(session.id);

    cookieStore.set("SId", sessionId, {
      httpOnly: true,
      maxAge: 60 * 60 * 24,
      sameSite: "strict",
    });

    const data = { fullname: user.fullname, email: user.email };

    return { success: true, message: "user logged in successfully", data };
  } catch (error) {
    if (error instanceof Error) {
      return {
        success: false,
        errors: { message: error.message },
      };
    } else {
      return {
        success: false,
        errors: { message: "something went wrong" },
      };
    }
  }
};
