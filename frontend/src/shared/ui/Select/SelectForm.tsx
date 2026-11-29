import { LucideIcon } from "lucide-react";
import { forwardRef, ReactNode, SelectHTMLAttributes } from "react";
import { FieldError } from "react-hook-form";

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  icon: LucideIcon;
  error?: FieldError;
  children: ReactNode;
  label: string;
};

export const SelectForm = forwardRef<HTMLSelectElement, Props>(({ icon: Icon, error, children, label, ...props }, ref) => {
  return (
    <div className="space-y-1">
      <label className="flex items-center gap-1.5 text-xs font-medium text-gray-700 dark:text-gray-300">
        <Icon className="w-3 h-3 text-gray-400 dark:text-gray-500" />
        {label}
      </label>
      <select
        ref={ref}
        {...props}
        className={`w-full px-2.5 py-1.5 sm:px-3 sm:py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border rounded-lg text-xs sm:text-sm transition-colors focus:outline-none focus:ring-2 ${
          error ? "border-red-400 focus:ring-red-500" : "border-gray-300 dark:border-gray-700 focus:ring-gray-950 dark:focus:ring-white"
        }`}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-600 dark:text-red-400">{error.message}</p>}
    </div>
  );
});
