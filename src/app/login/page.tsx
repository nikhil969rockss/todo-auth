"use client";
//Library imports
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { TbLoader2 } from "react-icons/tb";

//custom imports
import CommonInput from "@/components/CommonInput";
import { loginUser } from "@/actions/user.action";
import { useTodos } from "@/context/TodoContext";
import SignInWithGoogleButton from "@/components/SignInWithGoogleButton";

const Page = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [state, formAction, isPending] = useActionState(loginUser, {});
  const { user, setUser } = useTodos();
  const router = useRouter();

  const handleOnChange = (e: { target: { name: string; value: string } }) => {
    const { name, value } = e.target;
    if (name) {
      setLoginData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  useEffect(() => {
    if (!state.success) {
      console.log("me chala");
      setErrorMessage(state?.errors?.message as string);
    } else {
      setUser(state.data);
      console.log(user);
      router.push("/");
    }
  }, [state, setUser, user, router]);
  console.log(state);
  console.log(errorMessage);

  const handleLoginAction = async (formData: FormData) => {
    formAction(formData);
  };
  return (
    <main className="mx-auto mt-10 flex w-full max-w-xl flex-col items-center justify-center rounded-lg p-8 text-sm shadow-md shadow-white/10 sm:mt-24">
      <form action={handleLoginAction} className="w-full sm:text-[16px]">
        <h1 className="mb-8 bg-gradient-to-b from-white/70 to-gray-400/30 bg-clip-text text-center text-[max(2vw,24px)] font-bold text-transparent">
          Login
        </h1>
        <div className="flex flex-col gap-4">
          <CommonInput
            htmlFor="email"
            id="email"
            lable="Your Email"
            placeholder="Enter your email"
            type="email"
            name="email"
            required
            value={loginData.email}
            onChange={handleOnChange}
          />
          <CommonInput
            htmlFor="password"
            id="password"
            lable="Your Password"
            placeholder="Enter your password"
            type="password"
            name="password"
            required
            value={loginData.password}
            onChange={handleOnChange}
          />
          <button className="flex cursor-pointer items-center justify-center rounded-md bg-blue-700/30 px-4 py-2 transition-colors hover:bg-blue-700/70">
            {isPending ? <TbLoader2 className="animate-spin" /> : "Login"}
          </button>
          {errorMessage && (
            <p className="text-sm text-red-400">{errorMessage}</p>
          )}
        </div>
        <p className="mt-4 text-xs text-white/70 sm:text-[16px]">
          New User?{" "}
          <Link
            className="hover:text-blue-400 hover:underline"
            href={"/register"}
          >
            Register
          </Link>
        </p>
      </form>
      <SignInWithGoogleButton className="mt-4" />
    </main>
  );
};

export default Page;
