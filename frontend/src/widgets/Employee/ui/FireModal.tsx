import type { IEmployee } from "@/entities/employees/model/types";
import { AlertTriangle, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useState } from "react";

interface Props {
  employee: IEmployee | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

export const FireModal = ({ employee, isOpen, onClose, onConfirm }: Props) => {
  const [loading, setLoading] = useState<boolean>(false);

  if (!employee) return null;

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm();
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />
          <m.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 pointer-events-none"
          >
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl w-full max-w-sm pointer-events-auto">
              <div className="flex items-center justify-between p-3 sm:p-4 border-b dark:border-gray-800">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-400" />
                  <h3 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white">Ликвидация</h3>
                </div>
                <button onClick={onClose} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                  <X className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              <div className="p-3 sm:p-4 space-y-3">
                <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                  <p className="text-xs sm:text-sm text-gray-800 dark:text-gray-200">
                    Ликвидировать <strong>{employee.fullName}</strong>?
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {employee.position} - {employee.departmentName}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row justify-end gap-2">
                  <button
                    onClick={onClose}
                    className="px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 w-full sm:w-auto"
                  >
                    Отмена
                  </button>
                  <button
                    onClick={handleConfirm}
                    disabled={loading}
                    className="px-3 py-1.5 text-sm text-white bg-gray-600 rounded-lg hover:bg-gray-700 disabled:opacity-50 w-full sm:w-auto"
                  >
                    {loading ? "..." : "Ликвидировать"}
                  </button>
                </div>
              </div>
            </div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
};
