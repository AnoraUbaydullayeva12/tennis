import React, { useState } from "react";

import { GrFormNextLink } from "react-icons/gr";
import { GrFormPreviousLink } from "react-icons/gr";
import { MdOutlineVerticalAlignTop } from "react-icons/md";
import Img from '../../assets/block5,1.png'
import Img2 from '../../assets/headerBg.png'
import Img3 from '../../assets/block3.1.png'

const prices = [
    { title: "Зимний сезон 2021–2022" },
    { title: "Абонементы" },
    { title: "Скидки" },
    { title: "Дополнительные услуги" },
];


const services = [
    {
        title: "Уютное кафе",
        img: Img,
    },
    {
        title: "Фитнес-зал",
        img: Img2,
    },
    {
        title: "Бассейн",
        img: Img3,
    },
];

export default function ServicesSection() {
    const [activeIndex, setActiveIndex] = useState(null);
    const [current, setCurrent] = useState(0);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % services.length);
    };

    const prevSlide = () => {
        setCurrent((prev) =>
            prev === 0 ? services.length - 1 : prev - 1
        );
    };

    return (
        <div className="container max-w-[90%] mx-auto
">
            <div className=" flex justify-between items-center gap-10 py-10">
                {/* Left side – Accordion */}
                <div>
                    <h2 className="text-3xl font-bold mb-10">Цены и абонементы</h2>
                    <div className="space-y-4">
                        {prices.map((item, index) => (
                            <div
                                key={index}
                                className="bg-[#8D86C9] text-white rounded-lg shadow-md"
                            >
                                <button
                                    onClick={() => toggleAccordion(index)}
                                    className="w-150 flex justify-between items-center px-6 py-4 font-medium"
                                >
                                    {item.title}
                                    <span>{activeIndex === index ? <MdOutlineVerticalAlignTop />
                                        : <GrFormPreviousLink size={24} />
                                    }</span>
                                </button>
                                {activeIndex === index && (
                                    <div className="px-5 py-5 text-sm bg-purple-50 text-gray-700">
                                        Контент для: {item.title}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right side – Slider */}
                <div>
                    <div className="flex justify-between items-center mb-10">
                        <h2 className="text-3xl font-bold">Услуги</h2>

                        <div className="flex gap-3 mt-4 justify-end">
                            <button
                                onClick={prevSlide}
                                className="bg-[#8D86C9] hover:bg-purple-600 text-white px-3 py-2 rounded-lg shadow-md"
                            >
                                <GrFormPreviousLink size={24} />

                            </button>
                            <button
                                onClick={nextSlide}
                                className="bg-[#8D86C9] hover:bg-purple-600 text-white px-3 py-2 rounded-lg shadow-md"
                            >
                                <GrFormNextLink size={24} />
                            </button>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="overflow-hidden rounded-xl shadow-lg">
                            <img
                                src={services[current].img}
                                alt={services[current].title}
                                className="w-full h-64 object-cover bg-black/50"
                            />
                            <div className="absolute bottom-15 left-6  text-white px-4 py-2 rounded-lg text-2xl font-semibold">
                                {services[current].title}
                            </div>
                        </div>

                        {/* Buttons */}

                    </div>
                </div>
            </div>
        </div>
    );
}
