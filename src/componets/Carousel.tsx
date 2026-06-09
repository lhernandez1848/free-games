"use client";

import { useState, useEffect } from "react";

type CarouselProps = {
  title: string;
  thumbnail: string;
  genre: string;
  short_description: string;
}

export default function Carousel({ data }: { data: CarouselProps[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if(!paused) {
        updateIndex(activeIndex + 1);
      }
    }, 5000);
    return () => clearInterval(interval);
  })

  const updateIndex = (newIndex: number) => {
    if (newIndex < 0) {
      newIndex = data.length - 1;
    } else if (newIndex >= data.length) {
      newIndex = 0;
    }

    setActiveIndex(newIndex);
  };

  return (
    <div className="overflow-hidden w-full h-full rounded-3xl">
      <div className="absolute z-2 size-full p-4 rounded-3xl bg-gray-900/30">
        <div className="w-fit rounded-2xl bg-indigo-900/40 p-2 text-sm text-gray-300">
          <p>{data[activeIndex].genre}</p>
        </div>
        <div className="w-full flex flex-col">
          <h2 className="text-3xl w-3/5 font-extrabold text-white [-webkit-text-stroke:1px_#636363]">{data[activeIndex].title}</h2>
          <p className="text-base font-semibold text-white mt-2">{data[activeIndex].short_description}</p>
        </div>
        <div>
          <button className="rounded-lg py-2 px-4 bg-pink-500 text-gray-100 hover:bg-pink-300/80">View</button>
        </div>
      </div>
      <div className="w-full h-full whitespace-nowrap transition-transform duration-500 ease-in-out carousel-frames-container" style={{ transform: `translateX(-${activeIndex * 100}%)` }} 
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} >
        {data.map((element, index) => {
          return <div className="w-full h-full inline-flex justify-center items-center" key={"carousel-frame-" + index}>
            <div className="w-full h-full flex justify-between gap-4">
              <div className="w-full h-full bg-center bg-no-repeat bg-cover"style={{ backgroundImage: "url(" + element.thumbnail + ")" }}></div>
            </div>
          </div>
        })}          
      </div>
    </div>
  )
}