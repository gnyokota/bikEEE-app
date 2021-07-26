import React from "react";

import FilterBar from "./components/FilterBar";
import Navbar from "./components/Navbar";

import "./Styles.scss";

function App() {
  return (
    <div className="App">
      <Navbar />
      <FilterBar />
    </div>
  );
}

export default App;
