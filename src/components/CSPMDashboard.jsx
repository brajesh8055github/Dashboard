import React, { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { X } from "lucide-react";

const COLORS = ["#3b82f6", "#ef4444", "#f59e0b", "#22c55e", "#10b981"];

export default function CSPMDashboard({ searchQuery }) {
  const [widgets, setWidgets] = useState([
    {
      title: "Cloud Accounts",
      total: 2,
      data: [
        { name: "Connected", value: 2 },
        { name: "Not Connected", value: 2 },
      ],
    },
    {
      title: "Cloud Account Risk Assessment",
      total: 9659,
      data: [
        { name: "Failed", value: 1689 },
        { name: "Warning", value: 681 },
        { name: "Not available", value: 36 },
        { name: "Passed", value: 7253 },
      ],
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formTitle, setFormTitle] = useState("");
  const [formData, setFormData] = useState([{ name: "", value: "" }]);

  const filteredWidgets = widgets.filter((widget) =>
    widget.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRemoveWidget = (index) => {
    setWidgets(widgets.filter((_, i) => i !== index));
  };

  const handleAddField = () => {
    setFormData([...formData, { name: "", value: "" }]);
  };

  const handleChange = (index, field, value) => {
    const newData = [...formData];
    newData[index][field] = field === "value" ? Number(value) : value;
    setFormData(newData);
  };

  const handleSubmit = () => {
    const total = formData.reduce((acc, item) => acc + (item.value || 0), 0);
    setWidgets([...widgets, { title: formTitle, total, data: formData }]);
    setFormTitle("");
    setFormData([{ name: "", value: "" }]);
    setShowForm(false);
  };

  return (
    <div className={`p-4 ${showForm ? "overflow-hidden h-screen" : ""}`}>
      <h2 className="font-semibold text-gray-800 mb-3">
        CSPM Executive Dashboard
      </h2>

      {!showForm && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredWidgets.length === 0 ? (
            <p className="text-center col-span-full text-gray-500">
              No widget found
            </p>
          ) : (
            filteredWidgets.map((widget, idx) => (
              <div
                key={idx}
                className="relative bg-white shadow rounded-2xl p-4"
              >
                <button
                  onClick={() => handleRemoveWidget(idx)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                >
                  <X size={18} />
                </button>

                <h3 className="text-sm font-semibold mb-2">{widget.title}</h3>

                <div className="h-48">
                  {widget.data && widget.data.length > 0 ? (
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={widget.data}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={40}
                          outerRadius={60}
                          paddingAngle={2}
                        >
                          {widget.data.map((entry, index) => (
                            <Cell
                              key={index}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-gray-500 text-center">
                      No graph data available
                    </p>
                  )}
                </div>

                <p className="text-center text-sm font-medium">
                  {widget.total} Total
                </p>
              </div>
            ))
          )}

          <div className="bg-white shadow rounded-2xl flex items-center justify-center">
            <button
              onClick={() => setShowForm(true)}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm hover:bg-gray-100"
            >
              + Add Widget
            </button>
          </div>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Add Widget</h3>
            <input
              type="text"
              placeholder="Widget Title"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              className="border w-full px-3 py-2 rounded mb-3"
            />

            {formData.map((item, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Label"
                  value={item.name}
                  onChange={(e) => handleChange(index, "name", e.target.value)}
                  className="border px-2 py-1 rounded w-1/2"
                />
                <input
                  type="number"
                  placeholder="Value"
                  value={item.value}
                  onChange={(e) =>
                    handleChange(index, "value", e.target.value)
                  }
                  className="border px-2 py-1 rounded w-1/2"
                />
              </div>
            ))}

            <button
              onClick={handleAddField}
              className="text-blue-600 text-sm mb-3"
            >
              + Add Field
            </button>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-sm border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
