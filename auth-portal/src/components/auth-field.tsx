import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

type AuthFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  autoComplete: string;
  type?: "text" | "email" | "password";
  hint?: string;
};

export function AuthField<T extends FieldValues>({
  control,
  name,
  label,
  autoComplete,
  type = "text",
  hint,
}: AuthFieldProps<T>) {
  const [revealed, setRevealed] = useState(false);
  const isPassword = type === "password";

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <div className={isPassword ? "password-field" : undefined}>
            <FormControl>
              <Input
                className="auth-input"
                type={isPassword && revealed ? "text" : type}
                autoComplete={autoComplete}
                {...field}
              />
            </FormControl>
            {isPassword && (
              <button
                className="password-toggle"
                type="button"
                aria-label={revealed ? "Hide password" : "Show password"}
                onClick={() => setRevealed((value) => !value)}
              >
                {revealed ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </button>
            )}
          </div>
          {hint && !fieldState.error && <FormDescription>{hint}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
