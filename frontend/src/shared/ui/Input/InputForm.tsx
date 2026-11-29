import { AlertCircle, LucideIcon } from "lucide-react";
import { m } from "motion/react";
import { forwardRef, InputHTMLAttributes, ReactNode } from "react";
import { FieldError } from "react-hook-form";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  children: ReactNode;
  icon: LucideIcon;
  error?: FieldError;
};

export const InputForm = forwardRef<HTMLInputElement, Props>(({ children, error, icon: Icon, ...props }, ref) => {
  return (
    <div className="space-y-1">
      <label className="flex items-center gap-1.5 text-xs font-medium text-gray-700 dark:text-gray-300">
        <Icon className="w-3 h-3 text-gray-400 dark:text-gray-500" />
        {children}
      </label>
      <input
        ref={ref}
        className={`w-full px-2.5 py-1.5 sm:px-3 sm:py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 border rounded-lg text-xs sm:text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-gray-950 dark:focus:ring-white ${
          error ? "border-red-400 focus:ring-red-500" : "border-gray-300 dark:border-gray-700 focus:border-gray-700 dark:focus:border-gray-500"
        }`}
        {...props}
      />
      {error && (
        <m.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400"
        >
          <AlertCircle className="w-3 h-3 shrink-0" />
          {error.message}
        </m.p>
      )}
    </div>
  );
});
