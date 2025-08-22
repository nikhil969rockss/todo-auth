"use client";
import { AnimatePresence } from "motion/react";

import TodoItem from "./TodoItem";
import { useTodos } from "@/context/TodoContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const AllTodos = () => {
  const { allTodos, setAllTodos, setLoading } = useTodos();
  const router = useRouter();
  useEffect(() => {
    const getAllTodos = async () => {
      setLoading(true);
      try {
        const response = await fetch("/api/todos");

        const data = await response.json();
        if (response.status === 401) {
          router.push("/login");
        }
        if (response.ok) {
          setAllTodos(data.data.reverse());
        } else {
          setAllTodos([]);
        }
      } catch (error) {
        console.log("Error fetching Todos", error);
        setAllTodos([]);
      } finally {
        setLoading(false);
      }
    };
    getAllTodos();
  }, [setAllTodos, setLoading, router]);

  return (
    <AnimatePresence>
      {allTodos.length > 0 ? (
        allTodos.map((todo) => (
          <li className="list-none" key={todo._id}>
            <TodoItem todo={todo} />
          </li>
        ))
      ) : (
        <p className="mt-8 text-center opacity-50">No todos to shown</p>
      )}
    </AnimatePresence>
  );
};

export default AllTodos;
