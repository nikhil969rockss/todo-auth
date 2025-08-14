"use client";
import CommonInput from "@/components/CommonInput";
import { validateFormData } from "@/lib/ValidateFormData";
import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";

const page = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errMessage, setErrMessage] = useState({
    nameError: "",
    emailError: "",
    passwordError: "",
  });

  const [showMessage, setShowMessage] = useState(false);
  const [focus, setFocus] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);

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

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    setErrMessage({ nameError: "", emailError: "", passwordError: "" });
    const { isError, errorIn } = validateFormData(formData);

    if (isError && errorIn === "name") {
      setErrMessage((prev) => ({
        ...prev,
        nameError: "Name should be at least 3 character",
      }));
      return;
    }
    if (isError && errorIn === "email") {
      setErrMessage((prev) => ({
        ...prev,
        emailError: "Please Enter a valid Email address",
      }));
      return;
    }
    if (isError && errorIn === "password") {
      setErrMessage((prev) => ({
        ...prev,
        passwordError: "Password must contain 6 character",
      }));
      return;
    }

    console.log(formData);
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
            name="name"
            lable="Your Name"
            placeholder="John Doe"
            type="text"
            value={formData.name}
            onChange={handleOnChange}
            required
            ref={inputRef}
            errorMessage={errMessage.nameError}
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
            errorMessage={errMessage.emailError}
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
            errorMessage={errMessage.passwordError}
          />
          <button className="cursor-pointer rounded-md bg-blue-700/30 px-4 py-2 transition-colors hover:bg-blue-700/70">
            Register
          </button>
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
