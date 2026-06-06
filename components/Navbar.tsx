"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import React from "react";

const Navbar = () => {
  const { theme, setTheme } = useTheme();
  
  return (
    <div className="flex items-center justify-between p-4 bg-gray-200 dark:bg-gray-800 fixed w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] border-b border-gray-400 z-10">
      <div className="hidden md:flex items-center gap-2 text-xs rounded-full ring-[1.5px] ring-gray-700 dark:ring-gray-500 ring-light-500 px-2">
        <Image src="/search.png" alt="Logo" width={14} height={14} />
        <input
          type="text"
          placeholder="Search..."
          className="w-[200px] p-2 bg-transparent outline-none text-black dark:text-white"
        />
      </div>

      <div className="flex items-center justify-end gap-6 w-full">
        <div className="flex items-center">
          <input
            type="checkbox"
            className="checkbox"
            id="checkbox"
            onChange={() =>
              setTheme(theme === "light" ? "dark" : "light")
            }
          />

          <label
            htmlFor="checkbox"
            className="flex justify-between w-8 h-4 bg-black rounded-2xl p-1 relative label"
          >
            <i className="fas fa-sun" />
            <i className="fas fa-moon" />

            <div className="w-3 h-3 absolute bg-yellow-600 rounded-full ball" />
          </label>
        </div>

        <Image
          src="/message.png"
          alt="Logo"
          width={20}
          height={20}
          className="invert(1) dark:invert"
        />

        <div className="relative flex items-center justify-center cursor-pointer">
          <Image
            src="/notifications.png"
            alt="notification"
            width={20}
            height={20}
            className="invert(1) dark:invert"
          />

          <div className="absolute -top-3 -right-3 bg-purple-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            <span className="">0</span>
          </div>
        </div>

        <div className="flex flex-col">
          <span className="text-xs leading-3 font-medium text-black dark:text-white">John Doe</span>
          <span className="text-[10px] text-gray-500 text-right">Admin</span>
        </div>

        <Image
          src="/avatar.png"
          alt="Logo"
          width={36}
          height={36}
          className="rounded-full"
        />
      </div>
    </div>
  );
};

export default Navbar;
