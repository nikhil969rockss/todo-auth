"use client";
import { signIn, useSession } from "next-auth/react";
import GoogleIcon from "./GoogleIcon";

function SignInWithGoogleButton({ className }: { className?: string }) {
  return (
    <button
      onClick={async () => {
        await signIn("google", { callbackUrl: "/" });
      }}
      type="button"
      className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[hsl(217,87%,42%)] px-4 py-2 transition-colors hover:bg-[hsl(217,87%,52%)] ${className}`}
    >
      <span>
        <GoogleIcon />
      </span>
      Sign in with google
    </button>
  );
}

export default SignInWithGoogleButton;
