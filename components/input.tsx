import React from "react";

function input({
  placeholder,
  label,
}: {
  placeholder?: string;
  label?: string;
}) {
  return (
    <div className="space-y-3">
      {label && <label htmlFor="">{label}</label>}
      <input
        type="text"
        // eslint-disable-next-line tailwindcss/no-contradicting-classname
        className="h-10 w-full rounded-full bg-black px-4 text-white"
        placeholder={placeholder}
      />
    </div>
  );
}

export default input;
