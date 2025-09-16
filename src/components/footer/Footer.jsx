import React from "react";
import { FaYoutube } from "react-icons/fa6";
import { FaVk } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";

const footer = () => {
  return (
    <div className="bg-[#F7ECE1]">
      <div className="container max-w-[90%] mx-auto">
        <nav className="flex py-7 items-center justify-between px-5 border-b border-gray-100">
          {/* Logo */}
       <p className="text-gray-400">2022 © Все права защищены.</p>

          {/* Menu */}
          <ul className="flex gap-10 text-black font-medium">
            <li>Главная</li>
            <li>О клубе</li>
            <li>Турниры</li>
            <li>Услуги</li>
            <li>Детский теннис</li>
            <li>Галерея</li>
            <li>Цены</li>
            <li>Контакты</li>
          </ul>

          {/* Social icons */}
          <div className="flex items-center gap-5 text-[#8D86C9] text-xl">
            <FaYoutube className="cursor-pointer hover:text-red-500 transition" />
            <FaVk className="cursor-pointer hover:text-blue-500 transition" />
         <FaTelegramPlane />

          </div>
        </nav>
      </div>
    </div>
  );
};

export default footer;
