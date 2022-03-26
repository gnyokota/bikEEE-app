import {getJsonData} from "../bikeOverviewData";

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
    throw new Error((error as Error).message);
  }
};

export const getSortedByFrequency = async () => {
  try {
    let filteredData: FinalOverviewData[] = [];

    const models = [
      "ec5",
      "et9",
      "beryll",
      "juna",
      "dirtdrifter",
      "velossi",
      "mandara",
    ];

    for (let i = 0; i < models.length; i++) {
      filteredData.push((await filterByModel(models[i])).slice(-1)[0]);
    }

    const sortedData = filteredData?.sort((a, b) =>
      a.advertisedFrequency > b.advertisedFrequency ? -1 : 1
    );

    return sortedData;
  } catch (error) {
    throw new Error((error as Error).message);
  }
};
