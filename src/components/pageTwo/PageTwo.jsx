import React from 'react'
import Bg from "../../assets/pageTwo/bgImg.png"
import Img from '../../assets/pageTwo/block1.png'
import Img2 from '../../assets/pageTwo/block2.png'
import Img3 from '../../assets/pageTwo/block3.png'
import Img4 from '../../assets/pageTwo/block4.png'
import Img5 from '../../assets/pageTwo/block5.png'
import Img6 from '../../assets/pageTwo/block6.png'

const newsData = [
  {
    date: "22 июля 2022 года",
    text: "Consequat consequat augue quis urna arcu scelerisque ac montes, sed. Arcu orci quam lectus orci in.",
    img: Img
  },
  {
    date: "4 апреля 2022 года",
    text: "Suspendisse orci fermentum congue enim risus velit neque. Mi.",
    img: Img2
  },
  {
    date: "30 ноября 2021 года",
    text: "Interdum proin amet nibh tortor sed vulputate mattis. Ridiculus porta ipsum neque ut vel vitae et.",
    img: Img3
  },
  {
    date: "22 июля 2022 года",
    text: "Nisl tempor vel tempor adipiscing id nulla magnis ut ultrices. Malesuada metus et in blandit.",
    img: Img4
  },
  {
    date: "22 июля 2022 года",
    text: "Libero fermentum pretium sed orci nunc, sagittis mollis lacus dolor. Tincidunt et enim sed ac faucibus.",
    img: Img5
  },
  {
    date: "22 июля 2022 года",
    text: "Netus hendrerit tortor laoreet duis proin nulla faucibus ultricies. Et urna fringilla nunc, metus nec.",
    img: Img6
  }
];

const PageTwo = () => {
  return (
    <div>
      {/* Header Section */}
      <div
        className="bg-cover bg-center py-20 flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${Bg})` }}
      >
        <h1 className="text-4xl font-bold drop-shadow-lg">Новости</h1>
      </div>

      {/* News Grid */}
      <div className="max-w-7xl mx-auto py-16 px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsData.map((item, index) => (
          <div key={index} className="bg-white shadow-md rounded-lg overflow-hidden">
            <img src={item.img} alt={`news-${index}`} className="w-full h-48 object-cover" />
            <div className="p-4">
              <p className="text-sm text-gray-500 mb-2">{item.date}</p>
              <p className="text-gray-700 mb-4">{item.text}</p>
              <button className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition">
                Подробнее
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PageTwo
