import Image from "next/image";
import React from "react";

import Input from "./input";

function navber() {
  return (
    <nav className=" flex items-center justify-between px-10 py-7">
      <div className="flex items-center gap-2">
        <Image
          src="/school.jpg"
          alt="logo"
          className="size-10 rounded-full"
          width={100}
          height={100}
        />
        <h1 className="font-bold">
          Creative <span className="text-blue-700">Coder</span>
        </h1>
      </div>
      <div className="w-[600px]">
        <Input placeholder="Search for anything" />
      </div>
      <div>
        <Image
          src="/S__1941539.jpg"
          alt="search"
          className="size-10 rounded-full"
          width={100}
          height={100}
        />
      </div>
    </nav>
  );
}

export default navber;
