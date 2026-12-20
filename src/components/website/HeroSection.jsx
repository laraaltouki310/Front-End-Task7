import { ChevronRight } from "lucide-react";

const TEAM_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80";

const circlesConfig = [
  { size: "w-28 h-28 sm:w-32 sm:h-32", pos: "object-left", z: "z-10", ml: "" },
  { size: "w-32 h-32 sm:w-36 sm:h-36", pos: "object-[25%_50%]", z: "z-20", ml: "-ml-6" },
  { size: "w-44 h-44 sm:w-48 sm:h-48", pos: "object-center", z: "z-30", ml: "-ml-7" },
  { size: "w-32 h-32 sm:w-36 sm:h-36", pos: "object-[75%_50%]", z: "z-20", ml: "-ml-7" },
  { size: "w-28 h-28 sm:w-32 sm:h-32", pos: "object-right", z: "z-10", ml: "-ml-6" },
];

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-b from-[#EBF9FA] via-[#F5FCFC] to-white pt-14 pb-12 px-6 text-center overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-gray-900 leading-tight tracking-tight">
          A powerful online engagement tool
          <br />
          that’s intuitive and simple to use.
        </h1>

        <p className="text-xs sm:text-sm text-gray-500 mt-4 max-w-md mx-auto leading-relaxed">
          With stellar one-click reports and unmatched support, see how Circle
          will make a difference in your business.
        </p>

        <div className="mt-6">
          <a
            href="#features"
            className="inline-flex items-center gap-1 bg-[#18C5D0] hover:bg-[#13adb7] text-white text-xs font-semibold px-5 py-2.5 rounded shadow-sm transition"
          >
            <span>Get started free</span>
            <ChevronRight size={14} strokeWidth={2.5} />
          </a>
        </div>
      </div>

      {/* الدوائر المتداخلة لصورة فريق العمل */}
      <div className="mt-10 flex items-center justify-center overflow-x-auto py-2">
        <div className="inline-flex items-center justify-center">
          {circlesConfig.map((circle, index) => (
            <div
              key={index}
              className={`${circle.size} ${circle.ml} ${circle.z} rounded-full overflow-hidden ring-4 ring-white/80 shadow-md shrink-0 bg-gray-100`}
            >
              <img
                src={TEAM_IMAGE}
                alt="Team collaborating around a table"
                className={`w-full h-full object-cover ${circle.pos}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;