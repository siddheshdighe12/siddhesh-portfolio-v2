import Image from "next/image";
import { personalInfo } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="w-full">
      <div className="mx-auto max-w-[1440px] px-6 pb-20 pt-28 sm:px-10 sm:pt-36 lg:px-14 lg:pb-[100px] lg:pt-[180px] xl:px-[97px] xl:pt-[200px]">
        <h2 className="text-[64px] font-extrabold leading-[1.16] text-[#f7f197] sm:text-[84px] lg:text-[100px] lg:leading-[116px]">
          contact.
        </h2>

        <div className="mt-8 flex flex-col gap-9 lg:mt-[41px] lg:flex-row lg:items-start lg:gap-[59px]">
          {/* Left Photo (exact Figma contact workspace photo) */}
          <div className="relative h-[240px] w-full shrink-0 overflow-hidden bg-[#f5ee84] sm:h-[314px] lg:w-[440px]">
            <Image
              src={personalInfo.contactImage}
              alt="Desk with pen and letters"
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 440px"
              className="object-cover"
            />
          </div>

          {/* Right Contact Text & Links */}
          <div className="max-w-[640px]">
            <p className="text-[18px] font-normal leading-[1.75] text-[#03045e] sm:text-[24px] sm:leading-[44px]">
              {personalInfo.contactIntro}
            </p>

            <div className="mt-5 flex flex-col items-start text-[18px] font-normal leading-[38px] text-[#03045e] sm:mt-[21px] sm:text-[24px] sm:leading-[44px]">
              <a
                href={`mailto:${personalInfo.email}`}
                className="break-all underline-offset-4 transition-opacity hover:underline hover:opacity-75"
              >
                {personalInfo.email}
              </a>

              <a
                href={`tel:+91${personalInfo.phone}`}
                className="underline-offset-4 transition-opacity hover:underline hover:opacity-75"
              >
                {personalInfo.phoneDisplay}
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all underline-offset-4 transition-opacity hover:underline hover:opacity-75"
              >
                {personalInfo.linkedinDisplay}
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all underline-offset-4 transition-opacity hover:underline hover:opacity-75"
              >
                {personalInfo.githubDisplay}
              </a>

              <p className="mt-2 text-[16px] leading-[32px] text-[#474306] sm:text-[18px]">
                {personalInfo.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
