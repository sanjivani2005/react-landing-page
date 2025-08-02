import React from "react";

const items = [
  { name: "COFFEE", image: "/assets/coffee.jpg", rowSpan: true },
  { name: "LUNCH", image: "/assets/lunch.jpg", rowSpan: true },
  { name: "BREAKFAST", image: "/assets/breakfast.jpg" },
  { name: "DRINKS", image: "/assets/wine.jpeg" },
  { name: "DINNER", image: "/assets/dinner.jpg", colSpan: true },
  { name: "DESSERTS", image: "/assets/dessert.jpg" },
];

export default function Menu() {
  return (
    <section className="w-full flex flex-col items-center bg-gradient-to-br from-white via-rose-50 to-white px-4 sm:px-8 md:px-16 py-12">
      
      <h2 className="text-xl italic text-rose-700 text-center">Discover Authentic English Flavours</h2>
      <h3 className="text-4xl font-bold text-rose-700 mt-2 text-center">Explore our menu</h3>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-[1200px]">
        {items.map(({ name, image, rowSpan, colSpan }) => (
          <div
            key={name}
            className={`relative group rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 ${
              rowSpan ? "row-span-2 md:h-[420px] h-[300px]" : "h-[200px]"
            } ${colSpan ? "col-span-2" : ""}`}
          >
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-white text-black text-xl px-4 py-2 rounded transition duration-300 group-hover:bg-rose-700 group-hover:text-white">
                {name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
