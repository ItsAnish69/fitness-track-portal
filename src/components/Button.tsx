import React from "react";

export type ButtonVariant = "primary" | "secondary" | "tertiary";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  id: string; // Enforce unique ID requirement from guidelines
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  id,
  children,
  className = "",
  ...props
}) => {
  let baseStyles = "inline-flex items-center justify-center font-satoshi transition-all duration-200 cursor-pointer active:scale-95";

  let variantStyles = "";

  if (variant === "primary") {
    // shadow rules: 0 0 0 1px rgba(204,255,0,0.3), 0 4px 24px rgba(204,255,0,0.25)
    variantStyles = "bg-[#CCFF00] text-black font-semibold rounded-full px-8 py-3.5 text-sm tracking-wide shadow-[0_0_0_1px_rgba(204,255,0,0.3),_0_4px_24px_rgba(204,255,0,0.18)] hover:bg-[#B3E600] hover:scale-[1.02]";
  } else if (variant === "secondary") {
    variantStyles = "bg-transparent text-white border border-white/20 rounded-full px-8 py-3.5 text-sm hover:bg-white/5 hover:border-white/40";
  } else if (variant === "tertiary") {
    variantStyles = "bg-[#16181A] text-slate-100 border border-white/10 rounded-full px-6 py-2.5 text-sm hover:bg-[#202326]";
  }

  return (
    <button
      id={id}
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
