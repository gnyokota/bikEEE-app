import { FinalOverviewData } from "../../App";
import OverviewCard from "./OverviewCard";

import "./styles/Overview.scss";

type Props = {
  fecthedOverviewData: FinalOverviewData[];
};

const OverviewScreeen = ({ fecthedOverviewData }: Props) => {
  return (
    <div id="card-wrapper">
      <OverviewCard fecthedOverviewData={fecthedOverviewData} />
    </div>
  );
};

export default OverviewScreeen;
