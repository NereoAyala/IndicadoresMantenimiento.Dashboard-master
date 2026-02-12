import React from "react";
import './ProgressBar.css';

const ProgressBar = ({ porcentaje, color }) => {
  return (
    <div className="progress-container">
      <div
        className="progress-fill"
        style={{ width: `${porcentaje}%`, backgroundColor: `${color}` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
