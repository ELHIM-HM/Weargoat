import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faPlus } from "@fortawesome/free-solid-svg-icons";

const SelectDropdown = ({ label, active, setActive, options, value, onSelect, isAdding, setIsAdding, field }) => {
  return (
    <div className="mb-4 relative">
      <label className="block text-sm font-medium mb-1">{label}</label>
      <button
        className="w-full border border-gray-300 rounded-lg p-2 text-left flex items-center justify-between"
        onClick={() => {
          setActive(!active);
        }}
      >
        {value || `Select ${label}`}
        <FontAwesomeIcon icon={faAngleDown} />
      </button>
      {active && (
        <div className="absolute bg-white border border-gray-300 rounded-lg mt-1 w-3/4 z-10">
          {options.map((option) => (
            <p
              key={option}
              className="p-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => onSelect(option)}
            >
              {option}
            </p>
          ))}
          <div className="p-2">
            {isAdding ? (
              <input
                type="text"
                placeholder={`New ${label}`}
                className="w-full border border-gray-300 rounded-lg p-2 mb-2"
                onChange={(e) => {
                  setIsAdding(true);
                  onSelect(e.target.value);
                }}
              />
            ) : (
              <button
                className="w-full border border-gray-300 rounded-lg p-2 flex items-center justify-center text-gray-500"
                onClick={() => setIsAdding(true)}
              >
                <FontAwesomeIcon icon={faPlus} className="mr-2" />
                Add New {label}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectDropdown;
