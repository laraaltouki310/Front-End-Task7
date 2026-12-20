const Navbar = ({ onLogout }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-gray-500">
          <a href="#features" className="hover:text-teal-500">Features</a>
          <a href="#pricing" className="hover:text-teal-500">Pricing</a>
          <a href="#testimonials" className="hover:text-teal-500">Testimonials</a>
          <a href="#resources" className="hover:text-teal-500">Resources</a>
        </nav>

        <div className="text-lg font-bold text-black flex items-center gap-1.5">
          <span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#00C4B4] bg-transparent" />
          <span>Circle</span>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          <span className="hidden sm:inline text-gray-500">Company</span>
          <span className="hidden sm:inline text-gray-500">Contact</span>
          <button
            onClick={onLogout}
            className="border border-teal-400 text-teal-500 hover:bg-teal-50 px-4 py-1.5 rounded transition"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;