import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

export function Button({ 
  className = "", 
  variant = "primary", 
  size = "md", 
  children, 
  ...props 
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 duration-300 rounded-sm";
  
  const variants = {
    primary: "bg-btn-bg text-btn-text hover:bg-btn-hover",
    secondary: "bg-white text-text-primary border border-gray-200 hover:bg-gray-50",
    outline: "border border-current bg-transparent hover:opacity-70",
  };
  
  const sizes = {
    sm: "h-9 px-4 text-xs tracking-widest uppercase",
    md: "h-12 px-8 text-sm",
    lg: "h-14 px-10 text-base",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
