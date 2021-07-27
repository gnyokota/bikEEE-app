import { useState, useEffect } from "react";

import FilterBar from "./components/FilterBar";
import Navbar from "./components/Navbar";
import OverviewScreeen from "./components/Overview/OverviewScreeen";

import "./Styles.scss";

export type OverviewData = {
  ID: number;
  Make: string;
  Model: string;
  Price: number;
  UserID: number;
  Date: Date;
};

const App = () => {
  const [overviewData, setOverviewData] = useState<OverviewData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fecthOverviewData = async () => {
    try {
      const response = await fetch("http://localhost:5050/api/v1/overviews");
      const fectchedData = await response.json();
      setIsLoading(false);
      setOverviewData(fectchedData);
    } catch (error) {
      throw new Error(error.message);
    }
  };

  useEffect(() => {
    fecthOverviewData();
  }, []);
  return (
    <div className="App">
      <Navbar />
      <FilterBar />
      {isLoading ? (
        <h3 className="loading-text">Loading data...</h3>
      ) : (
        <OverviewScreeen overviewData={overviewData} />
      )}
    </div>
  );
};

export default App;
