import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Total Hired", value: 54, color: "#0066FF" },
  { name: "Total Canceled", value: 20, color: "#22C55E" },
  { name: "Total Pending", value: 26, color: "#FF2E2E" },
];

const HireCancelChart = () => {
  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm min-w-0">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-gray-500 font-medium">Hire vs Cancel</span>
        <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">
          Today
        </span>
      </div>
      <div className="h-44 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={50}
              outerRadius={70}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, idx) => (
                <Cell key={idx} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-2 mt-2 text-xs">
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0066FF]" /> Total Hired
          </span>
          <span className="font-semibold">
            54% <span className="text-green-500">↑</span>
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" /> Total Canceled
          </span>
          <span className="font-semibold">
            20% <span className="text-green-500">↑</span>
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF2E2E]" /> Total Pending
          </span>
          <span className="font-semibold">
            26% <span className="text-red-500">↓</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default HireCancelChart;