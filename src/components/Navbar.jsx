import React from "react";
import { Link } from "react-router";
import { Moon } from "lucide-react";
import NavLinks from "./Navlnks";

function Navbar() {
  return (
    <nav className="bg-primary-content py-4">
      <div className="container flex items-center justify-between">
        <Link
          to="/"
          className="bg-info rounded-md py-2 px-5 text-neutral-content text-3xl font-bold"
        >
          C
        </Link>

        <ul className="flex gap-4 items-center">
          <NavLinks />
        </ul>

        <div>
          <Moon />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
