"use client";

import { useRef, useState } from "react";
import { MdModeEditOutline } from "react-icons/md";
import { RiDeleteBinFill } from "react-icons/ri";
import { FaCheck } from "react-icons/fa";
import { motion } from "motion/react";
import { useTodos } from "@/context/TodoContext";
import { Todo } from "@/types/types";

const TodoItem = ({ todo }: { todo: Todo }) => {
  const { setAllTodos, editMode, setEditMode, setErrorMessage, setLoading } =
    useTodos();

  const editRef = useRef<HTMLInputElement>(null);
  const [editInput, setEditInput] = useState(todo.title);
  const [isEditing, setIsEditing] = useState(false);

  const handleEditTodo = async (
    id: string,
    updatedTodo: { title: string; completed: boolean },
  ) => {
    console.log("return se pehele");

    setLoading(true);

    try {
      const response = await fetch(`/api/todos/${todo._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: updatedTodo.title,
          completed: updatedTodo.completed,
        }),
      });

      const data = await response.json();
      if (response.status === 400) {
        setErrorMessage("Cannot save empty todo");
      }

      if (response.ok) {
        setAllTodos(data.data.reverse());
        setEditMode(false);
        setIsEditing(false);
      }
    } catch (error) {
      if (error instanceof Error) {
        console.log("Error in Editing Todo", error);
        setErrorMessage(error.message || "Failed to edit todo");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (response.ok) {
        setAllTodos(data.data.reverse());
      }
    } catch (error) {
      console.log("Error in deleting todo", error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      exit={{ x: -1000 }}
      className="group relative mt-6 flex items-center justify-between gap-3 rounded-md px-3 capitalize transition-colors duration-150 hover:bg-gray-700/30"
    >
      {!isEditing ? (
        <motion.h3
          exit={{
            opacity: 0,
            x: -1000,
          }}
          onDoubleClick={() =>
            handleEditTodo(todo._id, {
              title: editInput,
              completed: !todo.isCompleted,
            })
          }
          className={`${
            todo.isCompleted ? "line-through opacity-50" : ""
          } flex-1 py-3 select-none`}
        >
          {todo.title}
        </motion.h3>
      ) : (
        <form
          className="flex-1 border"
          onSubmit={(e) => {
            e.preventDefault();
            handleEditTodo(todo._id, {
              title: editInput,
              completed: todo.isCompleted,
            });
          }}
        >
          <input
            ref={editRef}
            value={editInput}
            className="w-full p-2 px-3"
            onChange={(e) => setEditInput(e.target.value)}
          />
        </form>
      )}
      <div
        className={`${
          isEditing && editMode
            ? "visible opacity-100"
            : !editMode
              ? "opacity-0"
              : "invisible opacity-0"
        } flex items-center gap-3 transition-opacity duration-200 group-hover:opacity-100`}
      >
        <button
          disabled={todo.isCompleted}
          className={`${
            todo.isCompleted
              ? "scale-0 cursor-not-allowed opacity-0 transition-all duration-300"
              : "cursor-pointer"
          } rounded-lg bg-green-700 px-4 py-2 transition-all duration-300 hover:scale-105`}
          onClick={() => {
            setIsEditing(true);
            setEditMode(true);
          }}
        >
          {isEditing ? (
            <FaCheck
              onClick={() =>
                handleEditTodo(todo._id, {
                  title: editInput,
                  completed: todo.isCompleted,
                })
              }
              className="text-[max(1.2vw,16px)]"
            />
          ) : (
            <MdModeEditOutline className="text-[max(1.2vw,16px)]" />
          )}
        </button>
        <button
          onClick={() => handleDeleteTodo(todo._id)}
          className="cursor-pointer rounded-lg bg-red-700 px-4 py-2 transition-all duration-300 hover:scale-105"
        >
          <RiDeleteBinFill className="text-[max(1.2vw,16px)]" />
        </button>
      </div>
      <p
        className={`absolute bottom-[-35%] left-0 w-full text-center text-xs transition-all delay-300 duration-150 select-none ${
          todo.isCompleted
            ? "left-[200%] transition-all duration-300"
            : "opacity-0 group-hover:opacity-30"
        }`}
      >
        double click to mark complete
      </p>
    </motion.div>
  );
};

export default TodoItem;
