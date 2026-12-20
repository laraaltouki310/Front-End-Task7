import { SlidersHorizontal } from "lucide-react";

const rows = [
  { no: "01", carNo: "6465", driver: "Alex Noman", status: "Completed", dot: "bg-green-500", earning: "$ 35.44", avatar: "https://i.pravatar.cc/40?img=11" },
  { no: "02", carNo: "5665", driver: "Razib Rahman", status: "Pending", dot: "bg-blue-500", earning: "$ 0.00", avatar: "https://i.pravatar.cc/40?img=12" },
  { no: "03", carNo: "1755", driver: "Luke Norton", status: "In route", dot: "bg-red-500", earning: "$ 23.50", avatar: "https://i.pravatar.cc/40?img=13" },
];

const LiveCarStatusTable = () => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-sm font-semibold text-gray-800">Live Car Status</h2>
        <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-800">
          <SlidersHorizontal size={14} /> Filter
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-xs text-gray-400 border-b">
              <th className="py-2 font-normal">No.</th>
              <th className="py-2 font-normal">Car no.</th>
              <th className="py-2 font-normal">Driver</th>
              <th className="py-2 font-normal">Status</th>
              <th className="py-2 font-normal">Earning</th>
              <th className="py-2 font-normal text-right" />
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((row) => (
              <tr key={row.no} className="text-gray-700">
                <td className="py-3">{row.no}</td>
                <td className="py-3">
                  <span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium">{row.carNo}</span>
                </td>
                <td className="py-3 flex items-center gap-2">
                  <img src={row.avatar} alt={row.driver} className="w-7 h-7 rounded-full" />
                  <span>{row.driver}</span>
                </td>
                <td className="py-3">
                  <span className="flex items-center gap-2 text-xs">
                    <span className={`w-2.5 h-2.5 rounded-full ${row.dot}`} />
                    {row.status}
                  </span>
                </td>
                <td className="py-3">{row.earning}</td>
                <td className="py-3 text-right">
                  <button className="bg-[#0066FF] text-white text-xs px-4 py-1.5 rounded-md">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LiveCarStatusTable;