import Image from "next/image";
import React from "react";
import { FaGoogle, FaGithub } from "react-icons/fa";

import Button from "@/components/button";
import Input from "@/components/input";

function page() {
  return (
    <div className="flex">
      <div className="flex size-full  h-screen items-center justify-center bg-blue-950 p-6">
        <div>
          <div className="flex items-center space-x-2">
            <Image src="/school.jpg" alt="logo" width={100} height={100} />
            <h1 className="text-4xl font-bold text-white">
              Creative <span className="text-blue-700">Coder</span> Forum
            </h1>
          </div>
          <p className="mt-5">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quos
            dolorem eligendi accusamus. Doloremque dignissimos ex ullam minima
            nesciunt, sed obcaecati quidem fuga esse eum magnam eligendi!
            Tempore id sequi quis!
          </p>
          <Button>Create and New account</Button>
        </div>
      </div>
      <div className="flex size-full h-screen items-center justify-center ">
        <form action="" className="w-4/5 space-y-6 ">
          <h1 className="semibold text-2xl">
            Sign in to Create <span className="text-blue-700">Coder</span> Forum
          </h1>
          <div className="mt-5 gap-6">
            <div>
              <Input placeholder="Enter your email" label="Email Address" />
            </div>

            <div className="mt-3 ">
              <Input placeholder="Enter your password" label="Password" />
            </div>
          </div>

          <Button>Sign in</Button>
          {/* <button className="mt-6 w-full rounded-xl bg-blue-700 p-2 font-bold text-white">
            Sign in
          </button> */}
          <div className="flex gap-2 ">
            <Button icon={FaGoogle}>Login with Google</Button>
            <Button icon={FaGithub}>Login with Github</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default page;
