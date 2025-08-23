import { ApiResponse } from "@/lib/ApiResonse";
import User from "@/model/user.model";

import { ApiErrorResponse } from "./ApiErrorResponse";
import { verifyCookie } from "./cookieVerify";
import Session from "@/model/session.model";
import { cookies } from "next/headers";

export async function checkAuth() {
  try {
    const sessionId = await verifyCookie();

    if (!sessionId) {
      return ApiResponse("session id expires ,kindly please Login", null, 401);
    }
    // The above code is working like JWT Token

    const session = await Session.findById(sessionId);

    if (!session) {
      return ApiResponse("session expires,kindly please Login", null, 401);
    }

    const user = await User.findById(session.userId).select(
      "-password -createdAt -updatedAt -__v",
    );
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

export async function checkGoogleAuth() {
  const cookiesStore = await cookies();
  const authJsSessionGoogle = cookiesStore.get("authjs.session-token");
  if (!authJsSessionGoogle) {
    return ApiResponse("Session Expired, Please login", null, 401);
  }
  
  try {
    // Get user from session using the auth function from our auth.ts file
    const { auth } = await import("@/auth");
    const session = await auth();
    
    if (!session || !session.user) {
      return ApiResponse("Invalid session, Please login again", null, 401);
    }
    
    // Find or create user in database
    const user = await User.findOne({ email: session.user.email }).select(
      "-password -createdAt -updatedAt -__v"
    );
    
    if (!user) {
      return ApiResponse("User not found, Login again", null, 404);
    }
    
    return user;
  } catch (error) {
    console.log("Error in checkGoogleAuth", error);
    if (error instanceof Error) {
      return ApiErrorResponse("Something went wrong", error, 500);
    }
  }
}
