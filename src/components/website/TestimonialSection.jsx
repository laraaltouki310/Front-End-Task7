import { Play } from "lucide-react";

const TestimonialSection = () => {
  return (
    <section id="testimonials" className="py-16 px-6 max-w-5xl mx-auto grid md:grid-cols-12 gap-8 items-center">
      <div className="md:col-span-4">
        <span className="text-[11px] uppercase tracking-widest text-teal-500 font-semibold">Testimonials</span>
        <h2 className="text-2xl font-bold text-gray-900 mt-2">See how customers drive impact</h2>
        <button className="mt-5 bg-[#18C5D0] text-white text-xs font-semibold px-5 py-2.5 rounded">
          See case studies
        </button>
      </div>
      <div className="md:col-span-8 flex flex-col sm:flex-row bg-[#EDFAFA] rounded-xl overflow-hidden shadow-sm">
        <div className="relative sm:w-1/2 h-56 sm:h-auto">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80"
            alt="Customer"
            className="w-full h-full object-cover"
          />
          <button className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-teal-400/90 text-white flex items-center justify-center shadow-lg">
            <Play size={20} fill="white" />
          </button>
        </div>
        <div className="p-6 sm:w-1/2 flex flex-col justify-center">
          <p className="text-blue-700 font-bold text-sm mb-3">PayPal</p>
          <p className="text-sm text-gray-600 italic leading-relaxed">
            &ldquo;I used to have a bunch of different tools I had to pay for, with Circle you get everything in one bundle.&rdquo;
          </p>
          <p className="text-xs font-semibold text-gray-800 mt-4">Michel Dedrick</p>
          <p className="text-[11px] text-gray-400">Senior Conversion Optimizer</p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;