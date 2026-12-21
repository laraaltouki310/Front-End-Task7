import { SlidersHorizontal } from "lucide-react";

const rows = [
  { no: "01", carNo: "6465", driver: "Alex Noman", status: "Completed", dot: "bg-green-500", earning: "$ 35.44", avatar: "https://i.pravatar.cc/40?img=11" },
  { no: "02", carNo: "5665", driver: "Razib Rahman", status: "Pending", dot: "bg-blue-500", earning: "$ 0.00", avatar: "https://i.pravatar.cc/40?img=12" },
  { no: "03", carNo: "1755", driver: "Luke Norton", status: "In route", dot: "bg-red-500", earning: "$ 23.50", avatar: "https://i.pravatar.cc/40?img=13" },
];

const LiveCarStatusTable = () => {
  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm min-w-0">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-sm font-semibold text-gray-800">Live Car Status</h2>
        <button
          type="button"
          className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-800"
        >
          <SlidersHorizontal size={14} /> Filter
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[540px]">
          <thead>
            <tr className="text-xs text-gray-400 border-b">
              <th className="py-2 pr-3 font-normal whitespace-nowrap">No.</th>
              <th className="py-2 px-3 font-normal whitespace-nowrap">Car no.</th>
              <th className="py-2 px-3 font-normal whitespace-nowrap">Driver</th>
              <th className="py-2 px-3 font-normal whitespace-nowrap">Status</th>
              <th className="py-2 px-3 font-normal whitespace-nowrap">Earning</th>
              <th className="py-2 pl-3 font-normal text-right whitespace-nowrap" />
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((row) => (
              <tr key={row.no} className="text-gray-700">
                <td className="py-3 pr-3 whitespace-nowrap">{row.no}</td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium">
                    {row.carNo}
                  </span>
                </td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <img
                      src={row.avatar}
                      alt={row.driver}
                      className="w-7 h-7 rounded-full shrink-0"
                    />
                    <span>{row.driver}</span>
                  </div>
                </td>
                <td className="py-3 px-3 whitespace-nowrap">
                  <span className="inline-flex items-center gap-2 text-xs">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${row.dot}`} />
                    {row.status}
                  </span>
                </td>
                <td className="py-3 px-3 whitespace-nowrap">{row.earning}</td>
                <td className="py-3 pl-3 text-right whitespace-nowrap">
                  <button
                    type="button"
                    className="bg-[#0066FF] text-white text-xs px-3.5 sm:px-4 py-1.5 rounded-md"
                  >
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