import { Bell, Search } from "lucide-react";

const TopBar = () => {
  return (
    <div className="flex justify-end items-center gap-4">
      <button className="relative text-gray-500 hover:text-gray-700">
        <Bell size={20} />
        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
      </button>
      <div className="relative w-72">
        <input
          type="text"
          placeholder="Search here"
          className="w-full bg-white rounded-lg pl-4 pr-10 py-2 text-sm shadow-sm focus:outline-none"
        />
        <Search size={16} className="absolute right-3 top-2.5 text-gray-400" />
      </div>
    </div>
  );
};

export default TopBar;