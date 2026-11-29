import { Loader2, Plus } from "lucide-react";
import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  isLoading: boolean;
  children: ReactNode;
  className?: string;
};

export const ButtonForm = forwardRef<HTMLButtonElement, Props>(({ isLoading, children, className, ...props }, ref) => {
  return (
    <button
      ref={ref}
      disabled={isLoading}
      {...props}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium text-white dark:text-gray-900 bg-gray-950 dark:bg-white hover:bg-gray-700 dark:hover:bg-gray-200 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm ${className}`}
    >
      {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
      <span className="hidden sm:inline">{isLoading ? "Загрузка..." : children}</span>
      <span className="sm:hidden">{isLoading ? "..." : children}</span>
    </button>
  );
});
