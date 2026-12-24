import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useForm } from "react-hook-form";
import { AuthField } from "@/components/auth-field";
import { AuthLayout } from "@/components/auth-layout";
import { Form } from "@/components/ui/form";
import { authErrorMessage, logIn, loginSchema } from "@/lib/auth";
import { openDashboard } from "@/lib/dashboard";

export function LoginPage() {
  const [leaving, setLeaving] = useState(false);
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const { errors, isSubmitting } = form.formState;

  useEffect(() => {
    if (!leaving) return;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(openDashboard, reducedMotion ? 0 : 1100);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await logIn(values);
    } catch (error) {
      form.setError("root", { message: authErrorMessage(error) });
    }
  });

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
      intro={import.meta.env.DEV
        ? "Demo mode: no credentials are needed or checked."
        : "Log in to see what your household has on today."}
    >
      <Form {...form}>
        <form className="auth-form" onSubmit={import.meta.env.DEV ? onDemoSubmit : onSubmit} noValidate>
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
          {errors.root && (
            <p className="auth-alert" role="alert">
              {errors.root.message}
            </p>
          )}
          <button className="button button-primary" type="submit" disabled={isSubmitting || leaving}>
            {leaving ? "Opening dashboard…" : isSubmitting ? "Logging in…" : "Log in"} <ArrowRight aria-hidden="true" />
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
