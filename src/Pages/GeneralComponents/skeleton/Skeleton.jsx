// Skeleton.js
import React from "react";

const Skeleton = ({
  width = "100%",
  height = "20px",
  borderRadius = "4px",
  margin = "8px 0",
}) => {
  return (
    <div
      className="bg-gray-300 animate-pulse "
      style={{ width, height, borderRadius, margin }}
    ></div>
  );
};

export default Skeleton;
