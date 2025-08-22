import { ApiErrorResponse } from "@/lib/ApiErrorResponse";
import { ApiResponse } from "@/lib/ApiResonse";
import { checkAuth } from "@/lib/checkAuth";
import { connectToDb } from "@/lib/connectToDb";
import { IUserSchema } from "@/model/user.model";

export async function GET(): Promise<Response | undefined> {
  await connectToDb();
  try {
    const user = await checkAuth();
    if (user instanceof Response) return user as Response;
    return ApiResponse<IUserSchema>("success", user, 200);
  } catch (error) {
    console.log("Error in get User", error);
    if (error instanceof Error) {
      return ApiErrorResponse("Something went wrong", error, 500);
    }
  }
}
