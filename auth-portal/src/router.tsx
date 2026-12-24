import { createRootRoute, createRoute, createRouter, redirect } from "@tanstack/react-router";
import { LoginPage } from "@/pages/login";
import { SignUpPage } from "@/pages/signup";

const toLogin = () => {
  throw redirect({ to: "/login", replace: true });
};

const rootRoute = createRootRoute();

export const routeTree = rootRoute.addChildren([
  createRoute({ getParentRoute: () => rootRoute, path: "/login", component: LoginPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/signup", component: SignUpPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "$", beforeLoad: toLogin }),
]);

export const router = createRouter({
  routeTree,
  scrollRestoration: true,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
