'use client'
import clsx from "clsx"
import Link from "next/link";
import { motion } from "framer-motion";
import { FaDice, FaFutbol, FaBolt } from "react-icons/fa";
import { GiCricketBat } from "react-icons/gi";
const MotionLink = motion.create(Link);


const  HeroCards = () =>{
  
    return(

     <div className={clsx('relative','overflow-hidden', 'px-[5%]',  'pb-12', 'flex', 'flex-col')}>

      
         <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.6
              }
            }
          }}
          className={clsx('grid', 'grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-4', 'gap-4', 'mt-8', 'w-full')}
        >
          {[
            { label: "Casino Games", Icon: FaDice, desc: "Slots, Roulette & Blackjack", href: "/casino" },
            { label: "Cricket Betting", Icon: GiCricketBat, desc: "Live Odds & IPL Matches", href: "/cricket" },
            { label: "Sports Betting", Icon: FaFutbol, desc: "Football & Tennis Leagues", href: "/soccer" },
            { label: "Fast Withdrawals", Icon: FaBolt, desc: "Instant & Secure Payouts", href: "/withdrawal" }
          ].map((item) => (
            <MotionLink
              href={item.href}
              key={item.label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
              }}
              whileHover={{ scale: 1.04, borderColor: "rgba(6, 182, 212, 0.5)", backgroundColor: "rgba(255, 255, 255, 0.08)" }}
              whileTap={{ scale: 0.98 }}
              className={clsx(
                'ui-card', 'group', 'flex', 'items-center', 'gap-4', 'p-5',
                'text-left', 'cursor-pointer'
              )}
            >
              <div className={clsx('ui-icon-tile', 'w-12', 'h-12')}>
                <item.Icon className="h-6 w-6" aria-hidden />
              </div>
              <div>
                <h3 className={clsx('text-white', 'font-bold', 'text-[15px]', 'group-hover:text-cyan-400', 'transition-colors')}>
                  {item.label}
                </h3>
                <p className={clsx('text-gray-400', 'text-[11px]', 'mt-0.5', 'font-light')}>
                  {item.desc}
                </p>
              </div>
            </MotionLink>
          ))}
        </motion.div>

     </div>
    )

}

export default HeroCards