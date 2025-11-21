import React from "react";

import { auth } from "@/auth";

async function page() {
  const session = await auth();
  console.log(session);
  return <> {session?.user?.name && <p>Hello, {session?.user?.name}</p>}</>;
}

export default page;
