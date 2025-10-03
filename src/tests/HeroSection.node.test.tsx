// __tests__/Pizza.test.jsx
import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import HeroSection from "../components/HeroSection";

test("text in the search value", async () => {
  const value = "كلمة";
  const searchmock = vi.fn()

  render(
    <HeroSection
      searchValue={value}
      setSearchValue={searchmock}
    />
  );

  const result = screen.getByRole("textbox");

  expect(result).toHaveValue(value);
});
