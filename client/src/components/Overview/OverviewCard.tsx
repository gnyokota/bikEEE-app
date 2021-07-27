import { useEffect, useState } from "react";

import { FinalOverviewData } from "./OverviewScreeen";

import "./styles/Overview.scss";

type Props = {
  sortedData: FinalOverviewData[];
};

const OverviewCard = ({ sortedData }: Props) => {
  const [finalData, setFinalData] = useState<FinalOverviewData[]>([]);

  useEffect(() => {
    setFinalData(sortedData);
  }, [sortedData]);

  return (
    <>
      {!finalData[0] ? (
        <h3 className="loading-text">Loading data...</h3>
      ) : (
        finalData.slice(0, 3).map((items) => (
          <div className="card" key={items.Model}>
            <h2 className="card__title">Bike Model: {items.Model}</h2>
            <img
              className="card__img"
              src={`/img/${items.Model}.jpeg`}
              alt="bikee-model"
            />
            <h3 className="card__subtitle">Manufacturer: {items.Make}</h3>
            <h3 className="card__subtitle">
              Average Price when Advertised: ${items.averagePrice.toFixed(2)}
            </h3>
            <h3 className="card__subtitle">
              Frequency in Advertising: {items.advertisedFrequency}
            </h3>
          </div>
        ))
      )}
    </>
  );
};

export default OverviewCard;
