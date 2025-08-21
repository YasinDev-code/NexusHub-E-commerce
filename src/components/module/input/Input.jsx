import React from "react";

export default function Input({
  icon,
  type,
  value,
  onChange,
  customeStyle,
  placeholder,
}) {
  return (
    <div className="flex items-center gap-x-5 py-3.5 px-5 rounded-md border border-gray-400">
      {icon}
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`focus:outline-none ${customeStyle || ""}`}
      />
      </div>
  );
}
