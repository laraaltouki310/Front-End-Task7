const awards = [
  {
    bg: "bg-[#FFF5F2]",
    title: "Market leader across",
    subtitle: "18 categories",
    badge: (
      <div className="w-20 bg-white border border-gray-200 rounded-t-md shadow-sm flex flex-col items-center pt-1.5 pb-2 relative">
        <span className="text-[9px] font-bold text-[#FF492C] bg-[#FFF0EC] px-1 rounded">G</span>
        <span className="text-[11px] font-bold text-gray-800 mt-1">Leader</span>
        <span className="w-full text-center bg-[#FF492C] text-white text-[8px] font-semibold py-0.5 mt-1">
          WINTER
        </span>
        <span className="text-[10px] font-semibold text-gray-700 mt-1">2022</span>
      </div>
    ),
  },
  {
    bg: "bg-[#FFF2FA]",
    title: "Most loved SaaS tool",
    subtitle: "in 2021",
    badge: (
      <div className="w-20 h-20 bg-black text-white flex flex-col items-center justify-center rounded-xl border-2 border-white shadow-sm px-1 text-center">
        <span className="text-[9px] tracking-wider uppercase font-semibold">TrustRadius</span>
        <span className="text-[9px] font-bold mt-1 leading-tight">MOST LOVED</span>
        <span className="text-[8px] text-gray-300 mt-0.5">2021</span>
      </div>
    ),
  },
  {
    bg: "bg-[#E9FBFF]",
    title: "Category leader in",
    subtitle: "2022",
    badge: (
      <div className="w-24 bg-[#3D4852] text-white px-2 py-2.5 shadow-sm flex flex-col items-center text-center [clip-path:polygon(15%_0%,85%_0%,100%_35%,50%_100%,0%_35%)] pb-4">
        <span className="text-[10px] font-bold tracking-tight">GetApp</span>
        <span className="text-[7px] uppercase text-teal-300 mt-0.5">Category</span>
        <span className="text-[9px] font-bold uppercase">Leaders</span>
        <span className="text-[8px] text-teal-200 mt-0.5">2022</span>
      </div>
    ),
  },
  {
    bg: "bg-[#F3F2FF]",
    title: "Most recommended",
    subtitle: "tool in 2021",
    badge: (
      <div className="w-20 h-20 bg-[#2F2B5A] text-white flex flex-col items-center justify-center rounded-2xl border-2 border-white shadow-sm px-1 text-center">
        <span className="text-[8px] font-semibold leading-tight">Software<br />Advice</span>
        <span className="text-[7px] font-bold mt-1 uppercase tracking-tight">Most<br />Recommended</span>
        <span className="text-[8px] text-amber-300 mt-0.5">2021</span>
      </div>
    ),
  },
  {
    bg: "bg-[#FFFBE6]",
    title: "Champion in survey",
    subtitle: "tool 2022",
    badge: (
      <div className="w-16 h-20 bg-gradient-to-b from-[#6B21A8] via-[#2563EB] to-[#3B82F6] text-white flex flex-col items-center justify-center shadow-sm rounded-t-full rounded-b-md px-1 text-center">
        <span className="text-[7px] font-semibold leading-tight">Software<br />Reviews</span>
        <span className="text-[8px] font-bold bg-blue-900/60 px-1 py-0.5 rounded mt-1 uppercase">
          Champion
        </span>
        <span className="text-[7px] text-blue-100 mt-0.5">2022</span>
      </div>
    ),
  },
  {
    bg: "bg-[#FFF4EE]",
    title: "Top performer spring",
    subtitle: "2021",
    badge: (
      <div className="w-20 h-20 bg-[#E66B37] border-2 border-gray-900 text-white flex flex-col items-center justify-center rotate-45 shadow-sm">
        <div className="-rotate-45 text-center leading-tight">
          <span className="block text-[7px] uppercase font-bold text-gray-900">SourceForge</span>
          <span className="block text-[8px] font-bold bg-gray-900 text-white px-1 py-0.5 mt-0.5">
            Top Performer
          </span>
          <span className="block text-[7px] text-gray-900 font-semibold mt-0.5">Spring 2021</span>
        </div>
      </div>
    ),
  },
];

const AwardsSection = () => {
  return (
    <section className="py-16 px-6 max-w-5xl mx-auto text-center">
      <span className="text-[11px] uppercase tracking-widest text-teal-500 font-semibold">
        Awards
      </span>
      <h2 className="text-xl font-bold text-gray-900 mt-1 mb-10">
        An award winning platform, loved by customers.
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {awards.map((item, idx) => (
          <div
            key={idx}
            className={`${item.bg} p-8 rounded-md flex flex-col items-center justify-between min-h-[210px]`}
          >
            <div className="flex items-center justify-center h-24 mb-4">
              {item.badge}
            </div>
            <div className="text-xs sm:text-sm font-bold text-gray-800 leading-snug">
              <p>{item.title}</p>
              <p>{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AwardsSection;