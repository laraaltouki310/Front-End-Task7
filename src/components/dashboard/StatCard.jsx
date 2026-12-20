const StatCard = ({ title, amount, delta, isPositive, compareText, lastWeekLabel, lastWeekValue }) => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-gray-500 font-medium">{title}</span>
        <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">Today</span>
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-2xl font-bold text-gray-900">{amount}</span>
        <span className={`text-xs font-medium ${isPositive ? "text-green-500" : "text-red-500"}`}>
          {delta}
        </span>
      </div>
      <p className="text-xs text-gray-400 mt-2">{compareText}</p>
      <div className="flex justify-between text-xs text-gray-500 mt-2 pt-2 border-t">
        <span>{lastWeekLabel}</span>
        <span className="font-medium text-gray-700">{lastWeekValue}</span>
      </div>
    </div>
  );
};

export default StatCard;