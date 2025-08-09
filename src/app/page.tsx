"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { IoAddCircle } from "react-icons/io5";

import TodoItem from "@/components/TodoItem";
import { Todo } from "@/types/types";

export default function Home() {
  const [todoInput, setTodoInput] = useState("");
  const [allTodos, setallTodos] = useState<Todo[]>([]);

  const [editMode, setEditMode] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleAddTodo = (e: FormEvent) => {
    e.preventDefault();
    const newTodo = {
      id: crypto.randomUUID(),
      title: todoInput,
      completed: false,
    };
    setallTodos((prev) => [...prev, newTodo]);
    setTodoInput("");
  };

  const handleEditTodo = (
    id: string,
    updatedTodo: { title: string; completed: boolean }
  ) => {
    const todosAfterUpdate = allTodos.map((todo) =>
      todo.id === id
        ? {
            ...todo,
            title: updatedTodo.title,
            completed: updatedTodo.completed,
          }
        : todo
    );

    setallTodos(todosAfterUpdate);
  };

  const handleDelete = (id: string) => {
    const todosAfterDelete = allTodos.filter((todo) => todo.id !== id);
    setallTodos(todosAfterDelete);
  };
  return (
    <main className="w-full h-screen overflow-x-hidden ">
      <section className=" max-w-[800px] p-5 sm:mt-24 mt 16 mx-auto">
        <h1 className="text-[max(2vw,24px)] font-bold bg-gradient-to-r  from-blue-500 via-white to-neutral-800 bg-clip-text">
          Toddy
        </h1>
        {/* Todo Input */}
        <form onSubmit={handleAddTodo} className="mt-4 flex items-center gap-4">
          <input
            ref={inputRef}
            className="border border-white/10 flex-1 p-3 rounded-md"
            type="text"
            placeholder="Enter a Todo"
            value={todoInput}
            onChange={(e) => setTodoInput(e.target.value)}
          />

          <button
            className=" bg-blue-500 cursor-pointer text-white p-2 rounded-md"
            type="submit"
          >
            <IoAddCircle className="text-[max(2vw,20px)]" />
          </button>
        </form>

        {/* Todo List */}
        <ul className="h-[60vh] no-scrollbar overflow-y-scroll">
          {allTodos.length > 0 ? (
            allTodos.map((todo) => (
              <li key={todo.id}>
                <TodoItem
                  handleDelete={handleDelete}
                  handleEditTodo={handleEditTodo}
                  todo={todo}
                  editMode={editMode}
                  setEditMode={setEditMode}
                />
              </li>
            ))
          ) : (
            <p className="text-center mt-8 opacity-50">No todos to shown</p>
          )}
        </ul>
      </section>
    </main>
  );
}
