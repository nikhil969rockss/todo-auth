import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TodoContextProvider from "@/context/TodoContext";
import { SessionProvider } from "next-auth/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Toddy",
  description:
    "tasks efficiently. It allows users to add new tasks quickly, mark tasks as complete, edit or delete them, and view the list of pending and completed items. The app typically focuses on a clean and intuitive interface to keep task management straightforward and clutter-free. Features often include task prioritization, drag-and-drop reordering, and responsive design for use on both mobile and desktop devices. This type of app helps users boost productivity by keeping their to-do list accessible and easy to update anytime, anywhere.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SessionProvider>
          <TodoContextProvider>{children}</TodoContextProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
