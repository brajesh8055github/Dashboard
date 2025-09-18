import React from "react";

export default function MenuBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-white shadow px-4 py-3 rounded-2xl mb-4">
      <h1 className="text-lg font-semibold">Dashboard</h1>

      <input
        type="text"
        placeholder="Search widgets..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="mt-2 md:mt-0 border px-3 py-2 rounded-lg w-full md:w-72"
      />
    </div>
  );
}
