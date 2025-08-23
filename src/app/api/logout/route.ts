import { ApiErrorResponse } from "@/lib/ApiErrorResponse";
import { ApiResponse } from "@/lib/ApiResonse";
import { connectToDb } from "@/lib/connectToDb";
import { verifyCookie } from "@/lib/cookieVerify";
import Session from "@/model/session.model";
import { cookies } from "next/headers";

export async function POST() {
  await connectToDb();
  const cookieStore = await cookies();

  try {
    const sessionId = await verifyCookie();
    if (!sessionId) {
      return ApiResponse("Session id expires, Please login", null, 401);
    }
    await Session.findByIdAndDelete(sessionId);
    //clear cookies as well
    cookieStore.delete("SId");
    cookieStore.delete("authjs.session-token");
    return ApiResponse("logout successfull", null, 200);
  } catch (error) {
    console.log("Error logging out", error);
    if (error instanceof Error) {
      return ApiErrorResponse("something went wrong", error, 500);
    }
  }
}
