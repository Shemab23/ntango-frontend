import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import BackendStatus from "../components/BackendStatus";
import { BACKEND_URL } from "../config/env";

describe("BackendStatus frontend-to-backend integration", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("calls /api/health on BACKEND_URL and renders OK on 200 response", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response("healthy", { status: 200 }));

    render(<BackendStatus />);

    expect(fetchSpy).toHaveBeenCalledWith(`${BACKEND_URL}/api/health`);

    await waitFor(() => {
      expect(screen.getByText(/OK \(healthy\)/i)).toBeInTheDocument();
    });
  });

  it("renders an error state when the backend is unreachable", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(
      new Error("Failed to fetch"),
    );

    render(<BackendStatus />);

    await waitFor(() => {
      expect(screen.getByText(/Failed to fetch/i)).toBeInTheDocument();
    });
  });
});
