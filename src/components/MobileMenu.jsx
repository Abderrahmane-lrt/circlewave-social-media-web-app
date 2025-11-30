"use client";

import { useState } from "react";
import Link from "next/link";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  

  return (
    <div className={`lg:hidden pt-1 `}>
      <div className="flex flex-col gap-1" onClick={(e) => setIsOpen(!isOpen)}>
        <div
          className={`w-6 h-1 bg-blue-500 rounded-sm ${
            isOpen ? "rotate-45" : ""
          } origin-left ease-in-out duration-500`}
        />
        <div
          className={`w-6 h-1 bg-blue-500 rounded-sm ${
            isOpen ? "opacity-0" : ""
          } origin-left ease-in-out duration-500`}
        />
        <div
          className={`w-6 h-1 bg-blue-500 rounded-sm ${
            isOpen ? "-rotate-45" : ""
          } origin-left ease-in-out duration-500`}
        />
      </div>
      {isOpen && (
        <div className="bg-white absolute left-0 top-24 h-[calc(100vh-96px)] w-full flex flex-col items-center justify-center text-xl font-medium gap-5">
          <Link href={"/"}>Home</Link>
          <Link href={"/"}>Freinds</Link>
          <Link href={"/"}>Groups</Link>
          <Link href={"/"}>Histories</Link>
          <Link href={"/"}>Login</Link>
        </div>
      )}
    </div>
  );
};

export default MobileMenu;
