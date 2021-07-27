import React from "react";

import "./styles/FilterBar.scss";

const FilterBar = () => {
  return (
    <div id="filterbar">
      <div className="filterbar">
        <span className="filterbar__span">BikEEE: Items offered</span>
        <select className="filterbar__select">
          <option className="filterbar__select__option">Filter by</option>
          <option className="filterbar__select__option">Most Popular</option>
          <option className="filterbar__select__option">Least Popular</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
