import React, { ReactNode } from "react";

import Navber from "@/components/navber";
import RightSidebar from "@/components/rightsidebar";
import Sidebar from "@/components/sidebar";

async function layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navber />

      <div className="mt-4 flex">
        <Sidebar />
        <div className="w-3/5">{children}</div>
        <div className="w-1/5">
          <RightSidebar />
        </div>
      </div>
    </>
  );
}

export default layout;
