import React from 'react';

export default function Welcome() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center gap-8 px-6 py-12 bg-white font-sans">
      
      {/* Image */}
      <img
        src="/assets/coffee.jpg"
        alt="Bistro Coffee"
        className="w-64 h-64 object-cover rounded-lg shadow-sm"
      />

      {/* Content */}
      <div className="text-left md:max-w-md">
        {/* Title */}
        <h2 className="text-base text-rose-700 font-medium mb-1">Bistro Restaurant</h2>
        <h3 className="text-2xl font-semibold text-black mb-4">Welcomes you</h3>

        {/* Description */}
        <p className="text-[25] text-gray-800 mb-6 leading-relaxed">
          Discover the charm of Bistro, an authentic English restaurant offering a taste of Ireland in every bite.
          Indulge in traditional English cuisine crafted with care, complemented by warm hospitality and a cozy ambiance.
          From hearty stews to savory pies, experience the flavors of English at Bistro.
        </p>

        {/* Button */}
        <button className="bg-rose-700 hover:bg-rose-800 text-white text-sm px-4 py-2 rounded-full shadow-sm transition">
          View on map →
        </button>
      </div>
    </section>
  );
}


