"use client";

import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import "bootstrap-icons/font/bootstrap-icons.css";
import {
  ClerkLoaded,
  ClerkLoading,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

const NavBar = () => {
  return (
    <div className="h-24 flex items-center justify-between mb-4 ">
      {/* LEFT */}
      <div className="w-[8%]">
        <Link href={"/"} className="flex">
          <Image
            src={"/header_logo.png"}
            alt="Header Logo "
            width={35}
            height={32}
            className="rounded-[50%]"
          />
          {/* <span className="pt-1 pl-2 pb-1 font-extrabold text-xl font tracking-[3px] ">
            circlewave
          </span> */}
        </Link>
      </div>
      {/* CENTER */}
      <div className="hidden lg:flex w-[50%]">
        {/* LINKS  */}
        <div className="flex justify-center items-center gap-10">
          <Link href={"/"} className="flex gap-2">
            <i className="bi bi-house-fill font-extrabold"></i>
            <span className="font-medium">Home</span>
          </Link>
          <Link href={"/"} className="flex gap-2">
            <i className="bi bi-people-fill font-extrabold"></i>
            <span className="font-medium">Friends</span>
          </Link>
          <Link href={"/"} className="flex gap-2">
            <i className="bi bi-collection-fill font-extrabold"></i>
            <span className="font-medium">Stories</span>
          </Link>
        </div>
          <div className="hidden xl:flex p-[7px] rounded bg-slate-100 items-center ml-16 px-10 ">
            <input type="text" placeholder="search...." className="bg-transparent outline-none" />
            <Image src={'/search.png'} alt="search logo"  width={16} height={16}/>

          </div>
      </div>
      {/* RIGHT */}
      <div className="">
        <ClerkLoading>
          <Image
            src={
              "https://icons8.com/preloaders/preloaders/1488/Iphone-spinner-2.gif"
            }
            alt="spinner loading"
            width={20}
            height={20}
          />
        </ClerkLoading>
        <ClerkLoaded>
          <SignedIn>
            <div className="hidden lg:flex items-center justify-center gap-5">
              <div className="cursor-pointer">
                <Image
                  src={"/people.png"}
                  alt="people"
                  width={20}
                  height={20}
                />
              </div>
              <div className="cursor-pointer">
                <Image
                  src={"/messages.png"}
                  alt="messages"
                  width={20}
                  height={20}
                />
              </div>
              <div className="cursor-pointer">
                <Image
                  src={"/notifications.png"}
                  alt="notifications"
                  width={20}
                  height={20}
                />
              </div>
              <UserButton />
            </div>
            
          </SignedIn>
          <SignedOut>
            <div className="flex gap-2">
              <i className="bi bi-person-fill text-black text-[19px]"></i>
              <Link href={"/sign-in"} className="font-medium">
                Login / Register{" "}
              </Link>
            </div>
          </SignedOut>
        </ClerkLoaded>
        <div className="flex gap-4 lg:hidden">
        <UserButton/>
        <MobileMenu />

        </div>
      </div>
    </div>
  );
};

export default NavBar;
