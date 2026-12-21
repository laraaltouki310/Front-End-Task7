import {
  LayoutGrid,
  Users,
  BookOpen,
  Bell,
  Settings,
  CreditCard,
  ArrowLeftRight,
  FileText,
  LogOut,
  X,
} from "lucide-react";

const Sidebar = ({ onLogout, isOpen = false, onClose }) => {
  return (
    <>
      {/* خلفية شفافة معتمة عند فتح القائمة على الموبايل */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-60 bg-[#1A1919] text-gray-300 flex flex-col justify-between p-5 shrink-0 overflow-y-auto transition-transform duration-200 ease-in-out md:static md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between text-white font-bold text-xl px-2 mb-8">
            <div className="flex items-center gap-2">
              <span className="text-[#0066FF] text-2xl">V</span> CAR RENT
            </div>
            {/* زر إكس داخل القائمة أيضاً لسهولة الإغلاق */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="md:hidden text-gray-400 hover:text-white p-1"
            >
              <X size={20} />
            </button>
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

            <p className="text-xs text-gray-500 px-4 pt-6 pb-2 uppercase">
              Report
            </p>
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
          type="button"
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-md text-sm transition mt-6"
        >
          <LogOut size={16} /> Logout
        </button>
      </aside>
    </>
  );
};

export default Sidebar;