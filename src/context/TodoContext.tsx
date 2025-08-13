"use client";

import { Todo } from "@/types/types";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";

interface TodoContext {
  allTodos: Todo[];
  setAllTodos: Dispatch<SetStateAction<Todo[]>>;
  editMode: boolean;
  setEditMode: Dispatch<SetStateAction<boolean>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  errorMessage: string;
  setErrorMessage: Dispatch<SetStateAction<string>>;
}

export const TodoContext = createContext<TodoContext | undefined>(undefined);

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos must be used within a TodoProvider");
  }

  return context;
};

const TodoContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [allTodos, setAllTodos] = useState<Todo[]>([]);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  return (
    <TodoContext.Provider
      value={{
        allTodos,
        setAllTodos,
        editMode,
        setEditMode,
        loading,
        setLoading,
        errorMessage,
        setErrorMessage,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export default TodoContextProvider;
