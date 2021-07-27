import { Request, Response } from "express";

import { jsonOverviewData } from "../bikeOverviewData";

export type FinalOverviewData = {
  Make: string;
  Model: string;
  advertisedFrequency: number;
  averagePrice: number;
};

export const getAllOverviews = async (req: Request, res: Response) => {
  try {
    const responseData = await jsonOverviewData;
    let filteredData: FinalOverviewData[] = [];
    const filterOverviewData = (model: string) => {
      const filteredByModel = responseData?.filter((overview) => {
        return overview.Model.toLowerCase()
          .replace(/ /g, "")
          .replace(/-/g, "")
          .includes(model);
      });

      let totalPrice = 0;
      const finalData: FinalOverviewData[] = filteredByModel.map((item) => {
        totalPrice += +item.Price;
        return {
          Make: item.Make,
          Model: item.Model.toUpperCase().replace(/-/g, " "),
          advertisedFrequency: filteredByModel.length,
          averagePrice: totalPrice / filteredByModel.length,
        };
      });

      filteredData.push(finalData.slice(-1)[0]);
      return filteredData;
    };

    filterOverviewData("ec5");
    filterOverviewData("et9");
    filterOverviewData("beryll");
    filterOverviewData("juna");
    filterOverviewData("dirtdrifter");
    filterOverviewData("velossi");
    filterOverviewData("mandara");

    const sortedData = filteredData?.sort((a, b) =>
      a.advertisedFrequency < b.advertisedFrequency ? 1 : -1
    );

    res.json(sortedData);
  } catch (error) {
    res.status(404).json({ msg: "No items found" });
  }
};
