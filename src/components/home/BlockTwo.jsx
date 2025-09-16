import React from "react";
import Img from "../../assets/block2.1.png";
import Img2 from "../../assets/block2.2.png";
import Img3 from "../../assets/block2.3.png";

const BlockTwo = () => {
  return (
    <div className="container max-w-[90%] mx-auto">
      <div className="flex gap-5 justify-between py-12">
        {/* Birinchi blok */}
        <div
          className="w-[280px] h-[360px] flex items-end py-5 justify-center bg-cover bg-center shadow-lg 
          hover:scale-[1.07] transition duration-300"
          style={{ backgroundImage: `url(${Img})` }}
        >
          <p className="text-center text-white font-bold text-lg drop-shadow-lg">
            5 летних <br /> грунтовых кортов
          </p>
        </div>

        {/* Ikkinchi blok */}
        <div
          className="w-[280px] h-[360px] flex items-end py-5 justify-center bg-cover bg-center shadow-lg 
          hover:scale-[1.07] transition duration-300"
          style={{ backgroundImage: `url(${Img2})` }}
        >
          <p className="text-center text-white font-bold text-lg drop-shadow-lg">
            Зал с<br /> покрытием Hard
          </p>
        </div>

        {/* Uchinchi blok */}
        <div
          className="w-[280px] h-[360px] flex items-end py-5 justify-center bg-cover bg-center shadow-lg 
          hover:scale-[1.07] transition duration-300"
          style={{ backgroundImage: `url(${Img3})` }}
        >
          <p className="text-center text-white font-bold text-lg drop-shadow-lg">
            Трибуны <br /> и освещение
          </p>
        </div>
      </div>
    </div>
  );
};

export default BlockTwo;
