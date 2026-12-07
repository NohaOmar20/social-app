import { forwardRef } from "react";
import { cn } from "@/shared/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, icon, className, ...props }, ref) => {
    return (
      <>
        {label && (
          <label className="mb-1.5 block text-sm font-bold text-[#1453a5]">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              "w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-4 text-sm text-slate-800 outline-none transition-colors",
              icon ? "pl-11" : "pl-4",
              "focus:bg-white focus:border-[#1877f2]",
              {
                "border-rose-300 focus:border-rose-400": !!error,
                "": !!error,
              },
              className
            )}
            {...props}
          />
        </div>
        {error ? (
          <p className="mt-1 text-xs font-semibold text-rose-600">{error}</p>
        ) : hint ? (
          <p className="mt-1 text-xs font-medium text-slate-500">
            {hint}
          </p>
        ) : null}
      </>
    );
  }
);

Input.displayName = "Input";
