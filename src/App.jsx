import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import BelowHero from "./components/BelowHero";
import CarbonEmissions from "./components/CarbonEmission";

  
const Header = () => (
  <header className="flex justify-between items-center px-10 py-4 border-b border-white/10 fixed w-full bg-gradient-to-b from-black/50 to-transparent backdrop-blur z-50">
    <div className="flex items-center gap-3">
      <div className="bg-white text-black font-bold rounded-full w-10 h-10 flex items-center justify-center">
       <img class="cmp-globalnavigation__logo-image cmp-globalnavigation__logo-image--white" src="logo.svg" loading="lazy" alt="" role="presentation" title="BMW Logo"/>
      </div>
      <nav className="hidden md:flex gap-6">
        <Link to="/" className="text-white/90 font-semibold hover:text-white">
          All Models
        </Link>
        <Link to="/electric" className="text-white/90 font-semibold hover:text-white">
          Electric
        </Link>
        <Link to="/shop" className="text-white/90 font-semibold hover:text-white">
          Visit Online Shop
        </Link>
        <Link to="/more" className="text-white/90 font-semibold hover:text-white">
          More BMW
        </Link>
      </nav>
    </div>
    <div className="flex gap-3 text-white/90">
      <span>👤</span>
      <span>🛒</span>
      <span>♡</span>
      <span>📍</span>
    </div>
  </header>
);

const Hero = () => (
  <section
    className="relative h-screen w-full flex flex-col justify-center items-start text-white overflow-hidden"
    style={{
      backgroundImage:
        "url('https://bmw.scene7.com/is/image/BMW/Website_Banner_2_v3_desktop:3to2?fmt=webp&wid=1920&hei=1080')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    {/* subtle shadow overlay to help text pop */}
    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30"></div>

    {/* Content Container */}
    <div className="relative z-10 flex flex-col justify-center h-full w-full px-8 md:px-20">
      <div className="max-w-4xl mt-24 md:mt-0">
        {/* Discover Button */}
        <Link
          to="/discover"
          className="bg-[#0066CC] hover:bg-[#0055B3] text-white font-semibold px-6 py-3 rounded-md inline-block mb-8 transition-all duration-300 shadow-md"
        >
          Discover now
        </Link>
      </div>
    </div>


    {/* Floating call button */}
    <a
      href="tel:+911234567890"
      className="fixed bottom-10 right-10 bg-white text-pink-600 w-14 h-14 flex items-center justify-center rounded-full shadow-2xl text-2xl hover:scale-110 transition-transform z-50"
    >
      📞
    </a>
  </section>
);




const Electric = () => (
  <div className="min-h-screen bg-gray-100 text-gray-900 flex flex-col items-center justify-center p-10 text-center">
    <h2 className="text-4xl font-bold mb-4">BMW Electric Range ⚡</h2>
    <p className="max-w-2xl text-lg">
      Discover the all-electric BMW models combining performance, sustainability, and cutting-edge design for the future of driving.
    </p>
    <img src="/electric-bmw.png" alt="BMW Electric" className="mt-8 w-[60%]" />
  </div>
);



const Shop = () => (
  <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-10 text-center">
    <h2 className="text-4xl font-bold mb-4">BMW Online Shop 🛍️</h2>
    <p className="max-w-2xl text-lg">
      Buy accessories, lifestyle products, and official BMW merchandise directly from the comfort of your home.
    </p>
  </div>
);

const More = () => (
  <div className="min-h-screen bg-gray-800 text-white flex flex-col items-center justify-center p-10 text-center">
    <h2 className="text-4xl font-bold mb-4">More BMW Experience 🚗</h2>
    <p className="max-w-2xl text-lg">
      Explore our brand heritage, motorsport history, innovation stories, and global events.
    </p>
  </div>
);

const App = () => (
  <Router>
    <Header />
    <Routes>
  <Route
  path="/"
  element={
    <>
      <Hero />
      <BelowHero />
      <CarbonEmissions />  {/* 👈 add here */}
    </>
  }
/>
      <Route path="/electric" element={<Electric />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/more" element={<More />} />
    </Routes>
  </Router>
);

export default App;
