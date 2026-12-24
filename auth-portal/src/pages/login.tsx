import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useForm } from "react-hook-form";
import { AuthField } from "@/components/auth-field";
import { AuthLayout } from "@/components/auth-layout";
import { Form } from "@/components/ui/form";
import { getDashboardUrl, openDashboard } from "@/lib/dashboard";

export function LoginPage() {
  const [leaving, setLeaving] = useState(false);
  const form = useForm({
    defaultValues: { email: "", password: "" },
  });
  const dashboardUrl = getDashboardUrl();

  useEffect(() => {
    if (!leaving) return;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(openDashboard, reducedMotion ? 0 : 1100);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  const onDemoSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLeaving(true);
  };

  return (
    <AuthLayout
      documentTitle="Log in — THELMA"
      scene="dusk"
      leaving={leaving}
      title="Welcome back."
      intro="Demo mode: no credentials are needed or checked."
    >
      <Form {...form}>
        <form className="auth-form" onSubmit={onDemoSubmit} noValidate>
          <AuthField
            control={form.control}
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
          />
          <AuthField
            control={form.control}
            name="password"
            label="Password"
            type="password"
            autoComplete="current-password"
          />
          {!dashboardUrl && (
            <p className="auth-alert" role="alert">
              Dashboard unavailable. Set VITE_DASHBOARD_URL to enable demo login.
            </p>
          )}
          <button className="button button-primary" type="submit" disabled={!dashboardUrl || leaving}>
            {leaving ? "Opening dashboard…" : "Log in"} <ArrowRight aria-hidden="true" />
          </button>
        </form>
      </Form>
      <p className="auth-switch">
        New to THELMA?{" "}
        <Link to="/signup" viewTransition>
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
