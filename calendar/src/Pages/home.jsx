import React from "react";

function buildMonth(year, month) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startPad = (first.getDay() + 6) % 7; // Monday=0
  const days = last.getDate();

  const cells = [];
  for (let i = 0; i < startPad; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export default function HomePage() {
  const today = new Date();
  const y = today.getFullYear();
  const m = today.getMonth();
  const d = today.getDate();

  const cells = buildMonth(y, m);
  const monthName = today.toLocaleString(undefined, { month: "long" });

  return (
    <div className="min-h-screen grid place-items-center bg-pink-200">
      <div className="bg-white w-60 rounded-lg shadow-xl p-4 font-sans">
        {/* Header */}
        <div className="flex items-baseline justify-between mb-2">
          <div className="flex items-baseline font-bold">
            <span className="text-3xl leading-none">{m + 1}</span>
            <span className="ml-2">{monthName.slice(0, 3)}.</span>
          </div>
          <div className="text-sm font-semibold text-gray-600">{y}</div>
        </div>

        {/* Weekdays */}
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-1">
          {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(w => (
            <div key={w}>{w}</div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map((val, i) => {
            const isToday = val === d;
            return (
              <div key={i} className="h-7 grid place-items-center">
                {val && (
                  <div
                    className={
                      isToday
                        ? "w-6 h-6 rounded-full grid place-items-center border-2 border-gray-900 font-semibold"
                        : "text-sm"
                    }
                  >
                    {val}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
