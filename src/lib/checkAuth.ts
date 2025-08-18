import { ApiResponse } from "@/lib/ApiResonse";
import User from "@/model/user.model";

import { cookies } from "next/headers";
import { ApiErrorResponse } from "./ApiErrorResponse";
import { cookieSignature, verifyCookie } from "./cookieVerify";
import Session from "@/model/session.model";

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
