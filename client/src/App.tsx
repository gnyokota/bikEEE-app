import {useState, useEffect} from "react";
import Header from "./components/Header";

import Navbar from "./components/Navbar";
import OverviewScreeen from "./components/Overview/OverviewScreeen";

import "./Styles.scss";

export type FinalOverviewData = {
  Make: string;
  Model: string;
  advertisedFrequency: number;
  averagePrice: number;
};

const App = () => {
  const [overviewData, setOverviewData] = useState<FinalOverviewData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fecthOverviewData = async () => {
    try {
      const response = await fetch("http://localhost:5050/api/v1/overviews");
      const fectchedData = await response.json();
      setIsLoading(false);
      setOverviewData(fectchedData);
    } catch (error) {
      console.log((error as Error).message);
    }
  };

  useEffect(() => {
    fecthOverviewData();
  }, []);

  return (
    <div className="App">
      <Navbar />
      <Header />
      {isLoading ? (
        <h3 className="loading-text">Loading data...</h3>
      ) : (
        <OverviewScreeen fecthedOverviewData={overviewData} />
      )}
    </div>
  );
};

export default App;
