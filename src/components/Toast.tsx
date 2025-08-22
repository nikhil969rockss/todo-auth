"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { FaRegCircleCheck } from "react-icons/fa6";
import { RxCrossCircled } from "react-icons/rx";

type ToastProps = {
  type: "success" | "error";
  message: string;
  duration?: number;
};

const Toast: React.FC<ToastProps> = ({ type, message, duration = 2000 }) => {
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    if (message) {
      setTimeout(() => {
        setShowToast(false);
      }, duration);
    }
  }, [message, duration]);
  return (
    <AnimatePresence>
      {showToast && message && (
        <motion.div
          initial={{
            y: -100,
          }}
          animate={{
            y: 0,
          }}
          exit={{
            y: -100,
          }}
          className={`absolute top-0 left-0 flex w-full items-center justify-center gap-1 rounded-br-md rounded-bl-md p-2 ${type === "success" ? "bg-green-500/40" : "bg-gray-800/40"}`}
        >
          {type === "success" ? <FaRegCircleCheck /> : <RxCrossCircled />}
          <p>{message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
