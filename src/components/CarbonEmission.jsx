import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend, ReferenceLine } from "recharts";
import { motion } from "framer-motion";

const data = [
  { name: "A", refurb: 549, newbuild: 278 },
  { name: "B", refurb: 875, newbuild: 617 },
  { name: "C", refurb: 506, newbuild: 185 },
  { name: "D", refurb: 881, newbuild: 538 },
  { name: "E", refurb: 269, newbuild: 122 },
  { name: "F", refurb: 607, newbuild: 528 },
];

const CarbonEmissions = () => {
  return (
    <section className="w-full bg-[#f9f6f5] py-20 flex flex-col items-center text-[#3c2f2f]">
      <div className="w-full max-w-6xl px-6 md:px-10">
        {/* Top Section - Filter and Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8">
          {/* Filters */}
          <div>
            <div className="mb-4">
              <p className="text-sm uppercase tracking-wider font-semibold mb-2">Filter by</p>
              <div className="flex flex-wrap gap-3">
                <button className="px-5 py-2 rounded-full bg-[#6e3e3e] text-white font-medium">All</button>
                <button className="px-5 py-2 rounded-full border border-[#6e3e3e] text-[#6e3e3e] hover:bg-[#6e3e3e] hover:text-white transition-all">
                  Refurbishment
                </button>
                <button className="px-5 py-2 rounded-full border border-[#6e3e3e] text-[#6e3e3e] hover:bg-[#6e3e3e] hover:text-white transition-all">
                  New build
                </button>
              </div>
            </div>

            <div>
              <p className="text-sm uppercase tracking-wider font-semibold mb-2">Status</p>
              <div className="flex gap-3">
                <button className="px-5 py-2 rounded-full bg-[#6e3e3e] text-white font-medium">Complete</button>
                <button className="px-5 py-2 rounded-full border border-[#6e3e3e] text-[#6e3e3e] hover:bg-[#6e3e3e] hover:text-white transition-all">
                  Estimate
                </button>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-right">
            <h2 className="text-5xl font-extrabold uppercase leading-tight">
              Embodied <br /> <span className="text-[#6e3e3e]">Carbon Emissions</span>
            </h2>
            <p className="text-sm mt-2 text-gray-600">
              Intensity measured by kgCO₂e/m²
            </p>
            <button className="mt-3 flex items-center gap-2 text-[#6e3e3e] text-sm hover:underline">
              Download the data ⬇
            </button>
          </div>
        </div>

        {/* Graph Section */}
        <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={data} margin={{ top: 20, right: 40, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0dede" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 1200]} />
              <Tooltip />
              <Legend />
              {/* Reference lines for targets */}
              <ReferenceLine y={500} stroke="#c5a6a6" strokeDasharray="5 5" label="2030 Target 500" />
              <ReferenceLine y={600} stroke="#6e3e3e" strokeWidth={1.5} label="2025 Target 600" />
              {/* Bars */}
              <Bar dataKey="refurb" fill="#6e3e3e" barSize={50} radius={[6, 6, 0, 0]} />
              <Bar dataKey="newbuild" fill="#b88b8b" barSize={50} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default CarbonEmissions;
