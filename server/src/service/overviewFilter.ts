import { getJsonData } from "../bikeOverviewData";

export type FinalOverviewData = {
  Make: string;
  Model: string;
  advertisedFrequency: number;
  averagePrice: number;
};

const filterByModel = async (model: string) => {
  try {
    const responseData = await getJsonData();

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

    return finalData;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getSortedByFrequency = async () => {
  try {
    let filteredData: FinalOverviewData[] = [];

    filteredData.push((await filterByModel("ec5")).slice(-1)[0]);
    filteredData.push((await filterByModel("et9")).slice(-1)[0]);
    filteredData.push((await filterByModel("beryll")).slice(-1)[0]);
    filteredData.push((await filterByModel("juna")).slice(-1)[0]);
    filteredData.push((await filterByModel("dirtdrifter")).slice(-1)[0]);
    filteredData.push((await filterByModel("velossi")).slice(-1)[0]);
    filteredData.push((await filterByModel("mandara")).slice(-1)[0]);
    // filterOverviewData("et9");
    // filterOverviewData("beryll");
    // filterOverviewData("juna");
    // filterOverviewData("dirtdrifter");
    // filterOverviewData("velossi");
    // filterOverviewData("mandara");

    const sortedData = filteredData?.sort((a, b) =>
      a.advertisedFrequency < b.advertisedFrequency ? 1 : -1
    );

    return sortedData;
  } catch (error) {
    throw new Error(error.message);
  }
};
