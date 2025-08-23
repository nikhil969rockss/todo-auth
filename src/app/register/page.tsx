"use client";

// library imports
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { TbLoader2 } from "react-icons/tb";
import z from "zod";

import { registerUser } from "@/actions/user.action";
import CommonInput from "@/components/CommonInput";
import { registerUserSchema } from "@/lib/zodValidation";
import Toast from "@/components/Toast";
import SignInWithGoogleButton from "@/components/SignInWithGoogleButton";
import { useSession } from "next-auth/react";

const INITIAL_FORM_DATA = {
  fullname: "",
  email: "",
  password: "",
};

const INITIAL_ERROR = {
  fullname: "",
  email: "",
  password: "",
  message: "",
};

//UI Page
/* eslint-disable @typescript-eslint/no-explicit-any */
const Page = () => {
  const [registerData, setRegisterData] = useState(INITIAL_FORM_DATA);
  const [formDataError, setFormDataError] = useState<any>(INITIAL_ERROR);
  const [showMessage, setShowMessage] = useState(false); // for password hint
  const [focus, setFocus] = useState(false);

  const [state, formAction, isPending] = useActionState(registerUser, {
    message: "",
  });

  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();
  const session = useSession();

  // for password hint useEffect
  useEffect(() => {
    if (focus) {
      if (registerData.password.length < 6) {
        setShowMessage(true);
      } else {
        setShowMessage(false);
      }
    } else {
      setShowMessage(false);
    }
  }, [registerData.password, focus]);

  // for input focus at first time
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleOnChange = (e: { target: { name: string; value: string } }) => {
    const { name, value } = e.target || {};

    if (name) {
      setRegisterData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  useEffect(() => {
    if (!state.success && state.errors) {
      setFormDataError(state.errors);
    } else if (!state.success) {
      setFormDataError(state.errors);
    } else if (state.success) {
      router.push("/login");
    }
  }, [state, router]);

  const handleRegisterUser = async (formData: FormData) => {
    //validateion
    const fullname = formData.get("fullname") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const newUser = {
      fullname,
      email,
      password,
    };
    const { success, error } = registerUserSchema.safeParse(newUser);
    if (!success) {
      console.log(z.flattenError(error).fieldErrors);
      setFormDataError(z.flattenError(error).fieldErrors);
    } else {
      setFormDataError(INITIAL_ERROR);
      formAction(formData);
    }
  };

  return (
    <main className="mx-auto mt-10 flex w-full max-w-xl flex-col items-center justify-center rounded-lg p-8 text-sm shadow-md shadow-white/10 sm:mt-24">
      <Toast type="success" message={state.message as string} />
      <form
        // onSubmit={handleResterAction}
        action={handleRegisterUser}
        className="w-full sm:text-[16px]"
      >
        <h1 className="mb-8 bg-gradient-to-b from-white/70 to-gray-400/30 bg-clip-text text-center text-[max(2vw,24px)] font-bold text-transparent">
          Register
        </h1>
        <div className="flex flex-col gap-4">
          <CommonInput
            htmlFor="name"
            id="name"
            name="fullname"
            lable="Your Name"
            placeholder="John Doe"
            type="text"
            value={registerData.fullname}
            onChange={handleOnChange}
            required
            ref={inputRef}
            errorMessage={formDataError?.fullname}
          />
          <CommonInput
            htmlFor="email"
            id="email"
            name="email"
            lable="Your Email"
            placeholder="email@example.com"
            type="email"
            value={registerData.email}
            onChange={handleOnChange}
            required
            errorMessage={formDataError?.email}
          />
          <CommonInput
            htmlFor="password"
            id="password"
            lable="Your Password"
            placeholder="password"
            type="password"
            name="password"
            value={registerData.password}
            onChange={handleOnChange}
            required
            showMessage={showMessage}
            setFocus={setFocus}
            errorMessage={formDataError?.password}
          />
          <button className="flex cursor-pointer items-center justify-center rounded-md bg-blue-700/30 px-4 py-2 transition-colors hover:bg-blue-700/70">
            {isPending ? <TbLoader2 className="animate-spin" /> : "Register"}
          </button>

          {formDataError?.message && (
            <p className="text-xs text-red-400">{formDataError?.message}</p>
          )}
        </div>
        <p className="mt-4 text-xs text-white/70 sm:text-[16px]">
          Already a User?{" "}
          <Link className="hover:text-blue-400 hover:underline" href={"/login"}>
            Login
          </Link>
        </p>
      </form>
      <SignInWithGoogleButton className="mt-4" />
    </main>
  );
};

export default Page;
