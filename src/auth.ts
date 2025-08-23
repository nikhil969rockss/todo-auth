import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { connectToDb } from "./lib/connectToDb";
import User from "./model/user.model";
import Session from "./model/session.model";
import { cookieSignIn } from "./lib/cookieVerify";
import { cookies } from "next/headers";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],

  callbacks: {
    async signIn({ user }) {
      await connectToDb();
      const cookieStore = await cookies();
      const existingUser = await User.findOne({ email: user.email });
      if (!existingUser) {
        const newUser = await User.create({
          fullname: user.name,
          email: user.email,
          password: `google.${Math.random()}`,
          image: user.image,
        });
        // create session
        const session = await Session.create({
          userId: newUser._id,
        });
        const { sessionId } = cookieSignIn(session.id);

        cookieStore.set("SId", sessionId, {
          httpOnly: true,
          maxAge: 60 * 60 * 24,
          sameSite: "strict",
        });
        return true;
      }
      // if user already exists
      const session = await Session.create({
        userId: existingUser._id,
      });
      const { sessionId } = cookieSignIn(session.id);

      cookieStore.set("SId", sessionId, {
        httpOnly: true,
        maxAge: 60 * 60 * 24,
        sameSite: "strict",
      });
      return true;
    },
  },
});
