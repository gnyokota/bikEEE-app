import request from "supertest";

import app from "../index";

type FinalOverviewData = {
  Make: string;
  Model: string;
  advertisedFrequency: number;
  averagePrice: number;
};

describe("Overview service", () => {
  it("Should get back all overviews", async () => {
    const response = await request(app).get("/api/v1/overviews");

    expect(response.status).toBe(200);
    expect(response.body.length).toBe(7);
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

    expect(sum).toBe(14);
  });

  it("The overviews should be sorted by frequency  ", async () => {
    const response = await request(app).get("/api/v1/overviews");
    expect(response.status).toBe(200);
    expect(response.body[0].advertisedFrequency).toBeGreaterThan(
      response.body[1].advertisedFrequency
    );

    expect(response.body[1].advertisedFrequency).toBeGreaterThan(
      response.body[2].advertisedFrequency
    );

    expect(
      response.body[response.body.length - 2].advertisedFrequency
    ).toBeLessThan(response.body[0].advertisedFrequency);

    expect(
      response.body[response.body.length - 1].advertisedFrequency
    ).toBeLessThan(response.body[0].advertisedFrequency);
  });
});
