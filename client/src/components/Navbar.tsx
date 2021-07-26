import React from "react";

import logo from "../img/bucket-policy-public.png";

import "./styles/Navbar.scss";

const Navbar = () => {
  return (
    <div id="navbar">
      <div className="navbar">
        <div className="navbar__logo">
          <img
            className="navbar__logo__img"
            src={logo}
            alt="kleinanzeigen-logo"
          />
          <span className="navbar__logo__span">Kostenlos. Einfach. Lokal</span>
        </div>
        <ul className="navbar__list">
          <li className="navbar__list__item">
            <button className="btn__secondary">Registrieren</button>
          </li>
          <li className="navbar__list__item">
            <span>oder</span>
          </li>
          <li className="navbar__list__item">
            <button className="btn__primary">
              <i className="far fa-user"></i>EinLoggen
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
