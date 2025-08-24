"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Todo } from "@/types/types";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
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
  user?: any;
  setUser: Dispatch<SetStateAction<any>>;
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
  const [user, setUser] = useState<any>({});
  const router = useRouter();
  const { status } = useSession();

  useEffect(() => {
    const getAllTodos = async () => {
      setLoading(true);
      try {
        const response = await fetch("/api/todos");

        const data = await response.json();
        if (response.status === 401 && status === "unauthenticated") {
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
  }, [setAllTodos, setLoading, router, status]);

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
        user,
        setUser,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export default TodoContextProvider;
