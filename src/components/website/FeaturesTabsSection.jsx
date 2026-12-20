import { useState } from "react";

const tabs = ["Create", "Distribute", "Collect", "Analyze"];

const FeaturesTabsSection = () => {
  const [activeTab, setActiveTab] = useState("Create");

  return (
    <section className="py-16 px-6 bg-[#EDFAFA]">
      <div className="max-w-5xl mx-auto text-center">
        <span className="text-[11px] uppercase tracking-widest text-teal-500 font-semibold">Built for People</span>
        <h2 className="text-xl font-bold text-gray-900 mt-1">
          Easy for beginners. Powerful for experts.
        </h2>
        <div className="flex justify-center gap-8 mt-6 border-b border-teal-100 text-xs font-medium">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 transition ${
                activeTab === tab
                  ? "text-teal-500 border-b-2 border-teal-500"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center mt-10 text-left">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{activeTab}</h3>
            <p className="text-xs font-semibold text-gray-600 mt-2">Advanced research software</p>
            <p className="text-sm text-gray-500 mt-3 leading-relaxed">
              Ask the right questions and get the answers you need with the most secure and collaborative survey platform on the market featuring powerful logic, sophisticated analytics, and built-in automation.
            </p>
            <button className="mt-6 bg-[#18C5D0] text-white text-xs font-semibold px-5 py-2.5 rounded">
              Get started for free
            </button>
          </div>
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
            alt="Laptop analytics"
            className="rounded-xl shadow-md w-full h-56 object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturesTabsSection;