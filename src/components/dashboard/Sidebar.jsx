import {
  LayoutGrid, Users, BookOpen, Bell, Settings,
  CreditCard, ArrowLeftRight, FileText, LogOut,
} from "lucide-react";

const Sidebar = ({ onLogout }) => {
  return (
    <aside className="w-60 bg-[#1A1919] text-gray-300 flex flex-col justify-between p-5 shrink-0">
      <div>
        <div className="flex items-center gap-2 text-white font-bold text-xl px-2 mb-8">
          <span className="text-[#0066FF] text-2xl">V</span> CAR RENT
        </div>

        <nav className="space-y-2 text-sm">
          <button className="w-full flex items-center gap-3 bg-[#0066FF] text-white px-4 py-2.5 rounded-md font-medium border-l-4 border-white">
            <LayoutGrid size={18} /> Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-md hover:bg-white/10">
            <Users size={18} /> Drivers
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-md hover:bg-white/10">
            <BookOpen size={18} /> Bookings
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-md hover:bg-white/10">
            <Bell size={18} /> Notifications
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-md hover:bg-white/10">
            <Settings size={18} /> Settings
          </button>

          <p className="text-xs text-gray-500 px-4 pt-6 pb-2 uppercase">Report</p>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-md hover:bg-white/10">
            <CreditCard size={18} /> Payment Details
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-md hover:bg-white/10">
            <ArrowLeftRight size={18} /> Transactions
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-md hover:bg-white/10">
            <FileText size={18} /> Car Report
          </button>
        </nav>
      </div>

      <button
        onClick={onLogout}
        className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-md text-sm transition"
      >
        <LogOut size={16} /> Logout
      </button>
    </aside>
  );
};

export default Sidebar;