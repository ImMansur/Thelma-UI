import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("Dashboard preview", () => {
  it("embeds the configured dashboard", async () => {
    vi.stubEnv("VITE_DASHBOARD_URL", "https://dashboard.example.com");
    const { DashboardPreview } = await import("@/components/landing/dashboard-preview");
    const markup = renderToStaticMarkup(<DashboardPreview onSettled={() => {}} />);

    expect(markup).toContain('src="https://dashboard.example.com"');
    expect(markup).toContain('title="Interactive THELMA dashboard"');
    expect(markup).toContain('name="thelma-dashboard-preview"');
    expect(markup).toContain("allow-modals");
  });

  it("explains when a production dashboard URL is missing", async () => {
    vi.stubEnv("DEV", false);
    vi.stubEnv("VITE_DASHBOARD_URL", "");
    const { DashboardPreview } = await import("@/components/landing/dashboard-preview");
    const markup = renderToStaticMarkup(<DashboardPreview onSettled={() => {}} />);

    expect(markup).toContain("Dashboard unavailable");
    expect(markup).not.toContain("<iframe");
    const onSettled = vi.fn();
    render(<DashboardPreview onSettled={onSettled} />);
    expect(onSettled).toHaveBeenCalledWith(true);
  });

  it("waits for the configured iframe to report readiness", async () => {
    vi.useFakeTimers();
    vi.stubEnv("VITE_DASHBOARD_URL", "https://dashboard.example.com");
    const { DashboardPreview } = await import("@/components/landing/dashboard-preview");
    const onSettled = vi.fn();
    render(<DashboardPreview onSettled={onSettled} />);
    const iframe = screen.getByTitle("Interactive THELMA dashboard") as HTMLIFrameElement;
    const postMessage = vi.spyOn(iframe.contentWindow!, "postMessage");

    fireEvent.load(iframe);
    expect(postMessage).toHaveBeenCalledWith("thelma:preview-check", "https://dashboard.example.com");
    act(() => {
      window.dispatchEvent(new MessageEvent("message", {
        origin: "https://other.example.com", source: iframe.contentWindow, data: "thelma:preview-ready",
      }));
      window.dispatchEvent(new MessageEvent("message", {
        origin: "https://dashboard.example.com", source: window, data: "thelma:preview-ready",
      }));
    });
    expect(onSettled).not.toHaveBeenCalled();
    act(() => {
      window.dispatchEvent(new MessageEvent("message", {
        origin: "https://dashboard.example.com", source: iframe.contentWindow, data: "thelma:preview-ready",
      }));
      window.dispatchEvent(new MessageEvent("message", {
        origin: "https://dashboard.example.com", source: iframe.contentWindow, data: "thelma:preview-ready",
      }));
    });
    expect(onSettled).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(499));
    expect(onSettled).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(onSettled).toHaveBeenCalledWith(true);
    act(() => vi.advanceTimersByTime(10000));
    expect(onSettled).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/Dashboard preview couldn’t load/)).not.toBeInTheDocument();
  });

  it("reveals an error rather than waiting indefinitely", async () => {
    vi.useFakeTimers();
    vi.stubEnv("VITE_DASHBOARD_URL", "https://dashboard.example.com");
    const { DashboardPreview } = await import("@/components/landing/dashboard-preview");
    const onSettled = vi.fn();
    render(<DashboardPreview onSettled={onSettled} />);

    act(() => vi.advanceTimersByTime(10000));
    expect(onSettled).toHaveBeenCalledWith(true);
    expect(screen.getByText(/Dashboard preview couldn’t load/)).toBeInTheDocument();
  });

  it("cancels the delayed reveal when the preview unmounts", async () => {
    vi.useFakeTimers();
    vi.stubEnv("VITE_DASHBOARD_URL", "https://dashboard.example.com");
    const { DashboardPreview } = await import("@/components/landing/dashboard-preview");
    const onSettled = vi.fn();
    const { unmount } = render(<DashboardPreview onSettled={onSettled} />);
    const iframe = screen.getByTitle("Interactive THELMA dashboard") as HTMLIFrameElement;
    act(() => {
      window.dispatchEvent(new MessageEvent("message", {
        origin: "https://dashboard.example.com", source: iframe.contentWindow, data: "thelma:preview-ready",
      }));
    });

    unmount();
    act(() => vi.advanceTimersByTime(10000));
    expect(onSettled).not.toHaveBeenCalled();
  });

  it("reports an unsupported dashboard URL", async () => {
    vi.stubEnv("VITE_DASHBOARD_URL", "about:blank");
    const { DashboardPreview } = await import("@/components/landing/dashboard-preview");
    const onSettled = vi.fn();
    render(<DashboardPreview onSettled={onSettled} />);

    expect(onSettled).toHaveBeenCalledWith(true);
    expect(screen.getByText(/Dashboard preview couldn’t load/)).toBeInTheDocument();
  });
});
