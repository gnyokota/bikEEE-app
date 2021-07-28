import csvtojson from "csvtojson";
import path from "path";

export type OverviewData = {
  ID: number;
  Make: string;
  Model: string;
  Price: number;
  UserID: number;
  Date: Date;
};

export const getJsonData = async () => {
  const jsonOverviewData = await csvtojson()
    .fromFile(path.resolve(__dirname, `overviewData.csv`))
    .then((json) => {
      return json;
    });
  return jsonOverviewData;
};
