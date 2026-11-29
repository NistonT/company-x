import { Search, X } from "lucide-react";
import { SetStateAction } from "react";

type Props = {
  filter: string;
  setFilter: (value: SetStateAction<string>) => void;
  placeholder?: string;
};

export const SearchTable = ({ filter, setFilter, placeholder }: Props) => {
  return (
    <div className="relative flex-1">
      <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
      <input
        type="text"
        placeholder={placeholder}
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="w-full pl-9 sm:pl-10 pr-9 sm:pr-10 py-1.5 sm:py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 border border-gray-300 dark:border-gray-700 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-gray-950 dark:focus:ring-white focus:border-transparent"
      />
      {filter && (
        <button
          onClick={() => setFilter("")}
          className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center justify-center transition-colors"
        >
          <X className="w-3 h-3 text-gray-600 dark:text-gray-400" />
        </button>
      )}
    </div>
  );
};
