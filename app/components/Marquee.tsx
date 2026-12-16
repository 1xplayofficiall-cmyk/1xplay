"use client";

import { motion } from "framer-motion";
import { FaDice, FaMoneyBillWave, FaTrophy, FaMobileAlt, FaLock, FaGift, FaBolt } from "react-icons/fa";
import { GiCricketBat } from "react-icons/gi";

import React, { useState, useEffect } from "react";

const items = [
  { Icon: GiCricketBat, label: "IPL Betting" },
  { Icon: FaDice, label: "200+ Casino Games" },
  { Icon: FaMoneyBillWave, label: "Instant Withdrawals" },
  { Icon: FaTrophy, label: "Daily Tournaments" },
  { Icon: FaMobileAlt, label: "Mobile App Available" },
  { Icon: FaLock, label: "100% Secure Platform" },
  { Icon: FaGift, label: "Welcome Bonus ₹25,000" },
  { Icon: FaBolt, label: "Fast Deposits" },
];

export default function Marquee() {
  const [duration, setDuration] = useState(20);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setDuration(8); // Snappy speed on mobile
      } else {
        setDuration(10); // Default speed on desktop
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="border-t border-b border-border bg-bg2 overflow-hidden py-3.5 relative z-[2]">
      <motion.div
        key={duration}
        animate={{ x: "-50%" }}
        transition={{
          duration: duration,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex gap-0 whitespace-nowrap w-max"
      >
        {[...items, ...items].map((item, i) => (
          <motion.div
            key={i}
            className="inline-flex items-center gap-2.5 px-10 text-[13px] font-medium text-muted uppercase tracking-[1px] border-r border-border shrink-0"
          >
            <item.Icon className="h-4 w-4 text-[#01A3F6]" aria-hidden />
            {item.label}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
