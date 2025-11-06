import React from "react";
import { motion } from "framer-motion";

const BelowHero = () => {
  return (
    <section className="relative w-full bg-gradient-to-b from-[#f5f5f5] to-white py-24 flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Big Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-[#0a0a0a] font-extrabold uppercase leading-[1] tracking-tight text-5xl md:text-6xl lg:text-7xl mb-16"
      >
      </motion.h2>

      {/* 3 Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl px-6">
        {/* Card 1 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white shadow-lg rounded-xl p-8 text-left border border-gray-200"
        >
          <h3 className="text-gray-700 text-sm font-semibold uppercase mb-2">
            Managed portfolio carbon footprint
          </h3>
          <p className="text-4xl font-bold text-gray-900 mb-1">45,048</p>
          <p className="text-sm text-gray-500 mb-4">tCO₂e (+16%)</p>
          <div className="h-2 w-full bg-gray-200 rounded-full">
            <div className="h-2 bg-[#9f5b5b] rounded-full w-[75%]"></div>
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white shadow-lg rounded-xl p-8 text-left border border-gray-200"
        >
          <h3 className="text-gray-700 text-sm font-semibold uppercase mb-2">
            Managed portfolio energy intensity
          </h3>
          <p className="text-4xl font-bold text-gray-900 mb-1">123</p>
          <p className="text-sm text-gray-500 mb-4">kWh/m² (-22%)</p>
          <div className="h-2 w-full bg-gray-200 rounded-full">
            <div className="h-2 bg-[#9f5b5b] rounded-full w-[65%]"></div>
          </div>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white shadow-lg rounded-xl p-8 text-left border border-gray-200"
        >
          <h3 className="text-gray-700 text-sm font-semibold uppercase mb-2">
            Managed portfolio energy consumption
          </h3>
          <p className="text-4xl font-bold text-gray-900 mb-1">47,790,662</p>
          <p className="text-sm text-gray-500 mb-4">kWh (-27%)</p>
          <div className="h-2 w-full bg-gray-200 rounded-full">
            <div className="h-2 bg-[#9f5b5b] rounded-full w-[80%]"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BelowHero;
