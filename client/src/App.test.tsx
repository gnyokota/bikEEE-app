import { render, screen } from "@testing-library/react";
import App from "./App";

const sample = [
  { Make: "Gudereit", Model: "EC 5", advertisedFrequency: 9, averagePrice: 800 },
  { Make: "Diamant", Model: "BERYLL", advertisedFrequency: 5, averagePrice: 2100.5 },
  { Make: "Diamant", Model: "JUNA", advertisedFrequency: 4, averagePrice: 1100 },
  { Make: "Other", Model: "ET 9", advertisedFrequency: 1, averagePrice: 100 },
];

describe("App", () => {
  afterEach(() => vi.restoreAllMocks());

  it("shows loading text, then the top 3 cards", async () => {
    (globalThis as any).fetch = vi.fn().mockResolvedValue({ json: async () => sample });
    render(<App />);
    expect(screen.getByText("Loading data...")).toBeInTheDocument();
    expect(await screen.findByText("Bike Model: EC 5")).toBeInTheDocument();
    expect(screen.getByText("Bike Model: BERYLL")).toBeInTheDocument();
    expect(screen.getByText("Bike Model: JUNA")).toBeInTheDocument();
    expect(screen.queryByText("Bike Model: ET 9")).not.toBeInTheDocument();
    expect(screen.getByText(/\$2100\.50/)).toBeInTheDocument();
    expect(screen.getByText("Frequency in Advertising: 9")).toBeInTheDocument();
  });

  it("calls the overviews endpoint", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ json: async () => sample });
    (globalThis as any).fetch = fetchMock;
    render(<App />);
    await screen.findByText("Bike Model: EC 5");
    expect(fetchMock).toHaveBeenCalledWith("http://localhost:5050/api/v1/overviews");
  });

  it("keeps showing loading text when the request fails", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    (globalThis as any).fetch = vi.fn().mockRejectedValue(new Error("down"));
    render(<App />);
    await screen.findByText("Loading data...");
    expect(screen.queryByText(/Bike Model/)).not.toBeInTheDocument();
  });
});
