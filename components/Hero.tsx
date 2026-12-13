import Image from "next/image";
import { personalInfo } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="w-full">
      <div className="mx-auto flex max-w-[1440px] flex-col-reverse items-start justify-between gap-12 px-6 pt-12 sm:px-10 lg:flex-row lg:items-start lg:gap-8 lg:px-14 lg:pt-[110px] xl:px-[97px] xl:pt-[121px]">
        {/* Left Text Column */}
        <div className="w-full max-w-[705px] lg:pt-[72px] xl:pt-[97px]">
          <p className="text-[20px] font-medium leading-normal text-[#03045e] sm:text-[26px] xl:text-[28px]">
            {personalInfo.greeting}
          </p>

          <h1 className="mt-1 text-[38px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#03045e] sm:text-[62px] lg:text-[56px] lg:leading-[64px] xl:text-[78px] xl:leading-[90px] min-[1380px]:text-[90px] min-[1380px]:leading-[106px]">
            <span className="block">{personalInfo.titleLine1}</span>
            <span className="block">{personalInfo.titleLine2}</span>
          </h1>

          <p className="mt-2.5 text-[20px] font-medium leading-normal text-[#03045e] sm:text-[26px] xl:text-[28px]">
            {personalInfo.locationLine}
          </p>

          {/* Figma Group 11 / Group 5 Resume CTA */}
          <div className="mt-8 sm:mt-[37px]">
            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-block h-[68px] w-[164px] focus-visible:outline-none"
            >
              {/* Yellow Offset Background */}
              <span
                aria-hidden="true"
                className="absolute inset-[10.29%_0_0_3.66%] rounded-[6px] bg-[#f5ee84]"
              />
              {/* Dark Brown Border + Label (animates to match Figma Variant2 on hover) */}
              <span className="absolute inset-[0_3.66%_10.29%_0] flex items-center justify-center rounded-[6px] border border-[#474306] text-[20px] font-normal leading-normal text-[#474306] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:inset-[10.29%_0_0_3.66%] group-focus-visible:inset-[10.29%_0_0_3.66%]">
                Resume
              </span>
            </a>
          </div>
        </div>

        {/* Right Portrait + Decorative Elements */}
        <div className="relative mx-auto h-[292px] w-[290px] shrink-0 sm:h-[402px] sm:w-[400px] lg:mx-0 lg:h-[372px] lg:w-[370px] xl:h-[462px] xl:w-[460px] min-[1380px]:h-[509px] min-[1380px]:w-[506px]">
          {/* Organic Masked Profile Photo */}
          <div className="hero-portrait-mask absolute inset-[0_0_3.14%_2.57%] bg-[#f5ee84]">
            <Image
              src={personalInfo.profileImage}
              alt={`${personalInfo.name} portrait`}
              fill
              preload
              sizes="(max-width: 640px) 300px, (max-width: 1280px) 458px, 506px"
              className="object-cover object-top"
            />
          </div>

          {/* Offset Dark Brown Organic Outline Ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3.14%_2.57%_0_0]"
          >
            <Image
              src="/images/portrait-ring.svg"
              alt=""
              fill
              className="object-contain"
            />
          </div>

          {/* Decorative 3 Plus Signs (Top Right - Figma Group 10) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[2%] top-[-3.4%] h-[11%] w-[9.88%]"
          >
            {/* Left plus */}
            <div className="absolute left-0 top-[28.6%] h-[42.8%] w-[48%]">
              <span className="absolute left-[37.5%] top-0 h-full w-[25%] rounded-[6px] bg-[#474306]" />
              <span className="absolute left-0 top-[37.5%] h-[25%] w-full rounded-[6px] bg-[#474306]" />
            </div>
            {/* Top-right plus */}
            <div className="absolute right-0 top-0 h-[42.8%] w-[48%]">
              <span className="absolute left-[37.5%] top-0 h-full w-[25%] rounded-[6px] bg-[#474306]" />
              <span className="absolute left-0 top-[37.5%] h-[25%] w-full rounded-[6px] bg-[#474306]" />
            </div>
            {/* Bottom-right plus */}
            <div className="absolute bottom-0 right-0 h-[42.8%] w-[48%]">
              <span className="absolute left-[37.5%] top-0 h-full w-[25%] rounded-[6px] bg-[#474306]" />
              <span className="absolute left-0 top-[37.5%] h-[25%] w-full rounded-[6px] bg-[#474306]" />
            </div>
          </div>

          {/* Decorative 5 Diagonal Slashes (Bottom Left - Figma Group 6) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[22%] left-[-1.6%] flex h-[5.8%] w-[20.5%] items-center justify-between"
          >
            {[0, 1, 2, 3, 4].map((index) => (
              <span
                key={index}
                className="block h-full w-[4.8%] min-w-[3.5px] max-w-[5px] rotate-24 bg-[#474306]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
