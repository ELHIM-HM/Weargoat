import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";

const Accordion = ({
  title,
  children,
  isOpen = false,
  onToggle,
  setMobileOpen = () => {},
  id = "",
}) => {
  const onClickButton = () => {
    onToggle();
    setMobileOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  return (
    <div className="border-b border-gray-200">
      <button
        className="w-full text-left px-4 py-4 text-gray-800 font font-semibold flex justify-between items-center focus:outline-none"
        onClick={onClickButton}
      >
        <span>{title}</span>
        <FontAwesomeIcon
          icon={isOpen ? faChevronUp : faChevronDown}
          className="w-4 h-4"
        />
      </button>

      {isOpen && <div className="px-4 py-2">{children}</div>}
    </div>
  );
};

export default Accordion;
