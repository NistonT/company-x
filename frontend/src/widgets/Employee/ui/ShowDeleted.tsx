import { SetStateAction } from "react";

type Props = {
  showDismissed: boolean;
  setShowDismissed: (value: SetStateAction<boolean>) => void;
};

export const ShowDeleted = ({ showDismissed, setShowDismissed }: Props) => {
  return (
    <label className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors select-none">
      <input
        type="checkbox"
        checked={showDismissed}
        onChange={(e) => setShowDismissed(e.target.checked)}
        className="w-4 h-4 text-gray-600 dark:text-gray-400 rounded"
      />
      <span className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 font-medium whitespace-nowrap">
        <span className="sm:hidden">Ликвид.</span>
        <span className="hidden sm:inline">Показать ликвидированных</span>
      </span>
    </label>
  );
};
