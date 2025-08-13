"use client";
import { AnimatePresence } from "motion/react";

import TodoItem from "./TodoItem";
import { useTodos } from "@/context/TodoContext";
import { useEffect } from "react";

const AllTodos = () => {
  const { allTodos, setAllTodos, } = useTodos();
  useEffect(() => {
    const getAllTodos = async () => {
      try {
        const response = await fetch("/api/todos");

        const data = await response.json();
        if (response.ok) {
          setAllTodos(data.data.reverse());
        } else {
          setAllTodos([]);
        }
      } catch (error) {
        console.log("Error fetching Todos", error);
        setAllTodos([]);
      }
    };
    getAllTodos();
  }, []);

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
