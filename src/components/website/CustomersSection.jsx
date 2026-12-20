import { Check } from "lucide-react";

const CustomersSection = () => {
  return (
    <section className="py-12 px-6 text-center max-w-5xl mx-auto">
      <span className="inline-block bg-[#E6FBFB] text-[#18C5D0] text-[10px] uppercase tracking-widest font-semibold px-3 py-1 rounded">
        OUR CUSTOMERS
      </span>

      <h2 className="text-lg sm:text-xl font-medium text-gray-800 mt-3">
        Trusted by <span className="font-bold text-gray-900">100,000+ customers</span> in{" "}
        <span className="font-bold text-gray-900">90+ countries</span>
      </h2>

      {/* Brand Logos Row */}
      <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-10 mt-8 mb-7">
        {/* Capgemini */}
        <div className="flex items-center gap-1 text-[#0070AD] font-semibold italic text-base select-none">
          <span>Capgemini</span>
          <span className="inline-block w-3 h-3 rounded-full bg-[#18C5D0]" />
        </div>

        {/* YAMAHA */}
        <div className="flex items-center gap-1.5 text-[#E60012] font-extrabold text-sm tracking-wider select-none">
          <span className="w-5 h-5 rounded-full border border-[#E60012] flex items-center justify-center text-[10px]">
            Y
          </span>
          <span>YAMAHA</span>
        </div>

        {/* Biocon */}
        <div className="flex items-center gap-1.5 text-[#1E3A8A] font-semibold text-base select-none">
          <span className="inline-flex flex-col gap-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#18C5D0]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A8A]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#18C5D0]" />
          </span>
          <span>Biocon</span>
        </div>

        {/* DELL */}
        <div className="text-[#007DB8] font-black text-lg tracking-tight uppercase select-none">
          DELL
        </div>

        {/* CK BIRLA GROUP */}
        <div className="flex items-center gap-1.5 text-gray-700 text-xs tracking-wide select-none">
          <span className="text-[#C8102E] font-bold text-sm">(</span>
          <span>
            <strong className="font-bold text-gray-900">CK BIRLA</strong> GROUP
          </span>
        </div>

        {/* Shell */}
        <div className="flex items-center gap-1 text-[#DD1D21] font-bold text-sm select-none">
          <span className="w-5 h-4 rounded-t-full bg-[#FCD116] border border-[#DD1D21] inline-block" />
          <span>Shell</span>
        </div>
      </div>

      {/* Bottom Highlights Row */}
      <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs text-gray-600">
        <span className="inline-flex items-center gap-1.5">
          <Check size={13} className="text-[#18C5D0]" strokeWidth={2.5} />
          <strong className="text-[#18C5D0] font-semibold">18281</strong> signed up last month
        </span>

        <span className="inline-flex items-center gap-1.5">
          <Check size={13} className="text-[#18C5D0]" strokeWidth={2.5} />
          <strong className="text-[#18C5D0] font-semibold">GDPR- &amp; CCPA-ready</strong>
        </span>

        <span className="inline-flex items-center gap-1.5">
          <Check size={13} className="text-[#18C5D0]" strokeWidth={2.5} />
          <strong className="text-[#18C5D0] font-semibold">Leader@G2</strong> Summer
        </span>
      </div>
    </section>
  );
};

export default CustomersSection;