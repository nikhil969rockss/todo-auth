import { ApiResponse } from "@/lib/ApiResonse";
import User from "@/model/user.model";

import { cookies } from "next/headers";
import { ApiErrorResponse } from "./ApiErrorResponse";
import { cookieSignature } from "./cookieSignature";
import Session from "@/model/session.model";

export async function checkAuth() {
  try {
    const cookieStore = await cookies();
    const [sessionId, signatureFromCookie] =
      cookieStore.get("userId")?.value.split(".") || [];

    if (!sessionId) {
      return ApiResponse("session expires ,kindly please Login", null, 401);
    }

    const signature = cookieSignature(sessionId);

    if (signature !== signatureFromCookie) {
      return ApiResponse("kindly please Login", null, 401);
    }
    // The above code is working like JWT Token

    const session = await Session.findById(sessionId);

    if (!session) {
      return ApiResponse("session expires,kindly please Login", null, 401);
    }

    const user = await User.findById(session.userId);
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
