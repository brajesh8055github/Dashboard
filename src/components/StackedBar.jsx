import React from "react";

export default function StackedBar({ title, total, data }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h3 className="font-medium text-gray-700 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 mb-2">
        <span className="font-semibold">{total}</span> Total
      </p>

      <div className="w-full h-2 flex rounded-full overflow-hidden">
        {data.map((item, index) => (
          <div
            key={index}
            className="h-full"
            style={{
              width: `${(item.value / total) * 100}%`,
              backgroundColor: item.color,
            }}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-4 mt-3 text-sm">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: item.color }}
            ></span>
            <span className="text-gray-600">
              {item.label} ({item.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
