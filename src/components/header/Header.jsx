import React from "react";

import Bg from "../../assets/headerBg.png";
import { FaPlay } from "react-icons/fa";
import { LuStickyNote } from "react-icons/lu";
import Navbar from '../header/Navbar'
const Header = () => {
  return (
    <div
      className="bg-cover bg-center"
      style={{ backgroundImage: `url(${Bg})` }}
    >
      <div className="container max-w-[90%] mx-auto">
        <div className="text-white py-30">
          <h1 className=" font-bold text-4xl ">
            Петербургский <br /> теннисный клуб <br /> имени М.А. Пасечникова
          </h1>
          <div className="flex gap-6 py-10">
            <a href="https://www.youtube.com/watch?v=1KPTNsJPsYI&list=RD1KPTNsJPsYI&start_radio=1" target="_blank">
            <span className="bg-[#8D86C9] py-4 px-4 border border-white rounded-full flex justify-center items-center hover:bg-[#F7ECE1] hover:text-black transition duration-300">
              <FaPlay />
            </span>
            </a>
            <p className="">
              Посмотрите видео <br />о нашем клубе
            </p>
          </div>
        </div>
        <div className="flex justify-between">
          <div className="bg-[#8D86C9] p-8 w-80 text-white  hover:bg-[#F7ECE1] hover:text-black transition duration-300">
            <p className="">Услуги</p>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Аренда корта</h3>
              <LuStickyNote />
            </div>
          </div>
          <div className="bg-[#8D86C9] p-8 w-80 text-white hover:bg-[#F7ECE1] hover:text-black transition duration-300">
            <p className="">Услуги</p>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Аренда корта</h3>
              <LuStickyNote />
            </div>
          </div>{" "}
          <div className="bg-[#8D86C9] p-8 w-80 text-white hover:bg-[#F7ECE1] hover:text-black transition duration-300">
            <p className="">Услуги</p>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Аренда корта</h3>
              <LuStickyNote />
            </div>
          </div>{" "}
          <div className="bg-[#8D86C9] p-8 w-80 text-white hover:bg-[#F7ECE1] hover:text-black transition duration-300">
            <p className="">Услуги</p>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Аренда корта</h3>
              <LuStickyNote />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
