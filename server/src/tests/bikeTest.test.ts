import request from "supertest";

import app from "../index";

describe("Overview service", () => {
  it("Should get back all overviews", async () => {
    const response = await request(app).get("/api/v1/overviews");

    expect(response.status).toBe(200);
    expect(response.body.length).toBe(14);
    expect(response.body[0]).toHaveProperty("ID");
    expect(response.body[0]).toHaveProperty("Model");
    expect(response.body[0]).toHaveProperty("UserID");
  });

  it("Should not get back all overviews with the wrong endpoint", async () => {
    const response = await request(app).get("/");
    expect(response.status).toBe(404);
  });
});
