import { Bell, Search, MoreVertical, X } from "lucide-react";

const TopBar = ({ isMenuOpen, onToggleMenu }) => {
  return (
    <div className="flex items-center justify-between md:justify-end gap-3 sm:gap-4 w-full">
      {/* زر الثلاث نقاط / الإكس على اليسار للموبايل فقط */}
      <button
        type="button"
        onClick={onToggleMenu}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        className="md:hidden p-2 rounded-lg bg-white text-gray-700 hover:bg-gray-100 shadow-sm shrink-0 transition"
      >
        {isMenuOpen ? <X size={20} /> : <MoreVertical size={20} />}
      </button>

      <div className="flex items-center justify-end gap-3 sm:gap-4 flex-1 md:flex-initial">
        <button
          type="button"
          className="relative p-2 rounded-lg bg-white md:bg-transparent text-gray-500 hover:text-gray-700 shadow-sm md:shadow-none shrink-0"
        >
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 md:-top-0.5 md:-right-0.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <div className="relative flex-1 max-w-[220px] sm:w-72 sm:max-w-none sm:flex-initial">
          <input
            type="text"
            placeholder="Search here"
            className="w-full bg-white rounded-lg pl-3.5 sm:pl-4 pr-9 sm:pr-10 py-2 text-sm shadow-sm focus:outline-none"
          />
          <Search
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>
      </div>
    </div>
  );
};

export default TopBar;