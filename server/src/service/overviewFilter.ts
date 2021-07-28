import { getJsonData } from "../bikeOverviewData";

export type FinalOverviewData = {
  Make: string;
  Model: string;
  advertisedFrequency: number;
  averagePrice: number;
};

export const getSortedByFrequency = async () => {
  try {
    const responseData = await getJsonData();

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

    return sortedData;
  } catch (error) {
    throw new Error(error.message);
  }
};
