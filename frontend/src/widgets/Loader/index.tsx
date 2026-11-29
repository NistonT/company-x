import { Loader2 } from "lucide-react";
import { m } from "motion/react";
export const Loader = () => {
  return (
    <div className="flex items-center justify-center py-8 sm:py-12">
      <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 sm:gap-3 text-gray-500 dark:text-gray-400">
        <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin text-gray-600 dark:text-gray-400" />
        <span className="text-xs sm:text-sm">Загрузка...</span>
      </m.div>
    </div>
  );
};
