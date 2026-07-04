import React from "react";

const Button = ({
  text,
  iconSrc,
  iconAlt = "",
  variant = "solid", // "solid" | "outline"
  fullWidth = false,
  onClick,
  className = "",
  ...rest
}) => {
  const base =
    "flex items-center justify-center gap-2 font-bold text-sm px-6 py-3 transition-colors";

  const variants = {
    solid: "bg-black hover:bg-[#b3161f] text-white",
    outline: "bg-white border border-gray-300 text-black hover:border-black",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${base} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {iconSrc && <img src={iconSrc} alt={iconAlt} className="w-4 h-4" />}
      {text}
    </button>
  );
};

export default Button;