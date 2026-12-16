"use client";

import clsx from "clsx";
import { FaUser, FaShieldAlt, FaCreditCard, FaGamepad } from "react-icons/fa";

const protectedItems = [
  { Icon: FaUser, label: "User accounts" },
  { Icon: FaShieldAlt, label: "Personal details" },
  { Icon: FaCreditCard, label: "Transactions" },
  { Icon: FaGamepad, label: "Gaming activities" },
];

export default function SafeSecure() {
  return (
    <section className={clsx('py-10', 'px-[5%]', 'bg-bg', 'relative', 'overflow-hidden')}>
      {/* Decorative Glow */}
      <div className={clsx('absolute', 'bottom-0', 'left-[-5%]', 'w-[400px]', 'h-[400px]', 'bg-[radial-gradient(circle,rgba(0,120,229,0.05)_0%,transparent_70%)]', 'pointer-events-none')} />

      <div className={clsx('max-w-[1200px]', 'mx-auto')}>
        <div className={clsx('grid', 'grid-cols-1', 'lg:grid-cols-2', 'gap-10', 'items-center')}>
          {/* Left: Content */}
          <div className="reveal">
            <div className="section-tag">Security First</div>
            <h2 className="section-title">
              Safe and Secure<br />Online Gambling <span className="text-gold">Casino</span>
            </h2>
            <p className={clsx('text-[16px]', 'text-muted', 'leading-[1.8]', 'font-light', 'mb-8')}>
              Security is extremely important in online gaming and 1xPlay focuses on creating a safe environment where users can enjoy gaming with confidence.
            </p>
            <p className={clsx('text-[14px]', 'text-muted', 'leading-[1.8]', 'font-light')}>
              The platform uses advanced technology and secure systems to help protect:
            </p>
          </div>

          {/* Right: Protection Grid */}
          <div className="reveal">
            <div className={clsx('grid', 'grid-cols-2', 'gap-4')}>
              {protectedItems.map((item) => (
                <div
                  key={item.label}
                  className={clsx(
                    'ui-card', 'group', 'p-6',
                    'flex', 'flex-col', 'items-center', 'text-center', 'gap-3'
                  )}
                >
                  <div className={clsx('ui-icon-tile', 'w-14', 'h-14')}>
                    <item.Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <span className={clsx('text-[15px]', 'text-white', 'font-semibold')}>{item.label}</span>
                </div>
              ))}
            </div>

            {/* Bottom Text */}
            <p className={clsx('text-[14px]', 'text-muted', 'leading-[1.8]', 'mt-8', 'font-light')}>
              Players can access sports betting casino games and online entertainment while enjoying smooth and secure platform performance.
            </p>
            <p className={clsx('text-[13px]', 'text-muted', 'leading-[1.7]', 'mt-4', 'font-light')}>
              We continuously improve security standards and technical systems to maintain trust reliability and better user satisfaction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
