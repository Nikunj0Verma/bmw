import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
    return (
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

        {/* Main Heading */}
      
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
    )
};

export default Hero