import React from 'react';

const AwardAndSignup = () => {
  return (
    <div className="text-center font-sans">
      {/* Award Section */}
      <section className="py-10 bg-white">
        <h2 className="text-2xl text-rose-700 font-semibold mb-4">Award</h2>
        <img
          src="/assets/award.png" // Ensure this image is in /public/assets/
          alt="TripAdvisor Award"
          className="mx-auto w-60 h-auto"
        />
      </section>

      {/* Newsletter Signup Section */}
      <section className="py-10 bg-gray-100">
        <h2 className="text-2xl text-rose-700 font-semibold mb-2">Special Newsletter signup</h2>
        <p className="text-gray-700 mb-4">Get offers and updates</p>
        <form className="flex justify-center items-center gap-2 max-w-md mx-auto">
          <input
            type="email"
            placeholder="email"
            className="rounded-full px-4 py-2 w-64 border border-gray-300 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-rose-700 hover:bg-rose-700 text-white px-5 py-2 rounded-full"
          >
            Signup
          </button>
        </form>

        {/* Like Us Section */}
        <div className="mt-10">
          <h3 className="text-xl text-rose-700 font-semibold">Like us?</h3>
          <p className="text-gray-600 mb-2">Tell us more</p>
          <div className="flex justify-center gap-2 text-2xl text-gray-400">
            {Array(5)
              .fill('☆')
              .map((star, i) => (
                <span key={i}>{star}</span>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AwardAndSignup;
