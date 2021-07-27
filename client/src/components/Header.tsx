import React from "react";

import "./styles/Header.scss";

const Header = () => {
  return (
    <div id="header">
      <div className="header">
        <span className="header__span">BikEEE: Items offered</span>
        <span className="header__span">BikEEE most frequently advertised</span>
      </div>
    </div>
  );
};

export default Header;
