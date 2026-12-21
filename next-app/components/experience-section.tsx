import Image from "next/image";
import TooltipWrapper from "@/components/TooltipWrapper";

export function ExperienceSection() {
  const experienceList = [
    {
      role: "Full Stack Developer",
      company: "SRM Institute of Science and Technology, Delhi NCR",
      duration: "Aug 2026 - Present",
      logo: "/assets/company-logo/srm_logo.png",
      shortName: "SRM Institute, Delhi NCR",
    },
  ];

  return (
    <section id="experience" className="portfolio-container">
      <h2 className="text-2xl sm:text-[28px] font-bold text-[#fafafa] mb-6 pb-2 border-b border-[#383838]">
        Experience
      </h2>

      <div className="relative mt-6 space-y-8">
        {experienceList.map((item, idx) => (
          <div key={idx} className="relative flex items-start gap-4 sm:gap-5 group">
            {idx < experienceList.length - 1 && (
              <span
                className="absolute left-[19px] top-10 bottom-[-32px] w-[2px] bg-[#383838] z-0"
                aria-hidden="true"
              />
            )}

            <TooltipWrapper message={item.shortName}>
              <div className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-white p-0.5 shadow-md transition-transform duration-300 group-hover:scale-110 flex items-center justify-center cursor-pointer">
                <Image
                  src={item.logo}
                  alt={item.company}
                  width={36}
                  height={36}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
            </TooltipWrapper>

            <div className="flex-1 pt-0.5">
              <strong className="text-[#fafafa] text-base font-semibold block mb-1 group-hover:text-[#ffdb70] transition-colors duration-200">
                {item.role}
              </strong>
              <p className="text-[#a3a3a3] text-sm leading-relaxed">
                <span className="text-[#d6d6d6] font-medium block">{item.company}</span>
                <span className="text-[#888888]">{item.duration}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
