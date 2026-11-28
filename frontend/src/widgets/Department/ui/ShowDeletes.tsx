import { Eye, EyeOff } from "lucide-react";
import { SetStateAction } from "react";

type Props = {
  showDeletes: boolean;
  setShowDeletes: (value: SetStateAction<boolean>) => void;
};

export const ShowDeletes = ({ showDeletes, setShowDeletes }: Props) => {
  return (
    <label className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors select-none">
      <input type="checkbox" checked={showDeletes} onChange={(e) => setShowDeletes(e.target.checked)} className="w-4 h-4 text-gray-950 rounded" />
      {showDeletes ? <Eye className="w-4 h-4 text-gray-700" /> : <EyeOff className="w-4 h-4 text-gray-500" />}
      <span className="hidden sm:inline text-sm text-gray-700 font-medium">Показать ликвидированные</span>
      <span className="sm:hidden text-xs text-gray-700 font-medium">Ликвид.</span>
    </label>
  );
};
