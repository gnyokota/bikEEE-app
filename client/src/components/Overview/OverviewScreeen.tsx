import { FinalOverviewData } from "../../App";
import OverviewCard from "./OverviewCard";

import "./styles/Overview.scss";

type Props = {
  overviewData: FinalOverviewData[];
};

const OverviewScreeen = ({ overviewData }: Props) => {
  return (
    <div id="card-wrapper">
      <OverviewCard overviewData={overviewData} />
    </div>
  );
};

export default OverviewScreeen;
