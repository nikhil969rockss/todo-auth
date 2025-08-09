"use client";

import { Dispatch, useRef, useState } from "react";
import { MdModeEditOutline } from "react-icons/md";
import { RiDeleteBinFill } from "react-icons/ri";
import { FaCheck } from "react-icons/fa";
import { Todo } from "@/types/types";

type TodoItemProps = {
  editMode: boolean;
  setEditMode: Dispatch<React.SetStateAction<boolean>>;
  todo: Todo;
  handleEditTodo: (
    id: string,
    updatedTodo: { title: string; completed: boolean }
  ) => void;
  handleDelete: (id: string) => void;
};

const TodoItem: React.FC<TodoItemProps> = ({
  editMode,
  setEditMode,
  todo,
  handleEditTodo,
  handleDelete,
}) => {
  const editRef = useRef<HTMLInputElement>(null);
  const [editInput, setEditInput] = useState(todo.title);
  const [isEditing, setIsEditing] = useState(false);

  const handleComplete = () => {
    handleEditTodo(todo.id, {
      title: todo.title,
      completed: !todo.completed,
    });
  };

  return (
    <div
      onDoubleClick={handleComplete}
      className="flex justify-between items-center gap-3  hover:bg-gray-700/30 mt-4 p-3 capitalize transition-colors duration-150 rounded-md group relative "
    >
      {!isEditing ? (
        <h3
          className={`${
            todo.completed ? "line-through opacity-50" : ""
          } select-none`}
        >
          {todo.title}
        </h3>
      ) : (
        <input
          ref={editRef}
          className="flex-1 p-2 px-3 border"
          value={editInput}
          onChange={(e) => setEditInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && editInput.trim() !== "") {
              handleEditTodo(todo.id, {
                title: editInput,
                completed: todo.completed,
              });
              setIsEditing(false);
              setEditMode(false);
            }
          }}
        />
      )}
      <div
        className={`${
          isEditing && editMode
            ? "opacity-100 visible"
            : !editMode
            ? " opacity-0"
            : "opacity-0 invisible"
        } flex gap-3 items-center group-hover:opacity-100  transition-opacity duration-200 `}
      >
        <button
          disabled={todo.completed}
          className={`${
            todo.completed
              ? "cursor-not-allowed opacity-0 scale-0 transition-all duration-300"
              : "cursor-pointer"
          } bg-green-700 px-4 py-2   rounded-lg hover:scale-105 transition-all duration-300 `}
          onClick={() => {
            setIsEditing((prev) => !prev);
            setEditMode((prev) => !prev);
            if (editRef.current) {
              editRef.current.focus();
            }
          }}
        >
          {isEditing ? (
            <FaCheck
              onClick={() => {
                if (editInput.trim() !== "") {
                  handleEditTodo(todo.id, {
                    title: editInput,
                    completed: todo.completed,
                  });
                }
              }}
              className="text-[max(1.2vw,16px)]"
            />
          ) : (
            <MdModeEditOutline className="text-[max(1.2vw,16px)]" />
          )}
        </button>
        <button
          onClick={() => handleDelete(todo.id)}
          className="bg-red-700 px-4 py-2 cursor-pointer rounded-lg hover:scale-105 transition-all duration-300 "
        >
          <RiDeleteBinFill className="text-[max(1.2vw,16px)]" />
        </button>
      </div>
      <p
        className={` text-center  absolute bottom-[-30%] left-0 w-full text-xs transition-all duration-150 delay-300 select-none ${
          todo.completed
            ? "left-[200%] transition-all duration-300"
            : "group-hover:opacity-30 opacity-0   "
        }`}
      >
        double click to mark complete
      </p>
    </div>
  );
};

export default TodoItem;
