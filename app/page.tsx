import React from "react";

import { auth } from "@/auth";

import Navber from "../components/navber";
import Sidebar from "../components/sidebar";

async function page() {
  const session = await auth();
  console.log(session);
  return (
    <>
      <Navber />
      <Sidebar />
      {session?.user?.name && <p>Hello, {session?.user?.name}</p>}
    </>
  );
}

export default page;
