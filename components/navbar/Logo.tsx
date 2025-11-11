import React from "react";
import Link from "next/link";
import { GiHouseKeys } from "react-icons/gi";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2 cursor-pointer group">
      <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-sky-500 to-purple-600 rounded-lg shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-105">
        <GiHouseKeys className="text-white text-2xl" />
      </div>
      <div className="hidden md:flex flex-col">
        <span className="text-xl font-bold bg-gradient-to-r from-sky-600 to-purple-600 bg-clip-text text-transparent">
          OTTO
        </span>
        <span className="text-[10px] font-semibold text-slate-600 tracking-wider -mt-1">
          PROPERTIES
        </span>
      </div>
    </Link>
  );
};

export default Logo;