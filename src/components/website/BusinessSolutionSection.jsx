const BusinessSolutionSection = () => {
  return (
    <section className="py-16 px-6 max-w-5xl mx-auto grid md:grid-cols-12 gap-10 items-center border-b border-gray-100">
      <div className="md:col-span-5">
        <h2 className="text-2xl font-bold text-gray-900 leading-snug">
          Looking for a <span className="font-semibold">solution</span>
          <br />
          for your business?
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-3 leading-relaxed">
          Check out Sogolytics enterprise feedback and experience management platform.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="bg-[#18C5D0] hover:bg-teal-500 text-white text-xs font-semibold px-5 py-2.5 rounded transition"
          >
            Learn more
          </button>
          <button
            type="button"
            className="border border-[#18C5D0] text-[#18C5D0] hover:bg-teal-50 text-xs font-semibold px-5 py-2.5 rounded transition"
          >
            Schedule a consultation
          </button>
        </div>
      </div>

      <div className="md:col-span-7 flex justify-end">
        <img
          src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80"
          alt="Laptop workspace from above"
          className="w-full max-w-md h-64 object-cover rounded-sm shadow-sm"
        />
      </div>
    </section>
  );
};

export default BusinessSolutionSection;