import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Footer from "./components/Footer";
import Welcome from "./components/Welcome";
import Reservation from "./components/Reservation";
import ReviewAndMap from "./components/ReviewAndMap";
import AwardAndSignup from "./components/AwardAndSignup";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Welcome/>
      <Menu />
      <Reservation />
      <ReviewAndMap />
      <AwardAndSignup />
      <Footer />
    </>
  );
}

export default App;
