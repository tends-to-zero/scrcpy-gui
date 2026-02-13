import React from "react";

const Option = ({ id, label, flag, description, enabled, onToggle, type = 'toggle', value, options }) => {
  if (type === 'select' || type === 'dropdown') {
    return (
      <div className="flex flex-col gap-2 p-4 bg-sidebar-background rounded-lg border border-gray-700 hover:border-blue-500 transition">
        <div>
          <h1 className="font-semibold text-white">{label}</h1>
          <p className="text-xs mt-1 text-gray-500">{description}</p>
        </div>
        
        <select
          value={value || ''}
          onChange={(e) => onToggle(id, e.target.value)}
          className="px-3 py-2 bg-foreground border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition cursor-pointer hover:border-gray-500"
        >
          {options && options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-foreground text-white">
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-3 p-4 bg-sidebar-background rounded-lg border border-gray-700 hover:border-blue-500 transition">
      
      {/* Text section */}
      <div className="flex-1">
        <h1 className="font-semibold text-white">{label}</h1>
        <p className="text-sm mt-0.5 text-text-secondary">{flag}</p>
        <p className="text-xs mt-1 text-gray-500">{description}</p>
      </div>

      {/* Toggle Switch */}
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          className="sr-only"
          checked={enabled}
          onChange={() => onToggle(id)}
        />

        <div
          className={`w-14 h-8 flex items-center rounded-full p-1 transition duration-300
            ${enabled ? "bg-primary" : "bg-gray-600"}`}
        >
          <div
            className={`bg-white w-6 h-6 rounded-full shadow transform transition duration-300
              ${enabled ? "translate-x-6" : ""}`}
          />
        </div>
      </label>

    </div>
  );
};

export default Option;
