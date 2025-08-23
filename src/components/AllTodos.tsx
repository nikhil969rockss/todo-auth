"use client";
import { AnimatePresence } from "motion/react";
import TodoItem from "./TodoItem";
import { useTodos } from "@/context/TodoContext";

const AllTodos = () => {
  const { allTodos } = useTodos();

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
