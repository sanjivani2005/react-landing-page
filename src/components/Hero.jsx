import { MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <div
      className="h-[90vh] bg-cover bg-black bg-opacity-50 bg-center bg-no-repeat text-white flex flex-col justify-center items-center"
      style={{ backgroundImage: "url('/assets/restaurant.jpg')" }}
    >
      <div className="text-center bg-black bg-opacity-50 p-6 rounded-xl">
        <img src="/assets/kitchen.svg" alt="icon" className="mx-auto mb-4" />
        <h1 className="text-5xl font-bold mb-6">Bistro Restaurants</h1>
        <div className="flex gap-4 justify-center">
          <button className="bg-white text-black px-6 py-2 rounded-full transition duration-300 hover:bg-rose-700 hover:text-white">
            Order Online
          </button>
          <button className="bg-white text-black px-6 py-2 rounded-full flex items-center gap-2 transition duration-300 hover:bg-rose-700 hover:text-white">
            
            View on Map
            <MapPin size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
