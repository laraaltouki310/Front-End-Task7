import { Car, Calendar, Clock } from "lucide-react";

const CarAvailabilityCard = () => {
  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm min-w-0">
      <h2 className="text-sm font-semibold text-gray-800 mb-4">
        Car Availablity
      </h2>
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 border rounded-lg px-3 py-2 text-sm text-gray-500 flex-1 min-w-[160px]">
          <Car size={16} className="shrink-0" />
          <span className="truncate">Car number</span>
        </div>
        <div className="flex items-center gap-2 border rounded-lg px-3 py-2 text-sm text-gray-600 flex-1 sm:flex-initial min-w-[135px]">
          <Calendar size={16} className="shrink-0" />
          <span className="whitespace-nowrap">Nov 20, 2022</span>
        </div>
        <div className="flex items-center gap-2 border rounded-lg px-3 py-2 text-sm text-gray-600 flex-1 sm:flex-initial min-w-[105px]">
          <Clock size={16} className="shrink-0" />
          <span className="whitespace-nowrap">10 AM</span>
        </div>
        <button
          type="button"
          className="w-full sm:w-auto bg-[#0066FF] hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium shrink-0"
        >
          Check
        </button>
      </div>
    </div>
  );
};

export default CarAvailabilityCard;