import Image from "next/image";
import type { ReactNode } from "react";

type SportHeroProps = {
  src: string;
  alt: string;
  children: ReactNode;
  /** Tailwind object-position for the desktop background */
  desktopPosition?: string;
  /** Transparent cut-out image (3:2): copy left, image right, on all screen sizes. */
  cutout?: boolean;
};

const shell =
  "relative z-10 overflow-hidden w-screen max-w-[100vw] ml-[calc(50%-50vw)] border-b border-border bg-bg2 pt-[var(--navbar-offset)]";

/** Banner mode (default): full-bleed image (cover, no dead space) with copy on its dark left side;
 *  mobile shows copy only. Cutout mode: split layout like the cricket hero. */
export function SportHero({ src, alt, children, desktopPosition = "object-right", cutout = false }: SportHeroProps) {
  if (cutout) {
    return (
      <section className={`${shell} px-[5%]`}>
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-end gap-4 lg:grid-cols-2">
          <div className="sport-hero-copy pt-8 lg:self-center lg:py-10">{children}</div>
          <div className="relative aspect-[3/2] w-full">
            <Image src={src} alt={alt} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-contain object-bottom" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={shell}>
      <div className="absolute inset-x-0 bottom-0 top-[var(--navbar-offset)] hidden md:block" aria-hidden>
        <Image src={src} alt={alt} fill sizes="100vw" priority className={`object-cover ${desktopPosition}`} />
      </div>

      <div className="relative z-10 px-[5%]">
        <div className="mx-auto flex max-w-[1180px] items-center md:min-h-[480px] lg:min-h-[560px]">
          <div className="sport-hero-copy w-full py-8 md:w-1/2 md:py-10 md:pr-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
