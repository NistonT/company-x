import { EmployeeAddForm } from "@/features/employee/ui/EmployeeAddForm";
import { UserPlus, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AddEmployeeModal = ({ isOpen, onClose }: Props) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 h-full"
          />
          <m.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-start justify-center p-2 sm:p-4 pointer-events-none"
          >
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl w-full max-w-2xl pointer-events-auto overflow-hidden max-h-[95vh] sm:max-h-[90vh] flex flex-col">
              <div className="flex items-center justify-between p-3 sm:p-4 border-b dark:border-gray-800 bg-linear-to-r from-gray-600 to-gray-700 text-white shrink-0">
                <div className="flex items-center gap-2">
                  <UserPlus className="w-4 h-4 sm:w-5 sm:h-5" />
                  <h3 className="font-semibold text-base sm:text-lg">Добавить сотрудника</h3>
                </div>
                <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              <div className="p-3 sm:p-4 overflow-y-auto flex-1">
                <EmployeeAddForm />
              </div>
            </div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
};
