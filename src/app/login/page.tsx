"use client";
import CommonInput from "@/components/CommonInput";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const page = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  const handleOnChange = (e: { target: { name: string; value: string } }) => {
    const { name, value } = e.target;
    if (name) {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        body: JSON.stringify(formData),
        credentials: "include",
      });
      const data = await response.json();
      if (response.status === 400) {
        setErrorMessage(data.message);
      }

      if (response.ok) {
        router.push("/");
      }
    } catch (error) {
      console.log("Error in Login", error);
      if (error instanceof Error) {
        setErrorMessage(error.message || "Failed to register");
      }
    }
  };

  return (
    <main className="flex h-screen w-full items-center justify-center p-3">
      <form
        onSubmit={handleLogin}
        className="sm:text-md md w-full max-w-xl rounded-lg p-8 text-sm shadow-md shadow-white/10"
      >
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
            value={formData.email}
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
            value={formData.password}
            onChange={handleOnChange}
          />
          <button className="cursor-pointer rounded-md bg-blue-700/30 px-4 py-2 transition-colors hover:bg-blue-700/70">
            Login
          </button>
          {errorMessage && (
            <p className="text-xs text-red-400">{errorMessage}</p>
          )}
        </div>
        <p className="sm:text-md mt-4 text-xs text-white/70">
          New User?{" "}
          <Link
            className="hover:text-blue-400 hover:underline"
            href={"/register"}
          >
            Register
          </Link>
        </p>
      </form>
    </main>
  );
};

export default page;
