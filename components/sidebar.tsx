import React from "react";
import { IoIosHome } from "react-icons/io";

function sidebar() {
  return (
    <div className="mt-4 flex">
      <div className="w-1/5 px-3 py-2 ">
        <ul className="flex flex-col gap-10 ">
          <li className="flex items-center gap-2 rounded-2xl bg-blue-700 p-3 font-semibold text-white">
            <IoIosHome />
            Home
          </li>
          <li className=" rounded-2xl bg-blue-700 p-3 font-semibold text-white">
            About
          </li>
          <li className=" rounded-2xl bg-blue-700 p-3 font-semibold text-white">
            Contact
          </li>
          <li className=" rounded-2xl bg-red-700 p-3 font-semibold text-white">
            logout
          </li>
        </ul>
      </div>
      <div className="w-3/5">2</div>
      <div className="w-1/5">3</div>
    </div>
  );
}

export default sidebar;
