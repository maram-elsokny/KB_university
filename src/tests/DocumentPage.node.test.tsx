import { render, screen, fireEvent } from "@testing-library/react";
import { describe, test, expect, vi, Mock } from "vitest";
import { MemoryRouter } from "react-router-dom";
import DocumentPage from "../pages/DocumentPage";
import { useQandAQuery } from "../api/queries";
import { useParams } from "react-router-dom";

// نعمل mock للـ hook
vi.mock("../api/queries", () => ({
  useQandAQuery: vi.fn(),
}));

// نعمل mock لـ useParams
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useParams: vi.fn(),
  };
});

describe("DocumentPage component", () => {
  const mockedHook = useQandAQuery as unknown as Mock;
  const mockedUseParams = useParams as unknown as Mock;

  test("renders loading skeletons", () => {
    mockedHook.mockReturnValue({ data: [], isLoading: true });
    mockedUseParams.mockReturnValue({ id: "1" });

    render(
      <MemoryRouter>
        <DocumentPage />
      </MemoryRouter>
    );

    expect(screen.getByTestId("skeletons")).toBeInTheDocument();
  });

  test("renders question and answer when data exists", () => {
    mockedHook.mockReturnValue({
      data: [
        {
          id: "1",
          question: "كيف أدخل للنظام؟",
          beforeAnswer: "اتبع الخطوات التالية",
          steps: "افتح الموقع\nسجل الدخول",
          note: "تأكد من اتصالك بالإنترنت"
        }
      ],
      isLoading: false,
    });

    mockedUseParams.mockReturnValue({ id: "1" });

    render(
      <MemoryRouter>
        <DocumentPage />
      </MemoryRouter>
    );

    expect(screen.getByText("كيف أدخل للنظام؟")).toBeInTheDocument();
    expect(screen.getByText("اتبع الخطوات التالية")).toBeInTheDocument();
    expect(screen.getByText("افتح الموقع")).toBeInTheDocument();
    expect(screen.getByText("سجل الدخول")).toBeInTheDocument();
    expect(screen.getByText("تأكد من اتصالك بالإنترنت")).toBeInTheDocument();
  });

  test("renders 'question not found' message when data missing", () => {
    mockedHook.mockReturnValue({ data: [], isLoading: false });
    mockedUseParams.mockReturnValue({ id: "999" });

    render(
      <MemoryRouter>
        <DocumentPage />
      </MemoryRouter>
    );

    expect(screen.getByText("السؤال غير موجود 🚫")).toBeInTheDocument();
  });

  test("rating buttons update state on click", () => {
    mockedHook.mockReturnValue({
      data: [
        {
          id: "1",
          question: "كيف أدخل للنظام؟",
          beforeAnswer: "اتبع الخطوات التالية",
          steps: "افتح الموقع",
          note: ""
        }
      ],
      isLoading: false,
    });
    mockedUseParams.mockReturnValue({ id: "1" });

    render(
      <MemoryRouter>
        <DocumentPage />
      </MemoryRouter>
    );

    const happyBtn = screen.getByTestId("happy-icon");
    fireEvent.click(happyBtn);

    // ممكن نتحقق من وجود class scale-150
    expect(happyBtn).toHaveClass("scale-150");
  });
});
