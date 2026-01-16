import React from "react";

export default function DateFilter({ startDate, endDate, onDateChange }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <input
        type="date"
        value={startDate}
        onChange={(e) => onDateChange("startDate", e.target.value)}
        className="border p-2 rounded text-sm w-full sm:w-auto focus:ring-2 focus:ring-blue-500 outline-none"
        aria-label="Start Date"
      />
      <input
        type="date"
        value={endDate}
        onChange={(e) => onDateChange("endDate", e.target.value)}
        className="border p-2 rounded text-sm w-full sm:w-auto focus:ring-2 focus:ring-blue-500 outline-none"
        aria-label="End Date"
      />
    </div>
  );
}
