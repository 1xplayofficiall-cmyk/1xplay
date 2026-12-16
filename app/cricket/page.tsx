"use client";

import clsx from "clsx";
import Image from "next/image";
import type { IconType } from "react-icons";
import Link from "next/link";
import CricketFaq from "../components/CricketFaq";
import { useState } from "react";
import { motion, useScroll } from "framer-motion";
import {
  FaTrophy,
  FaBolt,
  FaTv,
  FaMobileAlt,
  FaShieldAlt,
  FaRegFileAlt,
  FaGlobe,
  FaCheck,
  FaExclamationTriangle,
  FaArrowRight,
  FaIdCard,
} from "react-icons/fa";
import ScrollReveal from "../components/ScrollReveal";
import { SportImageCard } from "../components/SportImageCard";

const liveScores = [
  { match: "IND vs AUS", score: "IND 342/5 (50) & 120/2 *", status: "Live - Day 4" },
  { match: "ENG vs NZ", score: "ENG 188/3 (20) | NZ 185/8 (20)", status: "Completed" },
  { match: "IPL: MI vs CSK", score: "CSK 201/4 (20) | MI 198/6 (20)", status: "Completed" },
  { match: "PAK vs SA", score: "SA 212/6 (38.2) | PAK", status: "Live" },
];

const whyChoose = [
  { title: "Live Cricket Betting", desc: "Bet with real-time odds on all live wickets, boundaries, and sessions.", icon: FaTv },
  { title: "Easy Cricket ID Access", desc: "Get instant access to your online betting cricket account securely.", icon: FaIdCard },
  { title: "Mobile-Friendly Platform", desc: "Optimized website and fast app experience for betting on the go.", icon: FaMobileAlt },
  { title: "Fast Secure Transactions", desc: "Enjoy rapid deposits and withdrawals protected by SSL encryption.", icon: FaShieldAlt },
  { title: "User-Friendly Dashboard", desc: "Explore markets, place bets and track scores on a clean, modern interface.", icon: FaRegFileAlt },
  { title: "Multiple Betting Markets", desc: "Access comprehensive match winner, toss, bowler and session markets.", icon: FaTrophy },
];

const markets = [
  { id: "market-1", title: "Match Winner", desc: "Predict which team will win the match.", selectionA: "IND: 1.85", selectionB: "AUS: 2.10", category: "main" },
  { id: "market-2", title: "Toss Winner", desc: "Bet on the team expected to win the toss.", selectionA: "MI: 1.90", selectionB: "CSK: 1.90", category: "main" },
  { id: "market-3", title: "Top Batsman", desc: "Predict the player who will score the most runs.", selectionA: "Batsman A: 3.20", selectionB: "Batsman B: 4.50", category: "specials" },
  { id: "market-4", title: "Top Bowler", desc: "Choose the bowler expected to take the most wickets.", selectionA: "Bowler A: 2.80", selectionB: "Bowler B: 3.40", category: "specials" },
  { id: "market-5", title: "Total Runs (Innings)", desc: "Bet on the total runs scored during an innings or match.", selectionA: "Over 310.5: 1.83", selectionB: "Under 310.5: 1.92", category: "main" },
  { id: "market-6", title: "Most Fours", desc: "Predict which team or player will hit the most boundaries.", selectionA: "Team A: 1.72", selectionB: "Team B: 2.15", category: "main" },
  { id: "market-7", title: "Most Sixes", desc: "Bet on the team or player expected to score the most sixes.", selectionA: "Team A: 1.65", selectionB: "Team B: 2.25", category: "main" },
  { id: "market-8", title: "Session Betting", desc: "Enjoy betting opportunities during specific phases of the match.", selectionA: "Session A: 2.05", selectionB: "Session B: 1.80", category: "specials" },
  { id: "market-9", title: "Live Betting Markets", desc: "Place bets during live matches with continuously updated odds.", selectionA: "Live A: 1.95", selectionB: "Live B: 1.85", category: "main" },
];

const tournaments = [
  { name: "Indian Premier League (IPL)", tag: "Domestic T20" },
  { name: "ICC Cricket World Cup", tag: "International ODI" },
  { name: "ICC T20 World Cup", tag: "International T20" },
  { name: "ICC Champions Trophy", tag: "International ODI" },
  { name: "Asia Cup Tournament", tag: "Continental T20/ODI" },
  { name: "International Test Series", tag: "Test Cricket" },
  { name: "ODI / T20 Series", tag: "Bilateral Series" },
  { name: "Domestic Cricket Leagues", tag: "State & Regional" },
];

const onboarding = [
  { step: "01", title: "Register Your Account", desc: "Create your player account through our easy registration process." },
  { step: "02", title: "Access Cricket Markets", desc: "Browse upcoming and live cricket matches on the exchange dashboard." },
  { step: "03", title: "Select Your Option", desc: "Choose from a variety of live betting markets available on the platform." },
  { step: "04", title: "Enjoy the Match", desc: "Follow the live match action and enjoy a smooth, secure experience." },
];

export default function CricketPage() {
  const [activeMarketTab, setActiveMarketTab] = useState("all");
  const [selectedOdd, setSelectedOdd] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative min-h-screen overflow-hidden bg-bg text-white">
      <ScrollReveal />

      {/* Scroll progress */}
      <div className="fixed top-[var(--navbar-offset)] left-0 right-0 h-[2px] z-[998] bg-white/[0.04]">
        <motion.div className="h-full w-full origin-left bg-[#01A3F6]" style={{ scaleX: scrollYProgress }} />
      </div>

      {/* ── Hero: copy left, player cut-out right ── */}
      <section className="relative overflow-hidden border-b border-border bg-bg2 px-[5%] pt-[var(--navbar-offset)]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-end gap-4 lg:grid-cols-2">
          <div className="sport-hero-copy pt-8 text-center lg:self-center lg:py-10 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mb-5 flex w-max items-center gap-2 rounded-md border border-[#01A3F6]/30 bg-[#01A3F6]/10 px-3 py-1 lg:mx-0"
            >
              <span className="h-2 w-2 rounded-full bg-[#01A3F6] animate-pulse" />
              <span className="sport-hero-eyebrow font-semibold uppercase tracking-[2px] text-[#01A3F6] font-[var(--font-syne)]">
                No. 1 Cricket Exchange
              </span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              Experience the Excitement of <span className="text-[#01A3F6]">Online Cricket Betting</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              Cricket is more than just a sport—it is an emotion. From thrilling T20 matches to legendary Test matches, 1xPlay delivers live match updates, real-time odds, and secure ID services on a premium, next-generation exchange.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-center gap-3 lg:justify-start"
            >
              <a href="https://www.1xplay.games/" className="btn btn-gold btn-large gap-2">
                <span>Place Bets Now</span> <FaArrowRight size={12} />
              </a>
              <a href="https://wa.link/1xplayindia" className="btn btn-ghost btn-large">
                <span>Get Cricket ID</span>
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[3/2] w-full"
          >
            <Image
              src="/cricket-player.webp"
              alt="Cricket batsman playing a shot at 1xPlay"
              fill
              priority
              sizes="(max-width:1024px) 100vw, 50vw"
              className="object-contain object-bottom"
            />
          </motion.div>
        </div>
      </section>

      {/* ── Sections: full-width bands, alternating tone ── */}
      <div className="[&>section:nth-child(even)]:bg-bg2">
        {/* 01 — Intro + Exchange Highlights */}
        <Band num="01" eyebrow="Premier Sports Portal" title="Online Cricket Betting Built for the Ultimate Fan">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <p>
                Cricket is more than just a sport. It is an emotion followed by millions of fans across the world. From thrilling T20 matches and intense ODI battles to legendary Test matches, cricket delivers excitement like no other game.
              </p>
              <p>
                At 1xPlay, cricket fans can enjoy a premium online cricket betting experience with live match updates, real-time odds, exciting betting markets, and a smooth mobile-friendly platform. Whether you are following international tournaments, domestic leagues, or major cricket events, 1xPlay brings all the action together in one place.
              </p>
            </div>
            <div className={clsx(card, "flex flex-col gap-3 lg:col-span-4")}>
              <span className="text-[12px] uppercase tracking-wider text-muted">Exchange Highlights</span>
              {[
                { icon: FaBolt, k: "Fast Odds", v: "Sub-Second Updates" },
                { icon: FaShieldAlt, k: "Verification", v: "100% Secure IDs" },
                { icon: FaGlobe, k: "Coverage", v: "All Global Tournaments" },
              ].map((h, idx) => {
                const Icon = h.icon;
                return (
                  <div key={h.k} className={clsx("flex items-center gap-4 py-2", idx < 2 && "border-b border-border")}>
                    <IconBox icon={Icon} />
                    <div className="flex flex-col">
                      <span className="text-[11px] uppercase text-muted">{h.k}</span>
                      <span className="text-[14px] font-bold text-white font-[var(--font-syne)]">{h.v}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Band>

        {/* 02 — Why choose */}
        <Band
          num="02"
          eyebrow="Why Choose Us"
          title="What Makes 1xPlay Difference?"
          intro="At 1xPlay, we focus on providing a seamless user experience combined with exciting betting opportunities that modern cricket fans demand."
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((c) => (
              <div key={c.title} className={clsx(card, cardHover, "group")}>
                <IconBox icon={c.icon} className="mb-4" />
                <h3 className="mb-2 text-[17px] font-bold text-white transition-colors group-hover:text-[#01A3F6] font-[var(--font-syne)]">{c.title}</h3>
                <p className="text-[13.5px] font-light leading-[1.7] text-muted">{c.desc}</p>
              </div>
            ))}
          </div>
          <div className={clsx(card, "mt-4 py-4 text-center")}>
            <p className="text-[14px] font-light text-muted">
              ✔ Coverage of major cricket tournaments &nbsp;&bull;&nbsp; ✔ Quick account registration &nbsp;&bull;&nbsp; ✔ Dedicated customer support 24/7
            </p>
          </div>
        </Band>

        {/* 03 — Live betting */}
        <Band num="03" eyebrow="In-Play Action" title="Live Cricket Betting At 1xPlay">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <p>
                Live cricket betting is one of the most popular features among cricket fans. Instead of placing bets before the match begins, users can participate while the action unfolds on the field.
              </p>
              <p>
                As wickets fall, partnerships build, and match momentum changes, betting odds update in real time, creating a more engaging experience.
              </p>
              <CheckGrid items={["Real-time match action", "Dynamic betting markets", "Instant odds updates", "More betting opportunities"]} />
            </div>
            <SportImageCard
              src="/live_cricket.png"
              alt="Live Wicket Smash Graphic"
              sizes="(max-width:1024px) 100vw, 50vw"
              overlay={
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-md bg-red-600 px-3 py-1 text-[10px] font-bold uppercase tracking-[1px] text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" /> Active Live Bets
                </div>
              }
            />
          </div>
        </Band>

        {/* 04 — Online Cricket ID */}
        <Band id="get-id" num="04" eyebrow="Access Exchange" title="Online Cricket ID At 1xPlay">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <div className="space-y-4 lg:order-2">
              <p>
                Many users search for a reliable online cricket ID provider before they start betting on cricket matches. At 1xPlay, users can access a smooth and secure platform designed for cricket enthusiasts looking for easy account access and a premium betting experience.
              </p>
              <p>
                Whether you are interested in live cricket betting or pre-match betting, 1xPlay helps you get started quickly.
              </p>
              <CheckGrid items={["Quick registration", "Secure account details", "Easy platform layout", "Smooth mobile ID"]} />
            </div>
            <SportImageCard
              src="/3nd_cricket.png"
              alt="Futuristic Mobile Betting"
              reverse
              sizes="(max-width:1024px) 100vw, 50vw"
              overlay={
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-md bg-[#0078E5] px-3 py-1 text-[10px] font-bold uppercase tracking-[1px] text-white">
                  <FaMobileAlt size={11} /> 100% Mobile Optimized
                </div>
              }
            />
          </div>
        </Band>

        {/* 05 — Interactive sportsbook */}
        <Band
          id="sportsbook"
          num="05"
          eyebrow="Mock Sportsbook"
          title="Live Cricket Betting Markets"
          intro="Cricket offers numerous betting opportunities throughout a match. Explore our variety of live betting markets."
        >
          <div className="mx-auto mb-6 flex w-max gap-1 rounded-lg border border-border bg-card p-1 text-xs font-semibold text-muted">
            {["all", "main", "specials"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveMarketTab(tab)}
                className={clsx(
                  "cursor-pointer rounded-md px-4 py-2 uppercase tracking-wider transition-colors",
                  activeMarketTab === tab ? "bg-[#01A3F6] font-bold text-white" : "hover:text-white"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {markets
              .filter((item) => activeMarketTab === "all" || item.category === activeMarketTab)
              .map((market) => (
                <div key={market.id} className={clsx(card, cardHover, "flex flex-col justify-between")}>
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <h3 className="text-[15.5px] font-bold uppercase tracking-wider text-white font-[var(--font-syne)]">{market.title}</h3>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#01A3F6] animate-pulse" />
                    </div>
                    <p className="mb-5 text-[12.5px] font-light leading-[1.6] text-muted">{market.desc}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {(["a", "b"] as const).map((side) => {
                      const id = `${market.id}-${side}`;
                      return (
                        <button
                          key={side}
                          onClick={() => setSelectedOdd(id)}
                          className={clsx(
                            "cursor-pointer rounded-lg border px-3 py-2 text-[12.5px] font-bold uppercase tracking-wider transition-colors font-[var(--font-syne)]",
                            selectedOdd === id
                              ? "border-[#01A3F6] bg-[#01A3F6] text-white"
                              : "border-border bg-bg text-muted hover:border-[#01A3F6]/40 hover:text-[#01A3F6]"
                          )}
                        >
                          {side === "a" ? market.selectionA : market.selectionB}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
          </div>

          <p className="mx-auto mt-6 max-w-[600px] text-center text-[13px] font-light text-muted">
            Odds represent a simulated preview. Users can enjoy cricket betting from multiple angles while following the game closely.
          </p>
        </Band>

        {/* 06 — Tournaments */}
        <Band
          num="06"
          eyebrow="Elite Competitions"
          title="Follow the Biggest Cricket Tournaments"
          intro="Cricket fans love major tournaments because they bring together the world's best teams. 1xPlay provides active sports betting markets on all major events."
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tournaments.map((t) => (
              <div key={t.name} className={clsx(card, cardHover, "group flex items-center justify-between p-5")}>
                <div className="flex flex-col gap-1.5">
                  <span className="w-max rounded-md border border-[#01A3F6]/20 bg-[#01A3F6]/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[1.5px] text-[#01A3F6]">
                    {t.tag}
                  </span>
                  <h4 className="text-[14.5px] font-bold text-white transition-colors group-hover:text-[#01A3F6] font-[var(--font-syne)]">{t.name}</h4>
                </div>
                <FaTrophy className="ml-4 shrink-0 text-muted transition-colors group-hover:text-[#01A3F6]" size={16} />
              </div>
            ))}
          </div>
        </Band>

        {/* 07 — IPL special */}
        <Band
          num="07"
          eyebrow="Season Special"
          title="IPL Betting at 1xPlay Exchange"
          intro="The Indian Premier League is one of the most followed cricket tournaments in the world. Every season, millions of fans search for IPL betting opportunities and online cricket IDs."
        >
          <div className={clsx(card, "border-[#01A3F6]/30 p-6 md:p-8")}>
            <h4 className="mb-4 text-center text-[14px] font-bold uppercase tracking-wider text-white font-[var(--font-syne)]">At 1xPlay, IPL Fans Can Enjoy:</h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {["Live IPL betting", "Match winner markets", "Toss betting", "Player performance", "Live odds updates", "Mobile betting app"].map((feature) => (
                <div key={feature} className="flex items-center gap-3 rounded-lg border border-border bg-bg px-4 py-3">
                  <FaCheck className="shrink-0 text-[#01A3F6]" size={12} />
                  <span className="text-[13.5px] font-medium text-white font-[var(--font-syne)]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </Band>

        {/* 08 — Get started */}
        <Band
          num="08"
          eyebrow="Quick Onboarding"
          title="Easy to Get Started"
          intro="Starting your online cricket betting journey at 1xPlay is simple. Follow these 4 easy steps to unlock non-stop action."
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {onboarding.map((item) => (
              <div key={item.step} className={clsx(card, cardHover, "text-center")}>
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#01A3F6] text-[20px] text-white font-[var(--font-bebas)]">
                  {item.step}
                </div>
                <h4 className="mb-2 text-[15px] font-bold text-white font-[var(--font-syne)]">{item.title}</h4>
                <p className="text-[12.5px] font-light leading-[1.6] text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </Band>

        {/* 09 — Responsible */}
        <section className="px-[5%] py-10">
          <div className={clsx(card, "mx-auto flex max-w-[1000px] flex-col items-start gap-5 border-[#01A3F6]/25 p-6 md:flex-row md:p-8")}>
            <IconBox icon={FaExclamationTriangle} />
            <div className="flex flex-col gap-3">
              <h3 className="text-[17px] font-bold uppercase tracking-wider text-white font-[var(--font-syne)]">Responsible Cricket Betting</h3>
              <p className="text-[14.5px] font-light leading-[1.7] text-muted">
                At 1xPlay, we encourage responsible betting practices. Cricket betting should always be treated as entertainment. Play within your financial limits.
              </p>
              <div className="mt-1 grid grid-cols-1 gap-2 text-[13px] font-light text-muted sm:grid-cols-2">
                {["Set personal betting limits", "Manage spending responsibly", "Avoid emotional betting", "Take breaks when necessary"].map((tip) => (
                  <div key={tip} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#01A3F6]" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <CricketFaq />

      {/* ── Final CTA: solid accent band ── */}
      <section className="bg-[#0078E5] px-[5%] py-12">
        <div className="mx-auto max-w-[800px] text-center">
          <span className="mb-3 block text-[12px] font-semibold uppercase tracking-[2px] text-white/80">Ready to Play?</span>
          <h2 className="section-title">
            Join the Cricket Action <br />At 1xPlay Exchange
          </h2>
          <p className="mx-auto mb-7 max-w-[620px] text-[16px] font-light leading-[1.8] text-white/85 md:text-[18px]">
            Cricket continues to unite fans through unforgettable moments. We bring you closer to the action with live betting, online cricket IDs, and quick withdrawals.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="https://www.1xplay.games/" className="btn btn-large bg-white text-[#0078E5] hover:bg-white/90">
              Register &amp; Join Now
            </a>
            <Link href="/games" className="btn btn-large border border-white/60 text-white hover:bg-white/10">
              Explore Games Hub
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ─────────── Reusable blocks ─────────── */

const card = "rounded-xl border border-border bg-card p-6";
const cardHover = "transition-colors hover:border-[#01A3F6]/40";

function IconBox({ icon: Icon, className }: { icon: IconType; className?: string }) {
  return (
    <div className={clsx("flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#01A3F6]/10 text-[#01A3F6]", className)}>
      <Icon size={18} />
    </div>
  );
}

function CheckGrid({ items }: { items: string[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 pt-1">
      {items.map((item) => (
        <div key={item} className="flex items-center gap-2.5 text-[13px] text-white/85">
          <FaCheck className="shrink-0 text-[#01A3F6]" size={13} />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

/** Full-width section band: centred numbered header, then content in the page container. */
function Band({
  id,
  num,
  eyebrow,
  title,
  intro,
  children,
}: {
  id?: string;
  num: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-b border-border px-[5%] py-12">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-[#01A3F6] font-[var(--font-syne)]">
            <span className="rounded-md bg-[#01A3F6] px-2 py-0.5 tracking-normal text-white">{num}</span>
            {eyebrow}
          </div>
          <h2 className="section-title !mb-0">{title}</h2>
          {intro && <p className="mx-auto mt-3 max-w-[720px] text-[15px] font-light leading-[1.8] text-muted">{intro}</p>}
        </div>
        <div className="text-[15px] font-light leading-[1.85] text-muted">{children}</div>
      </div>
    </section>
  );
}
