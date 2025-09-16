import React, { useState } from "react";
import Img from '../../assets/block4.1.png';
import Img2 from '../../assets/block4.2.png';
import Img3 from '../../assets/block4.3.png';
import Img4 from '../../assets/block4.4.png';
import Img5 from '../../assets/block4.5.png';
import Img6 from '../../assets/block4,6.png';
import { GrFormNextLink } from "react-icons/gr";
import { GrFormPreviousLink } from "react-icons/gr";

const trainers = [
    {
        name: "Pulvinar aliquam",
        desc: "Arcu elit massa amet turpis vel consequat pellentesque sit.",
        img: Img,
    },
    {
        name: "Pretium odio",
        desc: "Bibendum aliquam volutpat nisi a duis in nisi.",
        img: Img2,
    },
    {
        name: "Aliquet consectetur",
        desc: "Id sapien sed nibh fermentum massa posuere ipsum.",
        img: Img3,
    },
    {
        name: "Blandit augue",
        desc: "Scelerisque accumsan pretium justo, vitae elit.",
        img: Img4,
    },
    {
        name: "Lorem lacus",
        desc: "Adipiscing amet, viverra dignissim egestas.",
        img: Img5,
    },
    {
        name: "Sed erat",
        desc: "Quis ullamcorper lacus risus tellus.",
        img: Img6,
    },
];

export default function Slider() {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % trainers.length);
    };

    const prevSlide = () => {
        setCurrent((prev) =>
            prev === 0 ? trainers.length - 1 : prev - 1
        );
    };

    return (
        <div className="container max-w-[90%] mx-auto
">
            <div className=" text-start py-10">
                <div className="flex justify-between items-center my-10">
                    <h2 className="text-3xl font-bold mb-8">Тренерский состав</h2>
                    <div className="mt-6 flex justify-center gap-4">
                        <button
                            onClick={prevSlide}
                            className="bg-[#8D86C9] hover:bg-purple-600 text-white px-4 py-2 rounded-lg shadow-md"
                        >
                            <GrFormPreviousLink size={24}/>
                        </button>
                        <button
                            onClick={nextSlide}
                            className="bg-[#8D86C9] hover:bg-purple-600 text-white px-4 py-2 rounded-lg shadow-md"
                        >
                            <GrFormNextLink size={24}/>

                        </button>
                    </div>
                </div>
                {/* Slider */}
                <div className="flex gap-6 justify-center overflow-hidden">
                    {trainers.slice(current, current + 6).map((t, idx) => (
                        <div
                            key={idx}
                            className="w-56 bg-white rounded-xl shadow-md p-4 flex flex-col items-center"
                        >
                            <img
                                src={t.img}
                                alt={t.name}
                                className="w-full h-64 object-cover rounded-lg mb-4"
                            />
                            <h3 className="text-lg font-semibold">{t.name}</h3>
                            <p className="text-sm text-gray-600">{t.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Buttons */}

            </div>
        </div>
    );
}
