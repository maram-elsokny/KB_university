import { render, screen } from "@testing-library/react";
import { describe, test, expect, vi, Mock } from "vitest";
import { MemoryRouter } from "react-router-dom";
import QuestionsSection from "../components/QuestionsSection";
import { useQandAQuery } from "../api/queries"; // هنا import من نفس المسار

// نعمل mock للـ hook
vi.mock("../api/queries", () => ({
  useQandAQuery: vi.fn(),
}));

describe("QuestionsSection component", () => {
  test("renders matching questions when searchValue matches", () => {
    // cast لـ mock عشان TS تعرفه
    (useQandAQuery as unknown as Mock).mockReturnValue({
      data: [{ id: 1, question: "كلمة السر الخاصة بالنظام" }],
      isLoading: false,
    });

    render(
      <MemoryRouter>
        <QuestionsSection searchValue="كلمة" />
      </MemoryRouter>
    );

    expect(screen.getByText("كلمة السر الخاصة بالنظام")).toBeInTheDocument();
  });

  test("renders 'no results' when no questions match", () => {
    (useQandAQuery as unknown as Mock).mockReturnValue({
      data: [{ id: 1, question: "طريقة التسجيل" }],
      isLoading: false,
    });

    render(
      <MemoryRouter>
        <QuestionsSection searchValue="كلمة" />
      </MemoryRouter>
    );

    expect(screen.getByText("لا يوجد نتائج متطابقة !!")).toBeInTheDocument();
  });

  test("renders skeletons while loading", () => {
    (useQandAQuery as unknown as Mock).mockReturnValue({
      data: [],
      isLoading: true,
    });

    render(
      <MemoryRouter>
        <QuestionsSection searchValue="" />
      </MemoryRouter>
    );

    const skeletons = screen.getAllByRole("skeletons");
    expect(skeletons.length).toBeGreaterThan(0);
  });
});
