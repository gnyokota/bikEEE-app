import React from "react";

import "./styles/FilterBar.scss";

const FilterBar = () => {
  return (
    <div id="filterbar">
      <div className="filterbar">
        <span className="filterbar__span">BikEEE: Items offered</span>
        <span className="filterbar__span">
          BikEEE most frequently advertised
        </span>
      </div>
    </div>
  );
};

export default FilterBar;
