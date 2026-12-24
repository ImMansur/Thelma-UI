import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { Route } from "@/routes/index";

const preview = vi.hoisted(() => ({ settle: (_ready: boolean) => {} }));

vi.mock("@/components/landing/dashboard-preview", () => ({
  DashboardPreview: ({ onSettled }: { onSettled: (ready: boolean) => void }) => {
    preview.settle = onSettled;
    return null;
  },
}));
vi.mock("@/hooks/use-cover-scroll", () => ({
  useCoverScroll: () => ({ heroRef: { current: null }, coverRef: { current: null } }),
}));
vi.mock("@/hooks/use-scroll-reveal", () => ({ useScrollReveal: () => {} }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("reveals the navigation and hero together when the preview settles", () => {
    vi.stubGlobal("ResizeObserver", class {
      observe() {}
      disconnect() {}
    });
    const LandingPage = Route.options.component!;
    const { container } = render(<LandingPage />);
    const header = container.querySelector("header")!;
    const hero = container.querySelector(".hero-layout")!;
    const loading = container.querySelector(".hero-loading")!;

    expect(header).toHaveAttribute("inert");
    expect(header).toHaveClass("is-waiting");
    expect(hero).toHaveAttribute("inert");
    expect(hero).toHaveClass("is-waiting");
    expect(loading).not.toHaveClass("is-ready");

    act(() => preview.settle(true));

    expect(header).not.toHaveAttribute("inert");
    expect(header).not.toHaveClass("is-waiting");
    expect(hero).not.toHaveAttribute("inert");
    expect(hero).not.toHaveClass("is-waiting");
    expect(loading).toHaveClass("is-ready");
    expect(loading).toHaveAttribute("aria-hidden", "true");
  });
});
