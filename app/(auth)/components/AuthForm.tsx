"use client";
// import { signIn } from "next-auth/react";
import { signIn } from "next-auth/react";
import React from "react";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { Bounce, toast } from "react-toastify";

import Button from "@/components/button";

function AuthForm() {
  const loginwithgithub = async () => {
    try {
      await signIn("github", {
        redirectTo: "/",
      });
    } catch (e) {
      if (e) {
        toast.error("🦄 Wow so easy!", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          transition: Bounce,
        });
      }
    }
  };
  return (
    <div className="flex w-full gap-2">
      <Button icon={FaGoogle} variant="outlined">
        Login with Google
      </Button>

      <Button icon={FaGithub} variant="outlined" onClick={loginwithgithub}>
        Login with Github
      </Button>
    </div>
  );
}

export default AuthForm;
