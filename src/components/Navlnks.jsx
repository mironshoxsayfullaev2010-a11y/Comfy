import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  {
    id: 1,
    url: "/",
    text: "home",
  },
  {
    id: 2,
    url: "/about",
    text: "about",
  },
  {
    id: 3,
    url: "/products",
    text: "products",
  },
  {
    id: 4,
    url: "/cart",
    text: "cart",
  },
];

function NavLinks() {
  return (
    <>
      {links.map((link) => {
        return (
          <li key={link.id}>
            <NavLink to={link.url} className="capitalize">
              {link.text}
            </NavLink>
          </li>
        );
      })}
    </>
  );
}

export default NavLinks;
