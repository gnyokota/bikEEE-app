import { render, screen } from "@testing-library/react";
import Header from "../Header";
import Navbar from "../Navbar";
import OverviewCard from "../Overview/OverviewCard";
import OverviewScreeen from "../Overview/OverviewScreeen";

const item = { Make: "Gudereit", Model: "EC 5", advertisedFrequency: 3, averagePrice: 750 };

describe("components", () => {
  it("Header renders titles", () => {
    render(<Header />);
    expect(screen.getByText("BikEEE: Items offered")).toBeInTheDocument();
    expect(screen.getByText("BikEEE most frequently advertised")).toBeInTheDocument();
  });

  it("Navbar renders logo and buttons", () => {
    render(<Navbar />);
    expect(screen.getByAltText("kleinanzeigen-logo")).toBeInTheDocument();
    expect(screen.getByText("Register")).toBeInTheDocument();
    expect(screen.getByText("Login")).toBeInTheDocument();
  });

  it("OverviewCard shows loading when empty", () => {
    render(<OverviewCard fecthedOverviewData={[]} />);
    expect(screen.getByText("Loading data...")).toBeInTheDocument();
  });

  it("OverviewCard renders item details", () => {
    render(<OverviewCard fecthedOverviewData={[item]} />);
    expect(screen.getByText("Manufacturer: Gudereit")).toBeInTheDocument();
    expect(screen.getByText("Average Price when Advertised: $750.00")).toBeInTheDocument();
    expect(screen.getByAltText("bikee-model")).toHaveAttribute("src", "/img/EC 5.jpeg");
  });

  it("OverviewScreeen wraps cards", () => {
    const { container } = render(<OverviewScreeen fecthedOverviewData={[item]} />);
    expect(container.querySelector("#card-wrapper")).not.toBeNull();
    expect(screen.getByText("Bike Model: EC 5")).toBeInTheDocument();
  });
});
