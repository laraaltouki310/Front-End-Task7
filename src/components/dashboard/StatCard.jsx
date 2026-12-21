const StatCard = ({
  title,
  amount,
  delta,
  isPositive,
  compareText,
  lastWeekLabel,
  lastWeekValue,
}) => {
  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm min-w-0">
      <div className="flex justify-between items-center gap-2 mb-3">
        <span className="text-xs sm:text-sm text-gray-500 font-medium truncate">
          {title}
        </span>
        <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded shrink-0">
          Today
        </span>
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xl sm:text-2xl font-bold text-gray-900">
          {amount}
        </span>
        <span
          className={`text-xs font-medium shrink-0 ${
            isPositive ? "text-green-500" : "text-red-500"
          }`}
        >
          {delta}
        </span>
      </div>
      <p className="text-xs text-gray-400 mt-2">{compareText}</p>
      <div className="flex justify-between items-center gap-2 text-xs text-gray-500 mt-2 pt-2 border-t">
        <span className="truncate">{lastWeekLabel}</span>
        <span className="font-medium text-gray-700 shrink-0">
          {lastWeekValue}
        </span>
      </div>
    </div>
  );
};

export default StatCard;