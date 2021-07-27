import csvtojson from "csvtojson";
import fs from "fs";
import fastcsv from "fast-csv";

type Data = {
  ID: number;
  Make: string;
  Model: string;
  Price: number;
  UserID: number;
  Date: Date;
};

let csvData: Data[] = [];
let stream = fs.createReadStream("./overviewData.csv");

export const migrateData = () => {
  let csvStream = fastcsv
    .parse()
    .on("data", (data) => {
      csvData.push({
        ID: data[0],
        Make: data[1],
        Model: data[2],
        Price: data[3],
        UserID: data[4],
        Date: data[5],
      });
    })
    .on("end", () => {
      csvData.shift();
      console.log(csvData);
    });

  return csvStream;
};
