import React, { ReactNode } from "react";
import { cn } from "@/utils/helper";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "small" | "large";
  className?: string;
  children?: ReactNode;
  outline?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  className,
  size = "small",
  outline = false,
  ...props
}) => {
  return (
    <button
      className={cn(
        `disabled:opacity-70 disabled:cursor-not-allowed rounded-lg hover:opacity-90 transition w-full bg-gradient-to-r from-sky-500 to-sky-600 border-sky-500 text-white py-[8px] shadow-sm hover:shadow-md `,
        size === "small"
          ? " text-[16px] font-medium border-[1px]"
          : " text-[18px] font-semibold border-2",
        outline
          ? "bg-white border-[1px] border-slate-300 text-slate-700 hover:bg-slate-50 shadow-none"
          : "bg-gradient-to-r from-sky-500 to-sky-600 border-sky-500 text-white",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
