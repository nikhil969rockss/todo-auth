"use client";
import { useTodos } from "@/context/TodoContext";
import React, { useEffect } from "react";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { setUser } = useTodos();
  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch("/api/user");
        const data = await response.json();
        if (response.ok) {
          setUser(data.data);
        }
      } catch (error) {
        console.log("Error fetching user", error);
      }
    }
    fetchUser();
  }, [setUser]);
  return <div>{children}</div>;
};

export default ProtectedRoute;
