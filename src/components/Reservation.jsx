import React from 'react';

export default function Reservation() {
  return (
    <section className="bg-gray-100 min-h-screen flex items-center justify-center px-6 py-12">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Image */}
<div className="flex justify-center p-0">
  <img
    src="/assets/restaurant.jpg"
    alt="Restaurant Table"
    className="max-w-sm rounded-xl shadow-lg object-contain"
  />
</div>







        {/* Right Form */}
        <div>
          <h2 className="text-rose-700 text-xl font-semibold mb-1">Reservation</h2>
          <h1 className="text-4xl font-bold mb-6">Book your table</h1>

          <form className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600">Name</label>
              <input
                type="text"
                placeholder="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600">Phone</label>
              <input
                type="tel"
                placeholder="phone"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600">Email</label>
              <input
                type="email"
                placeholder="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm text-gray-600">Time</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-md">
                  <option>7:00</option>
                  <option>8:00</option>
                  <option>9:00</option>
                  <option>10:00</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm text-gray-600">Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-600">People</label>
              <input
                type="number"
                min="1"
                max="20"
                defaultValue="2"
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <button
              type="submit"
              className="bg-rose-700 hover:bg-rose-800 text-white px-6 py-2 rounded-full text-lg transition"
            >
              Book table →
            </button>
          </form>

          {/* Contact Info */}
          <p className="mt-8 text-center text-gray-700">To book call</p>
          <p className="text-center text-2xl text-rose-700 font-semibold mt-1">
            +123 232 123
          </p>
        </div>
      </div>
    </section>
  );
}
