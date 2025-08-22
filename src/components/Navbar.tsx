"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { HiUserCircle } from "react-icons/hi2";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { FaUser } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { useRouter } from "next/navigation";

const Navbar = () => {
  type UserInfo = {
    id: string;
    fullname: string;
    email: string;
  };
  const [open, setOpen] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo>();
  const router = useRouter();

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch("/api/user");
        const data = await response.json();
        if (response.ok) {
          setUserInfo(data.data);
        }
      } catch (error) {
        console.log("Error fetching user", error);
      }
    }
    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/logout", {
        method: "POSt",
      });
      if (response.ok) {
        router.push("/login");
      }
    } catch (error) {
      console.log("Error in handleLogut", error);
    }
  };
  return (
    <nav className="mx-auto flex max-w-[800px] items-center justify-between p-5">
      <h1 className="bg-gradient-to-r from-blue-500 via-white to-neutral-800 bg-clip-text text-[max(2vw,24px)] font-bold">
        Toddy
      </h1>
      <div className="relative flex items-center gap-2 text-[max(2vw,28px)] select-none">
        {/* profile icon */}

        {/* TODO: implement dark mode feature */}

        <HiUserCircle
          title="profile info"
          onClick={() => setOpen(!open)}
          className="cursor-pointer rounded-full p-1 hover:bg-gray-700/70"
        />
        {/* beyond mobile screens */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ scale: 0, y: -50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ y: -100, scale: 0 }}
              className="absolute top-[120%] right-[-50%] hidden w-[280px] rounded-md bg-gradient-to-b from-gray-500/30 to-gray-900/40 p-2 text-[16px] md:block"
            >
              <div className="flex items-center gap-2">
                <FaUser />
                <p>{userInfo?.fullname}</p>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-gray-100/40">
                <MdOutlineMailOutline />
                <p>{userInfo?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="mt-3 w-full cursor-pointer rounded-xl bg-red-500/40 px-4 py-2 transition-all hover:bg-red-500/60 active:scale-95"
              >
                Logout
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* mobile screen side bar */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: 1000 }}
            animate={{ x: 0 }}
            exit={{ x: 1000 }}
            transition={{ damping: 0.3, ease: "anticipate" }}
            className="absolute top-0 right-0 z-[100] block h-full w-[50%] bg-black/50 backdrop-blur-md sm:hidden"
          >
            {/* close icon */}
            <IoMdCloseCircleOutline
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-[22px]"
            />
            <div className="mt-16">
              <div className="flex items-center gap-2 rounded-md bg-gray-500/10 p-3">
                <FaUser size={10} />
                {userInfo?.fullname}
              </div>
              <p className="flex items-center gap-2 rounded-md py-1 pl-3 text-sm text-gray-100/40">
                <MdOutlineMailOutline size={10} />
                {userInfo?.email}
              </p>
              <button
                onClick={handleLogout}
                className="mt-6 w-full cursor-pointer rounded-xl bg-red-500/50 px-4 py-2"
              >
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
