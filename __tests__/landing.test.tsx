import { render, screen } from "@testing-library/react";
import Page from "../app/page";

test("renders ThreadSpark hero and waitlist", () => {
  render(<Page />);
  expect(screen.getByText(/ThreadSpark/i)).toBeInTheDocument();
  expect(screen.getByText(/Grow faster on/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Get early access/i })).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/you@creator.com/i)).toBeInTheDocument();
});
