import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "May", current: 180, last: 140 },
  { month: "Jun", current: 260, last: 210 },
  { month: "Jul", current: 150, last: 170 },
  { month: "Aug", current: 270, last: 190 },
  { month: "Sep", current: 220, last: 200 },
  { month: "Oct", current: 280, last: 180 },
];

const EarningSummaryChart = () => {
  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm min-w-0">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-4">
        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <h2 className="text-sm font-semibold text-gray-800">
            Earning Summary
          </h2>
          <span className="text-xs text-gray-400">Mar 2022 - Oct 2022 ⌄</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#0066FF]" /> Last 6 months
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-gray-300" /> Same period
            last year
          </span>
        </div>
      </div>
      <div className="h-52 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0066FF" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#0066FF" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f0f0f0"
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(v) => `$${v}k`}
              tick={{ fontSize: 12, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="current"
              stroke="#0066FF"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorBlue)"
            />
            <Area
              type="monotone"
              dataKey="last"
              stroke="#cbd5e1"
              strokeWidth={2}
              strokeDasharray="5 5"
              fill="none"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EarningSummaryChart;