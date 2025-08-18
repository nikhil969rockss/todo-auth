import { ApiErrorResponse } from "@/lib/ApiErrorResponse";
import { ApiResponse } from "@/lib/ApiResonse";
import { checkAuth } from "@/lib/checkAuth";
import { connectToDb } from "@/lib/connectToDb";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  await connectToDb();
  try {
    const cookieStore = await cookies();

    const user = await checkAuth();
    if (user instanceof Response || user instanceof Error) return user;
    return ApiResponse("success", user, 200);
  } catch (error) {
    console.log("Error in get User", error);
    if (error instanceof Error) {
      return ApiErrorResponse("Something went wrong", error, 500);
    }
  }
}
