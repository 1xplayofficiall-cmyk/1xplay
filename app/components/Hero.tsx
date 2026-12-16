"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GiCricketBat } from "react-icons/gi";
import { FaBolt, FaMoneyBillWave, FaShieldAlt } from "react-icons/fa";

const features = [
  { Icon: GiCricketBat, label: "Live Cricket Betting" },
  { Icon: FaBolt, label: "Cricket ID in 2 min" },
  { Icon: FaMoneyBillWave, label: "5–15 min Payouts" },
  { Icon: FaShieldAlt, label: "100% Secure" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-bg px-[5%] pt-[calc(var(--navbar-offset)+1.35rem)]">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-6">
        {/* Left: copy */}
        <div className="pb-8 lg:col-span-6 lg:pb-16">
    

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.06 }}
            className="font-[var(--font-bebas)] font-bold leading-[1.05] text-white"
            style={{ fontSize: "clamp(32px, 4.4vw, 58px)" }}
          >
            Live Cricket Betting on <span className="text-[#01A3F6]">1xPlay</span>
            <br />Your Trusted Cricket Betting ID Platform
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.14 }}
            className="mt-4 max-w-[520px] text-[15px] leading-[1.75] font-light text-[#C6CCD8]"
          >
            Your trusted Cricket Betting ID platform. Elevate every match-day with top-tier live
            cricket betting, a verified Cricket ID in minutes, quick payouts and 24/7 support.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.2 }}
            className="mt-7 flex flex-wrap gap-3.5"
          >
            <a
              href="https://www.1xplay.games/"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#0078E5] px-7 py-3.5 text-[14px] font-bold text-white transition-colors hover:bg-[#0088FF]"
            >
              <span>Start Playing</span>
              <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a
              href="https://www.1xplay.games/games/live-casino"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-7 py-3.5 text-[14px] font-bold text-white/90 transition-colors hover:border-[#01A3F6]/60 hover:text-white"
            >
              Explore Games
            </a>
          </motion.div>

          {/* feature chips */}
         
        </div>

        {/* Right: player cutout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="relative lg:col-span-6"
        >
          <Image
            src="/hero-players.webp"
            alt="1xPlay — cricket, football and live casino"
            width={1536}
            height={1024}
            priority
            sizes="(max-width:1024px) 90vw, 640px"
            className="mx-auto h-auto w-full max-w-[560px] object-contain lg:max-w-none"
          />
        </motion.div>
      </div>
    </section>
  );
}
