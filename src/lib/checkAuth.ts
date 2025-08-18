import { ApiResponse } from "@/lib/ApiResonse";
import User from "@/model/user.model";

import { cookies } from "next/headers";
import { ApiErrorResponse } from "./ApiErrorResponse";
import { cookieSignature } from "./cookieSignature";

export async function checkAuth() {
  try {
    const cookieStore = await cookies();
    const [userId, signatureFromCookie] =
      cookieStore.get("userId")?.value.split(".") || [];

    if (!userId) {
      return ApiResponse("kindly please Login", null, 401);
    }

    const signature = cookieSignature(userId);

    if (signature !== signatureFromCookie) {
      return ApiResponse("kindly please Login", null, 401);
    } 
    // The above code is working like JWT Token
    
    const user = await User.findById(userId);
    if (!user) {
      return ApiResponse("User not found, Login again", null, 404);
    }
    return user;
  } catch (error) {
    console.log("Error in checkAuth", error);
    if (error instanceof Error) {
      return ApiErrorResponse("Something went wrong", error, 500);
    }
  }
}
