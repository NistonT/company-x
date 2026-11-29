import type { IDepartment } from "@/entities/departments/model/types";
import type { IEmployee } from "@/entities/employees/model/types";
import { SelectForm } from "@/shared/ui";
import { ArrowRightLeft, Building2, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useState } from "react";

interface Props {
  employee: IEmployee | null;
  departments: IDepartment[];
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (departmentId: number, position: string) => Promise<void>;
}

export const TransferModal = ({ employee, departments, isOpen, onClose, onConfirm }: Props) => {
  const [deptId, setDeptId] = useState(employee?.departmentId || 0);
  const [position, setPosition] = useState(employee?.position || "");
  const [loading, setLoading] = useState(false);

  if (!employee) return null;

  const handleSubmit = async () => {
    if (!deptId) return;
    setLoading(true);
    try {
      await onConfirm(deptId, position);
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
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <ArrowRightLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-400 shrink-0" />
                  <h3 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white truncate">Перевод: {employee.fullName}</h3>
                </div>
                <button onClick={onClose} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded shrink-0">
                  <X className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              <div className="p-3 sm:p-4 space-y-3">
                <SelectForm icon={Building2} label={"Подразделение"} value={deptId} onChange={(e) => setDeptId(Number(e.target.value))}>
                  <option value={0}>Выберите</option>
                  {departments
                    .filter((d) => !d.liquidatedDate)
                    .map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.code} - {d.fullName}
                      </option>
                    ))}
                </SelectForm>

                <div>
                  <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">Должность</label>
                  <input
                    type="text"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg text-sm"
                  />
                </div>

                <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
                  <button
                    onClick={onClose}
                    className="px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 w-full sm:w-auto"
                  >
                    Отмена
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={loading || !deptId}
                    className="px-3 py-1.5 text-sm text-white bg-gray-600 rounded-lg hover:bg-gray-700 disabled:opacity-50 w-full sm:w-auto"
                  >
                    {loading ? "..." : "Перевести"}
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
