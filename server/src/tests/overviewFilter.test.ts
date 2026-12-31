import { getSortedByFrequency } from "../service/overviewFilter";
import { getJsonData } from "../bikeOverviewData";

describe("getSortedByFrequency", () => {
  it("returns one entry per known model", async () => {
    const data = await getSortedByFrequency();
    expect(data).toHaveLength(7);
    data.forEach((item) => expect(item).toBeDefined());
  });

  it("returns upper-cased models without dashes", async () => {
    const data = await getSortedByFrequency();
    data.forEach((item) => {
      expect(item.Model).toBe(item.Model.toUpperCase());
      expect(item.Model).not.toContain("-");
    });
  });

  it("has a positive numeric average price and frequency", async () => {
    const data = await getSortedByFrequency();
    data.forEach((item) => {
      expect(typeof item.averagePrice).toBe("number");
      expect(Number.isFinite(item.averagePrice)).toBe(true);
      expect(item.averagePrice).toBeGreaterThan(0);
      expect(item.advertisedFrequency).toBeGreaterThan(0);
    });
  });

  it("computes the average price from the raw csv data", async () => {
    const raw = await getJsonData();
    const data = await getSortedByFrequency();
    const top = data[0];
    const rows = raw.filter(
      (r) =>
        r.Model.toLowerCase().replace(/ /g, "").replace(/-/g, "") ===
        top.Model.toLowerCase().replace(/ /g, "")
    );
    const avg = rows.reduce((s, r) => s + +r.Price, 0) / rows.length;
    expect(top.averagePrice).toBeCloseTo(avg, 5);
  });
});
