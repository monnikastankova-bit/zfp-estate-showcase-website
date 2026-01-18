import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { EMAIL_ERROR_REQUIRED, EMAIL_ERROR_INVALID, isValidEmail } from "@/lib/validation";
import { cn } from "@/lib/utils";

interface EmailFieldProps {
  name?: string;
  label?: string;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  required?: boolean;
  showLabel?: boolean;
}

export const EmailField = ({
  name = "email",
  label = "Email",
  placeholder = "jan@email.cz",
  className,
  inputClassName,
  labelClassName,
  required = true,
  showLabel = true,
}: EmailFieldProps) => {
  const { register, trigger, formState: { errors } } = useFormContext();
  
  const fieldError = errors[name];
  const hasError = !!fieldError;
  const errorMessage = fieldError?.message as string | undefined;

  return (
    <div className={className}>
      {showLabel && (
        <label className={cn("block text-sm mb-2 font-body", labelClassName)}>
          {label} {required && <span className="text-accent">*</span>}
        </label>
      )}
      <Input
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder={placeholder}
        {...register(name, {
          required: required ? EMAIL_ERROR_REQUIRED : false,
          validate: (value: string) => {
            if (!required && (!value || value.trim() === "")) return true;
            if (!value || value.trim() === "") return EMAIL_ERROR_REQUIRED;
            return isValidEmail(value) || EMAIL_ERROR_INVALID;
          },
        })}
        onBlur={() => trigger(name)}
        className={cn(
          inputClassName,
          hasError && "border-destructive focus:border-destructive focus:ring-destructive/20"
        )}
      />
      {hasError && errorMessage && (
        <p className="mt-1 text-xs text-destructive">{errorMessage}</p>
      )}
    </div>
  );
};

// Variant for dark backgrounds (like ProjectInterestForm)
export const EmailFieldDark = ({
  name = "email",
  label = "Email",
  placeholder = "jan@email.cz",
  className,
  required = true,
}: EmailFieldProps) => {
  const { register, trigger, formState: { errors } } = useFormContext();
  
  const fieldError = errors[name];
  const hasError = !!fieldError;
  const errorMessage = fieldError?.message as string | undefined;

  return (
    <div className={className}>
      <label className="block text-sm text-white/90 mb-2 font-body">
        {label} {required && <span className="text-white">*</span>}
      </label>
      <input
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder={placeholder}
        {...register(name, {
          required: required ? EMAIL_ERROR_REQUIRED : false,
          validate: (value: string) => {
            if (!required && (!value || value.trim() === "")) return true;
            if (!value || value.trim() === "") return EMAIL_ERROR_REQUIRED;
            return isValidEmail(value) || EMAIL_ERROR_INVALID;
          },
        })}
        onBlur={() => trigger(name)}
        className={cn(
          "w-full px-4 py-3 bg-white border text-charcoal font-body placeholder:text-warm-gray/60 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all",
          hasError ? "border-red-400" : "border-transparent"
        )}
      />
      {hasError && errorMessage && (
        <p className="mt-1 text-xs text-red-300">{errorMessage}</p>
      )}
    </div>
  );
};
