import clsx from "clsx";
import { FaCheck } from "react-icons/fa";

/* stakeindia-style Safety checklist + "Legal & Responsible Use" block.
   Uses 1xPlay design tokens and the platform's existing responsible-gaming messaging. */

const safety = [
  "Check the exact domain or source.",
  "Look for a secure connection.",
  "Avoid unfamiliar download links.",
  "Be cautious with third-party APK files.",
  "Review terms and privacy information.",
  "Never share passwords or verification codes.",
  "Check current regional restrictions.",
  "Verify app availability for your device.",
];

const verify = [
  "Current local laws and regulations",
  "Minimum age requirements (18+)",
  "Regional eligibility",
  "Terms and conditions",
  "Privacy policies",
  "Account and payment rules",
];

export default function LegalNotice() {
  return (
    <section className={clsx("py-10", "px-[5%]", "bg-bg", "relative", "overflow-hidden")}>
      <div className={clsx("max-w-[1100px]", "mx-auto", "relative", "z-10", "space-y-12")}>
        {/* Safety */}
        <div className="reveal">
          <div className={clsx("section-tag", "justify-center")}>Safety</div>
          <h2 className="section-title">Before Using the Platform</h2>
          <p className={clsx("text-[15px]", "text-muted", "leading-[1.8]", "font-light", "text-center", "max-w-[720px]", "mx-auto", "mb-8")}>
            A few quick checks help keep your account and information safe when you access 1xPlay online.
          </p>
          <div className={clsx("grid", "grid-cols-1", "sm:grid-cols-2", "gap-3")}>
            {safety.map((item) => (
              <div
                key={item}
                className={clsx("ui-card", "flex", "items-start", "gap-3", "px-4", "py-3.5")}
              >
                <span className={clsx("mt-0.5", "shrink-0", "w-5", "h-5", "rounded-full", "bg-[rgba(0,120,229,0.12)]", "border", "border-[rgba(0,120,229,0.25)]", "flex", "items-center", "justify-center", "text-gold")}><FaCheck className="h-2.5 w-2.5" aria-hidden /></span>
                <span className={clsx("text-[14px]", "text-white/85")}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Legal & Responsible Use */}
        {/* <div className={clsx("reveal", "bg-white/[0.025]", "border", "border-border", "rounded-2xl", "p-6", "md:p-10")}>
          <div className="section-tag">Legal &amp; Responsible Use</div>
          <h2 className="section-title">Play Responsibly</h2>
          <div className={clsx("mt-4", "space-y-4", "max-w-[760px]")}>
            <p className={clsx("text-[14px]", "text-muted", "leading-[1.8]", "font-light")}>
              Online betting regulations can change and may differ between countries, states and jurisdictions. Before using any online gaming service, be sure it is permitted where you are, and understand the financial risks involved — betting should remain entertainment, never a source of income.
            </p>
            <p className={clsx("text-[14px]", "text-white/85", "font-medium")}>Before participating, verify:</p>
          </div>
          <div className={clsx("mt-4", "grid", "grid-cols-1", "sm:grid-cols-2", "gap-x-8", "gap-y-2.5", "max-w-[760px]", "mx-auto")}>
            {verify.map((item) => (
              <div key={item} className={clsx("flex", "items-center", "gap-2.5", "text-[13.5px]", "text-muted", "font-light")}>
                <span className={clsx("w-1.5", "h-1.5", "rounded-full", "bg-gold", "shrink-0")} />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className={clsx("mt-6", "text-[12px]", "text-muted", "font-light")}>
            18+ · Play responsibly. If gambling stops being fun, take a break and seek support.
          </p>
        </div> */}
      </div>
    </section>
  );
}
