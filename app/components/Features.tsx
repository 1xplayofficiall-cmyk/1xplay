"use client";

import clsx from "clsx";
import { FaBolt, FaLock, FaMobileAlt, FaCreditCard, FaGamepad, FaHeadset } from "react-icons/fa";

const features = [
  { Icon: FaBolt, title: "Lightning Fast Platform", desc: "Optimized for speed so every bet lands at the right moment. Zero lag during live matches." },
  { Icon: FaLock, title: "Secure & Trusted", desc: "Advanced encryption protects every account, transaction and personal detail. Play with confidence." },
  { Icon: FaMobileAlt, title: "Mobile First Design", desc: "Smooth gaming from any device. The 1xPlay app brings the full experience to your pocket." },
  { Icon: FaCreditCard, title: "Instant Withdrawals", desc: "Cash out your winnings fast. Multiple payment options including UPI, cards and wallets." },
  { Icon: FaGamepad, title: "200+ Games", desc: "From Teen Patti and Andar Bahar to live roulette, blackjack, and Aviator crash game." },
  { Icon: FaHeadset, title: "24/7 Support", desc: "Our support team is always available for quick help with any issue, any time of day." },
];

export default function Features() {
  return (
    <section className={clsx("py-10", "px-[5%]", "bg-bg3", "relative", "overflow-hidden")}>
      <div
        className={clsx(
          "absolute",
          "top-[-20%]",
          "left-[-10%]",
          "w-[500px]",
          "h-[500px]",
          "bg-[radial-gradient(circle,rgba(0,120,229,0.12)_0%,transparent_70%)]",
          "pointer-events-none"
        )}
      />
      <div
        className={clsx(
          "absolute",
          "bottom-[-15%]",
          "right-[-5%]",
          "w-[400px]",
          "h-[400px]",
          "bg-[radial-gradient(circle,rgba(1,163,246,0.08)_0%,transparent_70%)]",
          "pointer-events-none"
        )}
      />

      <div className={clsx("relative", "z-[1]")}>
        <div className={clsx("flex", "justify-between", "items-end", "mb-8", "lg:mb-8", "gap-6", "flex-wrap", "reveal")}>
          <div>
            <div className="section-tag">Why 1xPlay</div>
            <h2 className="section-title">
              Everything You<br /><span className="text-gold">Need to Win</span>
            </h2>
          </div>
          <p className="section-desc">
            Strong customer support is an important part of the 1xPlay experience. Our support team
            works continuously to help users with gaming assistance, cricket ID services, technical
            support, and account guidance.
          </p>
        </div>

        <div className={clsx("grid", "grid-cols-2", "lg:grid-cols-3", "gap-3", "sm:gap-4", "lg:gap-5")}>
          {features.map((f) => (
            <div
              key={f.title}
              className={clsx("ui-card", "group", "reveal", "p-5", "sm:p-6", "lg:p-8")}
            >
              <div
                className={clsx("ui-icon-tile", "w-11", "h-11", "sm:w-[52px]", "sm:h-[52px]", "mb-4", "sm:mb-5")}
              >
                <f.Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
              </div>
              <div
                className={clsx(
                  "font-[var(--font-syne)]",
                  "font-bold",
                  "text-[14px]",
                  "sm:text-[16px]",
                  "lg:text-[17px]",
                  "text-white",
                  "mb-2",
                  "sm:mb-2.5",
                  "leading-snug"
                )}
              >
                {f.title}
              </div>
              <p className={clsx("text-[12px]", "sm:text-[13px]", "lg:text-[14px]", "text-muted", "leading-[1.65]")}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
