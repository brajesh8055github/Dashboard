import React, { useState } from "react";
import { X } from "lucide-react"; 
import StackedBar from "./StackedBar";

export default function RegistryScan({ searchQuery }) {
  const initialWidgets = [
    {
      title: "Image Risk Assessment",
      total: 165,
      data: [
        { label: "Developer", value: 150, color: "#3b82f6" },
        { label: "HR", value: 10, color: "#f59e0b" },
        { label: "Accounts", value: 5, color: "#10b981" },
      ],
    },
    {
      title: "Image Security Issues",
      total: 4,
      data: [
        { label: "Critical", value: 2, color: "#dc2626" },
        { label: "High", value: 2, color: "#f97316" },
      ],
    },
  ];

  const [widgets, setWidgets] = useState(initialWidgets);
  const [showForm, setShowForm] = useState(false);
  const [formTitle, setFormTitle] = useState("");
  const [formData, setFormData] = useState([{ label: "", value: "", color: "" }]);

 
  const filteredWidgets = widgets.filter((widget) =>
    widget.title.toLowerCase().includes(searchQuery?.toLowerCase() || "")
  );

  const handleRemoveWidget = (index) => {
    setWidgets(widgets.filter((_, i) => i !== index));
  };

  const handleAddField = () => {
    setFormData([...formData, { label: "", value: "", color: "" }]);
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
    setFormData([{ label: "", value: "", color: "" }]);
    setShowForm(false);
  };

  return (
    <div className="m-6">
      <h2 className="font-semibold text-gray-800 mb-3">Registry Scan</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredWidgets.map((widget, idx) => (
          <div key={idx} className="relative bg-white rounded-2xl shadow p-4">
            <button
              onClick={() => handleRemoveWidget(idx)}
              className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
            >
              <X size={18} />
            </button>

            <StackedBar
              title={widget.title}
              total={widget.total}
              data={widget.data}
            />
          </div>
        ))}

        {filteredWidgets.length === 0 && (
          <p className="text-gray-500 col-span-full text-center">
            No widgets found
          </p>
        )}

        <div className="bg-white rounded-2xl shadow flex items-center justify-center p-6">
          <button
            onClick={() => setShowForm(true)}
            className="border border-gray-300 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 w-full"
          >
            + Add Widget
          </button>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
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
              <div key={index} className="flex flex-col gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Label"
                  value={item.label}
                  onChange={(e) => handleChange(index, "label", e.target.value)}
                  className="border px-2 py-1 rounded"
                />
                <input
                  type="number"
                  placeholder="Value"
                  value={item.value}
                  onChange={(e) => handleChange(index, "value", e.target.value)}
                  className="border px-2 py-1 rounded"
                />
                <input
                  type="text"
                  placeholder="Color (e.g. #3b82f6)"
                  value={item.color}
                  onChange={(e) => handleChange(index, "color", e.target.value)}
                  className="border px-2 py-1 rounded"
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
