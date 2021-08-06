import request from "supertest";
import { getJsonData } from "../bikeOverviewData";

import app from "../index";

type FinalOverviewData = {
  Make: string;
  Model: string;
  advertisedFrequency: number;
  averagePrice: number;
};

const models = [
  "ec5",
  "et9",
  "beryll",
  "juna",
  "dirtdrifter",
  "velossi",
  "mandara",
];

describe("Overview service", () => {
  it("Should get back all overviews", async () => {
    const response = await request(app).get("/api/v1/overviews");

    expect(response.status).toBe(200);
    expect(response.body.length).toBe(models.length);
    expect(response.body[0]).toHaveProperty("Make");
    expect(response.body[0]).toHaveProperty("Model");
    expect(response.body[0]).toHaveProperty("advertisedFrequency");
    expect(response.body[0]).toHaveProperty("averagePrice");
  });

  it("Should not get back all overviews with the wrong endpoint", async () => {
    const response = await request(app).get("/");
    expect(response.status).toBe(404);
  });

  it("The overviews frequency need to match the number of inputed data ", async () => {
    const response = await request(app).get("/api/v1/overviews");
    expect(response.status).toBe(200);
    const overviewData = response.body;

    let sum = 0;
    overviewData.forEach((item: FinalOverviewData) => {
      sum += +item.advertisedFrequency;
    });

    const initialData = await getJsonData();

    expect(sum).toBe(initialData.length);
  });

  it("The overviews should be sorted by frequency  ", async () => {
    const response = await request(app).get("/api/v1/overviews");
    expect(response.status).toBe(200);

    for (let n = 0; n < response.body.length - 1; n++) {
      expect(response.body[n].advertisedFrequency).toBeGreaterThanOrEqual(
        response.body[n + 1].advertisedFrequency
      );
    }
  });
});
