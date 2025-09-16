import React from 'react'
import Logo from "../../assets/Logo.png";
import { FaYoutube } from "react-icons/fa6";
import { FaVk } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const menuItems = [
    { name: "Главная", path: "/" },
    { name: "О клубе", path: "/about" },
    { name: "Турниры", path: "/news" },
    { name: "Услуги", path: "/services" },
    { name: "Детский теннис", path: "/kids" },
    { name: "Галерея", path: "/gallery" },
    { name: "Цены", path: "/prices" },
    { name: "Контакты", path: "/contacts" },
  ];

  return (
    <nav className="flex py-5 items-center justify-between px-5 border-b border-gray-100 bg-black">
      {/* Logo */}
      <div>
        <img src={Logo} alt="Logo" className="h-12" />
      </div>

      {/* Menu */}
      <ul className="flex gap-10 text-white font-medium">
        {menuItems.map((item, idx) => (
          <li key={idx}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                isActive ? "text-yellow-400 transition" : "hover:text-gray-400 transition"
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Social icons */}
      <div className="flex items-center gap-5 text-white text-xl">
        <FaYoutube className="cursor-pointer hover:text-red-500 transition" />
        <FaVk className="cursor-pointer hover:text-blue-500 transition" />
      </div>
    </nav>
  );
};

export default Navbar;
