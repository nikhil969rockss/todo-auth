"use client";

import React, { useRef, useState } from "react";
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

  const lastTap = useRef(0); // for double tap on mobile

  const handleDoubleTapOnMobile = (e: React.TouchEvent) => {
    e.preventDefault();
    const now = Date.now();
    if (now - lastTap.current < 300) {
      handleEditTodo(
        todo._id,
        {
          title: editInput,
          completed: !todo.isCompleted,
        },
        true,
      );
      setEditMode(false);
      setIsEditing(false);
    }
    lastTap.current = now;
  };

  const handleEditTodo = async (
    id: string,
    updatedTodo: { title: string; completed: boolean },
    keepEditMode: boolean = false,
  ) => {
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
        credentials: "include",
      });

      const data = await response.json();
      if (response.status === 400) {
        setErrorMessage("Cannot save empty todo");
      }

      if (response.ok) {
        setAllTodos(data.data.reverse());
        if (!keepEditMode) {
          setEditMode(false);
          setIsEditing(false);
        }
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
        credentials: "include",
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
      className="group relative mt-6 flex items-center justify-between gap-3 rounded-md px-3 capitalize transition-colors duration-150 max-lg:bg-gray-700/30 lg:hover:bg-gray-700/30"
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
          onTouchEnd={handleDoubleTapOnMobile}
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
      <motion.div
        className={`flex items-center gap-3 transition-all duration-200 ${
          (isEditing && editMode) || !editMode
            ? "visible opacity-100 transition-all duration-200"
            : "invisible opacity-0 transition-all duration-200"
        } opacity-100 lg:opacity-0 lg:group-hover:opacity-100`}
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
      </motion.div>
      <p
        className={`absolute bottom-[-35%] left-0 w-full text-center text-xs transition-all delay-300 duration-150 select-none ${
          todo.isCompleted
            ? "left-[1000%] transition-all duration-300"
            : "opacity-30 lg:opacity-0 lg:group-hover:opacity-30"
        }`}
      >
        double click to mark complete
      </p>
    </motion.div>
  );
};

export default TodoItem;
