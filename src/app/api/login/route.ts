import { ApiErrorResponse } from "@/lib/ApiErrorResponse";
import { ApiResponse } from "@/lib/ApiResonse";
import { connectToDb } from "@/lib/connectToDb";
import { cookieSignature, cookieSignIn } from "@/lib/cookieVerify";
import Session from "@/model/session.model";
import User from "@/model/user.model";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  await connectToDb();
  try {
    const { email, password } = await request.json();
    const cookieStore = await cookies();
    // sanitize data
    if (!email || !password) {
      return ApiResponse("All fields are required", null, 400);
    }

    const user = await User.findOne({ email });
    if (!user) {
      return ApiResponse("Invlaid credentials", null, 400);
    }
    const isValidPassword = await user.comparePassword(password);

    if (!isValidPassword) {
      return ApiResponse("Invlaid credentials", null, 400);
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

    return ApiResponse("user logged In", [], 201);
  } catch (error) {
    if (error instanceof Error) {
      return ApiErrorResponse("Something went wrong", error, 500);
    }
  }
}
