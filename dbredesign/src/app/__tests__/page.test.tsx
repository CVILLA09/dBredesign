import { render, screen } from "@testing-library/react";
import Home from "../page";

describe("Home landing", () => {
  it("renders hero copy and CTA", () => {
    render(<Home />);
    expect(
      screen.getByText(/Construction Expertise in Los Cabos/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/View Projects/i)).toBeInTheDocument();
  });

  it("lists featured projects", () => {
    render(<Home />);
    expect(screen.getByText("Casa Parota")).toBeInTheDocument();
    expect(screen.getByText("Villa Azul")).toBeInTheDocument();
  });
});
