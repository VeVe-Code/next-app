import Link from "next/link";
import React from "react";
import { IoIosHome } from "react-icons/io";

import Routes from "@/route";

function sidebar() {
  return (
    <div className="w-1/5 px-3 py-2 ">
      <ul className="flex flex-col gap-10 ">
        <Link href={Routes.Home}>
          <li className="flex items-center gap-2 rounded-2xl bg-blue-700 p-3 font-semibold text-white">
            <IoIosHome />
            Home
          </li>{" "}
        </Link>
        <li className=" rounded-2xl bg-blue-700 p-3 font-semibold text-white">
          About
        </li>
        <Link href={Routes.Questions}>
          {" "}
          <li className=" rounded-2xl bg-blue-700 p-3 font-semibold text-white">
            Popular Question
          </li>
        </Link>
        <li className=" rounded-2xl bg-blue-700 p-3 font-semibold text-white">
          Contact
        </li>
        <li className=" rounded-2xl bg-red-700 p-3 font-semibold text-white">
          logout
        </li>
      </ul>
    </div>
  );
}

export default sidebar;
