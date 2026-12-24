import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as auth from "@/lib/auth";
import { openDashboard } from "@/lib/dashboard";
import { routeTree } from "@/router";

vi.mock("@/lib/auth", async (importOriginal) => ({
  ...(await importOriginal<typeof auth>()),
  logIn: vi.fn(),
  signUp: vi.fn(),
}));
vi.mock("@/lib/dashboard", () => ({ openDashboard: vi.fn() }));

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
  beforeEach(() => vi.clearAllMocks());
  afterEach(() => vi.unstubAllEnvs());

  it("sends unknown paths to login and links across to sign up", async () => {
    const router = await open("/nowhere");
    expect(router.state.location.pathname).toBe("/login");

    fireEvent.click(screen.getByRole("link", { name: "Create an account" }));
    expect(await screen.findByRole("heading", { name: "Create your account." })).toBeVisible();
  });

  it("opens the dashboard in demo mode without checking credentials", async () => {
    await open("/login");
    submit("Log in");

    expect(screen.getByRole("button", { name: "Opening dashboard…" })).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent("Welcome to THELMA");
    await vi.waitFor(() => expect(openDashboard).toHaveBeenCalledOnce(), { timeout: 2000 });
    expect(auth.logIn).not.toHaveBeenCalled();
  });

  it("blocks an incomplete login outside demo mode", async () => {
    vi.stubEnv("DEV", false);
    await open("/login");
    fill("Email", "not-an-email");
    submit("Log in");

    expect(await screen.findByText("Enter a valid email address.")).toBeVisible();
    expect(screen.getByText("Enter your password.")).toBeVisible();
    expect(auth.logIn).not.toHaveBeenCalled();
  });

  it("shows auth errors but hides unexpected details outside demo mode", async () => {
    vi.stubEnv("DEV", false);
    vi.mocked(auth.logIn)
      .mockRejectedValueOnce(new auth.AuthError("Wrong email or password."))
      .mockRejectedValueOnce(new Error("ECONNREFUSED"));
    await open("/login");
    fill("Email", "sam@example.com");
    fill("Password", "secret");

    submit("Log in");
    expect(await screen.findByText("Wrong email or password.")).toBeVisible();
    submit("Log in");
    expect(await screen.findByText("Something went wrong. Please try again.")).toBeVisible();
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
