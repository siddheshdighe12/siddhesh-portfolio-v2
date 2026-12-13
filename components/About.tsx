import { aboutEntries, personalInfo } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="w-full">
      <div className="mx-auto max-w-[1440px] px-6 pt-28 sm:px-10 sm:pt-36 lg:px-14 lg:pt-[230px] xl:px-[97px] xl:pt-[270px]">
        <h2 className="text-[64px] font-extrabold leading-[1.16] text-[#f7f197] sm:text-[84px] lg:text-[100px] lg:leading-[116px]">
          about.
        </h2>

        <p className="mt-6 max-w-[900px] text-[18px] font-normal leading-[1.75] text-[#03045e] sm:mt-[32px] sm:text-[24px] sm:leading-[44px]">
          {personalInfo.aboutIntro}
        </p>

        {/* Timeline Blocks (Education, Internship, Skills) */}
        <div className="mt-16 max-w-[900px] space-y-14 sm:mt-24 sm:space-y-[80px] lg:ml-[287px] lg:mt-[145px]">
          {aboutEntries.map((entry) => (
            <div key={entry.heading} className="relative pl-7 lg:pl-0">
              <span
                aria-hidden="true"
                className="absolute left-0 top-[13px] h-[13px] w-[13px] rounded-full bg-[#03045e] lg:left-[-31px]"
              />

              <h3 className="text-[20px] font-semibold leading-[32px] text-[#03045e] sm:text-[24px] sm:leading-[40px]">
                {entry.heading}
              </h3>

              <div className="mt-[10px] space-y-2 text-[17px] font-normal leading-[1.7] text-[#03045e] sm:text-[24px] sm:leading-[44px]">
                {entry.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
