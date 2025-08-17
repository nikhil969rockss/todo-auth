"use client";

import CommonInput from "@/components/CommonInput";
import { validateFormData } from "@/lib/ValidateFormData";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";
import { TbLoader2 } from "react-icons/tb";

const INITIAL_FORM_DATA = {
  fullname: "",
  email: "",
  password: "",
};

const INITIAL_ERROR = {
  nameError: "",
  emailError: "",
  passwordError: "",
};

//UI Page

const page = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [formDataError, setFormDataError] = useState(INITIAL_ERROR);
  const [error, setError] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [focus, setFocus] = useState(false);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (focus) {
      if (formData.password.length < 6) {
        setShowMessage(true);
      } else {
        setShowMessage(false);
      }
    } else {
      setShowMessage(false);
    }
  }, [formData.password, focus]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleOnChange = (e: { target: { name: string; value: string } }) => {
    const { name, value } = e.target || {};

    if (name) {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setFormDataError(INITIAL_ERROR);
    const { isError, errorIn } = validateFormData(formData);

    if (isError && errorIn === "name") {
      setFormDataError((prev) => ({
        ...prev,
        nameError: "Name should be at least 3 character",
      }));
      return;
    }
    if (isError && errorIn === "email") {
      setFormDataError((prev) => ({
        ...prev,
        emailError: "Please Enter a valid Email address",
      }));
      return;
    }
    if (isError && errorIn === "password") {
      setFormDataError((prev) => ({
        ...prev,
        passwordError: "Password must contain 6 character",
      }));
      return;
    }
    try {
      setLoading(true);

      const response = await fetch("/api/register", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.status === 400) {
        setError(data.message);
      }
      if (response.ok) {
        setFormData(INITIAL_FORM_DATA);
        setFormDataError(INITIAL_ERROR);
        router.push("/login");
      }
    } catch (error) {
      if (error instanceof Error) {
        console.log("Error in Regitering", error);
        setError(error.message || "Failed to register");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex h-screen w-full items-center justify-center p-3">
      <form
        onSubmit={handleRegister}
        className="sm:text-md w-full max-w-xl rounded-lg p-8 text-sm shadow-md shadow-white/10"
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
            value={formData.fullname}
            onChange={handleOnChange}
            required
            ref={inputRef}
            errorMessage={formDataError.nameError}
          />
          <CommonInput
            htmlFor="email"
            id="email"
            name="email"
            lable="Your Email"
            placeholder="email@example.com"
            type="email"
            value={formData.email}
            onChange={handleOnChange}
            required
            errorMessage={formDataError.emailError}
          />
          <CommonInput
            htmlFor="password"
            id="password"
            lable="Your Password"
            placeholder="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleOnChange}
            required
            showMessage={showMessage}
            setFocus={setFocus}
            errorMessage={formDataError.passwordError}
          />
          <button className="flex cursor-pointer items-center justify-center rounded-md bg-blue-700/30 px-4 py-2 transition-colors hover:bg-blue-700/70">
            {loading ? <TbLoader2 className="animate-spin" /> : "Register"}
          </button>
          {error && <p className="text-xs text-red-400">{error}</p>}
        </div>
        <p className="sm:text-md mt-4 text-xs text-white/70">
          Already a User?{" "}
          <Link className="hover:text-blue-400 hover:underline" href={"/login"}>
            Login
          </Link>
        </p>
      </form>
    </main>
  );
};

export default page;
