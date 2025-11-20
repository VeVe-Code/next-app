import React from "react";

function button({
  icon,
  children,
  variant = "normal",
  ...props
}: {
  icon?: string | React.ElementType;
  children?: React.ReactNode;
  variant?: "normal" | "outlined";
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  // eslint-disable-next-line prefer-const
  let Icon = icon;
  return (
    <button
      {...props}
      className={` mt-5 flex w-full items-center justify-center gap-2 rounded   px-1  py-2
        ${variant === "normal" ? "bg-blue-600" : "border-2 border-blue-700"}
        `}
    >
      {Icon && <Icon />}
      {children}
    </button>
  );
}

export default button;
