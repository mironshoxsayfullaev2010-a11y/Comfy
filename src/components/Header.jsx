import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="bg-info-content">
      <div className=" flex justify-end gap-[10px] container py-3">
        <Link to="/login" className="text-white ">Sign in / Guest</Link>
        <Link to="/register" className="text-white">Create Account</Link>
      </div>
    </div>
  );
}

export default Header;
