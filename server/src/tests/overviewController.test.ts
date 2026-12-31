import request from "supertest";
import app from "../index";
import * as service from "../service/overviewFilter";

describe("overview controller", () => {
  afterEach(() => jest.restoreAllMocks());

  it("responds 200 with json", async () => {
    const res = await request(app).get("/api/v1/overviews");
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toMatch(/json/);
  });

  it("responds 500 when the service fails", async () => {
    jest
      .spyOn(service, "getSortedByFrequency")
      .mockRejectedValue(new Error("boom"));
    const res = await request(app).get("/api/v1/overviews");
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ msg: "Internal server error" });
  });

  it("returns 404 for unknown api routes", async () => {
    const res = await request(app).get("/api/v1/unknown");
    expect(res.status).toBe(404);
  });

  it("sends CORS headers", async () => {
    const res = await request(app).get("/api/v1/overviews");
    expect(res.headers["access-control-allow-origin"]).toBe("*");
  });

  it("does not allow POST on overviews", async () => {
    const res = await request(app).post("/api/v1/overviews").send({});
    expect(res.status).toBe(404);
  });
});
