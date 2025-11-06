interface ProgressBarProps {
  currentHours: number;
  targetHours: number;
}

export function ProgressBar({ currentHours, targetHours }: ProgressBarProps) {
  const percentage = Math.min((currentHours / targetHours) * 100, 100);

  return (
    <div className="w-48">
      <div className="flex justify-between items-center text-sm mb-1">
        <span className="font-semibold text-gray-700">{currentHours}/{targetHours} hrs</span>
        <span className="text-gray-500">{Math.round(percentage)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-orange-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}