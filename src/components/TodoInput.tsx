"use client";

import { useTodos } from "@/context/TodoContext";
import { BiLoaderCircle } from "react-icons/bi";
import { RxCrossCircled } from "react-icons/rx";
import { FormEvent, useEffect, useRef, useState } from "react";
import { IoAddCircle } from "react-icons/io5";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import Toast from "./Toast";

const TodoInput = () => {
  const [todoInput, setTodoInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { setAllTodos, errorMessage, loading, setLoading, setErrorMessage } =
    useTodos();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleAddTodo = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: todoInput }),
        credentials: "include",
      });
      const data = await response.json();
      if (response.status === 400) {
        setErrorMessage(data.message);
      }
      if (response.status === 401) {
        router.push("/login");
      }

      if (response.ok) {
        const response = await fetch("/api/todos");
        const data = await response.json();

        if (response.ok) {
          setAllTodos(data.data.reverse());
        }

        setTodoInput("");
      }
    } catch (error) {
      if (error instanceof Error) {
        console.log("Error Submitting input", error);
        setErrorMessage(error.message || "Failed to add todo");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleAddTodo} className="mt-4 flex items-center gap-4">
      {/* Error div */}
      <Toast type="error" message={errorMessage} />
      <input
        ref={inputRef}
        className="flex-1 rounded-md border border-white/10 p-3"
        type="text"
        placeholder="Enter a Todo"
        value={todoInput}
        onChange={(e) => setTodoInput(e.target.value)}
      />

      <button
        className="cursor-pointer rounded-md bg-blue-500 p-2 text-white"
        type="submit"
      >
        {loading ? (
          <BiLoaderCircle className="animate-spin text-[max(2vw,20px)]" />
        ) : (
          <IoAddCircle className="text-[max(2vw,20px)]" />
        )}
      </button>
    </form>
  );
};

export default TodoInput;
