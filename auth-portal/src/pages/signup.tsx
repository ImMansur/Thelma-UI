import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { AuthField } from "@/components/auth-field";
import { AuthLayout } from "@/components/auth-layout";
import { Form } from "@/components/ui/form";
import { authErrorMessage, signUp, signUpSchema } from "@/lib/auth";

export function SignUpPage() {
  const form = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "" },
  });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await signUp(values);
    } catch (error) {
      form.setError("root", { message: authErrorMessage(error) });
    }
  });

  return (
    <AuthLayout
      documentTitle="Create an account — THELMA"
      scene="home"
      title="Create your account."
      intro="Bring your calendars, meals and everyday plans together."
    >
      <Form {...form}>
        <form className="auth-form" onSubmit={onSubmit} noValidate>
          <AuthField control={form.control} name="name" label="Name" autoComplete="name" />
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
            autoComplete="new-password"
            hint="At least 8 characters."
          />
          {errors.root && (
            <p className="auth-alert" role="alert">
              {errors.root.message}
            </p>
          )}
          <button className="button button-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating account…" : "Create account"}{" "}
            <ArrowRight aria-hidden="true" />
          </button>
        </form>
      </Form>
      <p className="auth-switch">
        Already have an account?{" "}
        <Link to="/login" viewTransition>
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
