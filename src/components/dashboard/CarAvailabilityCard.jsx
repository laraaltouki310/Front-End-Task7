import { Car, Calendar, Clock } from "lucide-react";

const CarAvailabilityCard = () => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-800 mb-4">Car Availablity</h2>
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 border rounded-lg px-3 py-2 text-sm text-gray-500 flex-1 min-w-[150px]">
          <Car size={16} /> <span>Car number</span>
        </div>
        <div className="flex items-center gap-2 border rounded-lg px-3 py-2 text-sm text-gray-600">
          <Calendar size={16} /> <span>Nov 20, 2022</span>
        </div>
        <div className="flex items-center gap-2 border rounded-lg px-3 py-2 text-sm text-gray-600">
          <Clock size={16} /> <span>10 AM</span>
        </div>
        <button className="bg-[#0066FF] hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium">
          Check
        </button>
      </div>
    </div>
  );
};

export default CarAvailabilityCard;