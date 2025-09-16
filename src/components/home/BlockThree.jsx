import React from "react";
import Img from "../../assets/block3.1.png";

const BlockThree = () => {
  return (
    <div className="container max-w-[90%] mx-auto">
      <div className="max-w-[90%] mx-auto py-16 flex justify-end  gap-10 items-center relative">
        {/* Chap tomonda rasm */}
        <div>
          <img src={Img} alt="Теннис" className="w-[120] top-40 left-25 absolute  shadow-lg" />
        </div>

        {/* O‘ng tomonda matn */}
        <div className="bg-[#f9f2eb] w-170 py-25 px-30 shadow-md  ">
          <h2 className="text-3xl font-bold mb-4">Спортивный клуб</h2>
          <p className="text-gray-700 mb-4">
            Imperdiet lorem ipsum, pulvinar aliquet sit ultrices in sit turpis.
            Ultricies erat pretium risus quam tincidunt non viverra porttitor.
            Sollicitudin enim nunc in nisi donec vel. Blandit mauris vitae amet
            aliquet ultrices mauris pellentesque. Non ipsum commodo, sit mi sit
            netus aenean nisl. Donec sit pellentesque enim, vestibulum.
          </p>
          <p className="text-gray-700 mb-6">
            Condimentum hac adipiscing purus in augue nisi. Convallis ut nisi.
          </p>

          <h3 className="text-xl font-semibold mb-4">
            Ornare orci ut dictum nulla fames.
          </h3>

          <ul className="space-y-3 text-gray-700">
            <li className="flex gap-2">
              <span className="w-2 h-2 mt-2 rounded-sm bg-purple-600"></span>
              Euismod diam, vel venenatis bibendum sodales sem hendrerit
              vulputate sagittis.
            </li>
            <li className="flex gap-2">
              <span className="w-2 h-2 mt-2 rounded-sm bg-purple-600"></span>
              Nisl senectus sed malesuada donec. Interdum malesuada bibendum
              imperdiet elementum auctor vitae in.
            </li>
            <li className="flex gap-2">
              <span className="w-2 h-2 mt-2 rounded-sm bg-purple-600"></span>
              Quam purus ornare dictum pharetra. Sed viverra tellus sollicitudin
              urna, sagittis.
            </li>
            <li className="flex gap-2">
              <span className="w-2 h-2 mt-2 rounded-sm bg-purple-600"></span>
              Scelerisque urna senectus commodo, nam. Donec nibh tempus imperdiet
              nisi, tincidunt mus egestas nisl nullam.
            </li>
          </ul>
        </div> 
      </div>
    </div>
  );
};

export default BlockThree;
