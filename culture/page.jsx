'use client';
// Minimalist card mosaic (core logic)
import React, { useState } from "react";
import Navbar from "../../../components/Navbar";
import cultureData from "./cultureData";
const states = Object.keys(cultureData);
const categoryIcons = {
  Language_Literature: "🗣️",
  Cuisine: "🍲",
  Arts_Architecture: "🏛️",
  Festivals_Celebrations: "🎉",
  Clothing_Attire: "👗",
  Historical_Cultural_Sites: "🪨",
  Tribal_Regional_Diversity: "🧑‍🌾",
};

export default function CultureNHeritage() {
  const [flipped, setFlipped] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <>
      <Navbar />
      <div className="min-h-screen py-20 bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <h2 className="text-4xl font-bold text-center text-orange-600 mb-12">
          Culture & Heritage of India
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {states.map((state) => (
            <div key={state} className="perspective">
              <div
                className={`
                  transition-transform duration-700 relative group
                  ${flipped === state ? "rotate-y-180" : ""}
                  card-flip w-full h-72
                `}
                onClick={() => flipped === state ? setFlipped(null) : setFlipped(state)}
              >
                {/* Front of card */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white shadow-xl rounded-lg p-4 backface-hidden">
                  <span className="text-2xl font-semibold mb-2">
                    {state.replace(/([A-Z])/g, " $1").trim()}
                  </span>
                  <span className="text-orange-300 font-bold text-lg">Click to view</span>
                </div>
                {/* Back of card */}
                <div className="absolute inset-0 flex flex-col justify-center items-center bg-orange-100 shadow-xl rounded-lg p-4 rotate-y-180 backface-hidden">
                  <div className="mb-2 font-bold text-lg text-orange-700">
                    Categories
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.keys(cultureData[state]).map((cat) => (
                      <button
                        key={cat}
                        onClick={e => {
                          e.stopPropagation();
                          setActiveCategory({ state, cat });
                        }}
                        className="rounded-full p-3 bg-white shadow hover:bg-orange-200 text-2xl"
                      >
                        {categoryIcons[cat]}
                        <div className="mt-1 text-xs text-gray-500">{cat.replace(/_/g, " ")}</div>
                      </button>
                    ))}
                  </div>
                  <button
                    className="mt-5 text-orange-600 underline"
                    onClick={e => { e.stopPropagation(); setFlipped(null); }}
                  >
                    ← Back
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for category details */}
        {activeCategory && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-40">
            <article className="bg-white rounded-lg shadow-2xl p-8 max-w-xl relative">
              <button className="absolute top-2 right-4 text-2xl" onClick={() => setActiveCategory(null)}>×</button>
              <h3 className="text-2xl mb-4 font-bold text-orange-700">
                {categoryIcons[activeCategory.cat]} {activeCategory.cat.replace(/_/g, " ")}
              </h3>
              {cultureData[activeCategory.state][activeCategory.cat].img &&
                <img
                  className="rounded w-full mb-4"
                  src={cultureData[activeCategory.state][activeCategory.cat].img}
                  alt=""
                />}
              <p className="text-gray-700 mb-3">{cultureData[activeCategory.state][activeCategory.cat].text}</p>
              <a
                href={cultureData[activeCategory.state][activeCategory.cat].wiki}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-600 font-semibold hover:underline"
              >
                Wikipedia
              </a>
            </article>
          </div>
        )}

        {/* --- Card flip effect CSS --- */}
        <style jsx>{`
          .perspective { perspective: 1000px; }
          .card-flip { transform-style: preserve-3d; cursor: pointer; }
          .rotate-y-180 { transform: rotateY(180deg); }
          .backface-hidden { backface-visibility: hidden; }
          .card-flip > * { min-height: 18rem; }
        `}</style>
      </div>
    </>
  );
}
