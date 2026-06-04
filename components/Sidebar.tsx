"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const items = [
  "Dashboard",
  "Courses",
  "Activity",
];

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <aside className="hidden md:block w-64 bg-zinc-950 border-r border-zinc-800 p-6">
      <h2 className="text-xl font-bold mb-8">
        🚀 LearnHub
      </h2>

      <nav>
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item}>
              <button
                onClick={() => setActive(item)}
                className="relative w-full text-left px-4 py-3"
              >
                {active === item && (
                  <motion.div
                    layoutId="sidebar-highlight"
                    className="absolute inset-0 rounded-xl bg-zinc-800"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 25,
                    }}
                  />
                )}

                <span className="relative z-10">
                  {item}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}