import clsx from "clsx";
import Link from "next/link";

/* stakeindia-style "Overview" section: 2-column intro + numbered topic cards.
   Uses existing 1xPlay design tokens/colors and existing copy. */

const intro = [
  "1xPlay was created to redefine the online gaming experience for users who want more than ordinary gaming platforms. Today's players expect fast performance, easy navigation, secure systems and exciting entertainment — every feature on 1xPlay is designed with that in mind.",
  "The platform brings together cricket IDs, live sports betting and online casino entertainment in one place, so you can explore games, sports markets and betting services through a clean, responsive, mobile-friendly interface.",
  "To make it easy to navigate, everything on 1xPlay is grouped into four areas: cricket betting & IDs, online casino, sports betting, and the mobile app and account services.",
];

const topics = [
  {
    n: "01",
    title: "Cricket Betting & IDs",
    href: "/cricket",
    items: ["Online Cricket ID", "IPL betting", "Live cricket markets"],
  },
  {
    n: "02",
    title: "Online Casino",
    href: "/casino",
    items: ["Live casino", "Slots", "Teen Patti & Aviator"],
  },
  {
    n: "03",
    title: "Sports Betting",
    href: "/soccer",
    items: ["Football & soccer", "Tennis", "Badminton & racing"],
  },
  {
    n: "04",
    title: "App & Account",
    href: "/apps",
    items: ["1xPlay app", "Registration", "Deposits & withdrawals"],
  },
];

export default function Overview() {
  return (
    <section className={clsx("py-10", "px-[5%]", "bg-bg2", "relative", "overflow-hidden")}>
      <div
        className={clsx(
          "absolute",
          "top-0",
          "left-[-5%]",
          "w-[500px]",
          "h-[500px]",
          "bg-[radial-gradient(circle,rgba(0,120,229,0.05)_0%,transparent_70%)]",
          "pointer-events-none"
        )}
      />
      <div className={clsx("max-w-[1200px]", "mx-auto", "relative", "z-10")}>
        <div className={clsx("grid", "grid-cols-1", "lg:grid-cols-12", "gap-8", "items-start")}>
          {/* Left: intro */}
          <div className={clsx("heading-left", "lg:col-span-5", "reveal")}>
            <div className="section-tag">Overview</div>
            <h2 className="section-title">
              Everything You Need to Know About <span className="text-gold">1xPlay</span>
            </h2>
            <div className={clsx("mt-6", "space-y-4")}>
              {intro.map((p, i) => (
                <p key={i} className={clsx("text-[15px]", "text-muted", "leading-[1.8]", "font-light")}>
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* Right: numbered topic cards */}
          <div className={clsx("lg:col-span-7", "grid", "grid-cols-1", "sm:grid-cols-2", "gap-5", "reveal")}>
            {topics.map((t) => (
              <Link
                key={t.n}
                href={t.href}
                className={clsx("ui-card", "group", "p-6")}
              >
                <div
                  className={clsx(
                    "ui-icon-tile",
                    "w-11",
                    "h-11",
                    "font-[var(--font-bebas)]",
                    "text-[20px]",
                    "mb-4"
                  )}
                >
                  {t.n}
                </div>
                <h3 className={clsx("font-[var(--font-syne)]", "font-bold", "text-white", "text-[17px]", "mb-3", "group-hover:text-gold", "transition-colors")}>
                  {t.title}
                </h3>
                <div className={clsx("flex", "flex-wrap", "gap-2")}>
                  {t.items.map((item) => (
                    <span
                      key={item}
                      className={clsx("text-[12px]", "text-muted", "bg-bg3", "border", "border-border", "rounded-md", "px-2.5", "py-1")}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
