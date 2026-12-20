const PromiseSection = () => {
  return (
    <section id="features" className="py-16 px-6 max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
      <div>
        <span className="text-[11px] uppercase tracking-widest text-teal-500 font-semibold">Our Promise</span>
        <h2 className="text-2xl font-bold text-gray-900 mt-2">
          Tool <span className="font-normal">built for people.</span>
        </h2>
        <p className="text-sm text-gray-500 mt-4 leading-relaxed">
          Whether you want to edit your Google Docs, resolve Jira issues, or collaborate over Zoom, Circle has 100+ integrations with tools you already use and love.
        </p>
        <button className="mt-6 bg-[#18C5D0] text-white text-xs font-semibold px-6 py-2.5 rounded">
          Get started free
        </button>
      </div>
      <img
        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
        alt="People working"
        className="rounded-xl shadow-md w-full h-64 object-cover"
      />
    </section>
  );
};

export default PromiseSection;