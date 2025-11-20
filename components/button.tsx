import React from "react";

function button({
  icon,
  children,
}: {
  icon?: string | React.ElementType;
  children?: React.ReactNode;
}) {
  // eslint-disable-next-line prefer-const
  let Icon = icon;
  return (
    <button className=" border-2xl mt-5 flex w-full items-center justify-center gap-2 rounded border-2 border-blue-700 px-1  py-2">
      {Icon && <Icon />}
      {children}
    </button>
  );
}

export default button;
