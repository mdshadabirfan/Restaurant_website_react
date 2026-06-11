import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinks = [
    { id: 1, text: "Home", pathTo: "/" },
    { id: 2, text: "About", pathTo: "/about" },
    { id: 3, text: "Menu", pathTo: "/menu" },
    { id: 4, text: "Contact", pathTo: "/contact" },
  ];
  return (
    <nav
      className="w-full h-16 flex items-center
            justify-between px-12 bg-white 
            shadow-md border-b border-gray-200
            z-10"
    >
      <NavLink
        to="/"
        className="bg-rose-600 
                w-10 h-10 rounded-full"
      />
      <nav
        className="flex items-center
                space-x-8"
      >
        {navLinks.map((link) => {
          return (
            <NavLink
              key={link.id}
              to={link.pathTo}
              className="text-gray-800
                        text-lg font-semibold
                        hover:text-rose-600 
                        transition-colors"
              href="#"
              style={({ isActive }) => ({
                color: isActive ? "#EC003F" : "#2D3748",
              })}
            >
              {link.text}
            </NavLink>
          );
        })}
      </nav>
    </nav>
  );
};

export default Navbar;
