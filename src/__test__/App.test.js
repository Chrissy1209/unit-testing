import { render, screen } from "@testing-library/react";
import App from "../App";

describe("App Component", () => {
  test("rendering", () => {
    render(<App />);
    const appElement = screen.getByText('Learn React');
    expect(appElement).toBeInTheDocument();
  });
});
