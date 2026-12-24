import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as auth from "@/lib/auth";
import { getDashboardUrl, openDashboard } from "@/lib/dashboard";
import { routeTree } from "@/router";

vi.mock("@/lib/auth", async (importOriginal) => ({
  ...(await importOriginal<typeof auth>()),
  logIn: vi.fn(),
  signUp: vi.fn(),
}));
vi.mock("@/lib/dashboard", () => ({ getDashboardUrl: vi.fn(), openDashboard: vi.fn() }));

async function open(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  render(<RouterProvider router={router} />);
  await screen.findByRole("heading", { level: 1 });
  return router;
}

const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const submit = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

describe("Auth portal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getDashboardUrl).mockReturnValue("https://dashboard.example.com");
  });
  afterEach(() => vi.unstubAllEnvs());

  it("sends unknown paths to login and links across to sign up", async () => {
    const router = await open("/nowhere");
    expect(router.state.location.pathname).toBe("/login");

    fireEvent.click(screen.getByRole("link", { name: "Create an account" }));
    expect(await screen.findByRole("heading", { name: "Create your account." })).toBeVisible();
  });

  it("opens the dashboard in production without checking credentials", async () => {
    vi.stubEnv("DEV", false);
    await open("/login");
    expect(screen.getByLabelText("Email")).toBeVisible();
    expect(screen.getByLabelText("Password")).toBeVisible();
    expect(screen.getByText("Demo mode: no credentials are needed or checked.")).toBeVisible();
    submit("Log in");

    expect(screen.getByRole("button", { name: "Opening dashboard…" })).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent("Welcome to THELMA");
    await vi.waitFor(() => expect(openDashboard).toHaveBeenCalledOnce(), { timeout: 2000 });
    expect(auth.logIn).not.toHaveBeenCalled();
  });

  it("does not validate or send entered demo credentials", async () => {
    vi.stubEnv("DEV", false);
    await open("/login");
    fill("Email", "not-an-email");
    fill("Password", "anything");
    submit("Log in");

    await vi.waitFor(() => expect(openDashboard).toHaveBeenCalledOnce(), { timeout: 2000 });
    expect(auth.logIn).not.toHaveBeenCalled();
  });

  it("explains when the dashboard URL is not configured", async () => {
    vi.mocked(getDashboardUrl).mockReturnValue(undefined);
    await open("/login");
    expect(screen.getByRole("alert")).toHaveTextContent("Dashboard unavailable");
    expect(screen.getByRole("button", { name: "Log in" })).toBeDisabled();
  });

  it("does not default production dashboard links to localhost", async () => {
    vi.stubEnv("DEV", false);
    vi.stubEnv("VITE_DASHBOARD_URL", "");
    const dashboard = await vi.importActual<typeof import("@/lib/dashboard")>("@/lib/dashboard");
    expect(dashboard.getDashboardUrl()).toBeUndefined();
  });

  it("requires 8 password characters, then submits trimmed details", async () => {
    await open("/signup");
    fill("Name", " Sam ");
    fill("Email", " sam@example.com ");
    fill("Password", "short");
    submit("Create account");
    expect(await screen.findByText("Use at least 8 characters.")).toBeVisible();
    expect(auth.signUp).not.toHaveBeenCalled();

    fill("Password", "long enough");
    submit("Create account");
    await vi.waitFor(() =>
      expect(auth.signUp).toHaveBeenCalledWith({
        name: "Sam",
        email: "sam@example.com",
        password: "long enough",
      }),
    );
  });
});
