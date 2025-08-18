import { ApiErrorResponse } from "@/lib/ApiErrorResponse";
import { ApiResponse } from "@/lib/ApiResonse";
import { connectToDb } from "@/lib/connectToDb";
import { cookieSignature } from "@/lib/cookieSignature";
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
    const signature = cookieSignature(user.id);

    cookieStore.set("userId", `${user.id}.${signature}`, {
      httpOnly: true,
      maxAge: 60 * 60 * 24,
      sameSite: "strict",
    });

    return ApiResponse(
      "user logged In",
      {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
      201,
    );
  } catch (error) {
    if (error instanceof Error) {
      return ApiErrorResponse("Something went wrong", error, 500);
    }
  }
}
