import type { IEmployee } from "@/entities/employees/model/types";
import { Button } from "@/shared/ui";
import { ArrowRightLeft, UserX } from "lucide-react";

type Props = {
  employee: IEmployee;
  onTransfer: (data: IEmployee) => void;
  onFire: (emp: IEmployee) => void;
  onClose: () => void;
};

export const Buttons = ({ employee, onTransfer, onFire, onClose }: Props) => {
  return (
    <>
      {employee.isActive && (
        <div className="p-3 sm:p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 flex flex-col sm:flex-row justify-end gap-2 sm:gap-3">
          <Button
            onClick={() => {
              onTransfer(employee);
              onClose();
            }}
            className="w-full sm:w-auto"
          >
            <ArrowRightLeft className="w-4 h-4" />
            Перевести
          </Button>
          <Button
            onClick={() => {
              onFire(employee);
              onClose();
            }}
            className="w-full sm:w-auto"
          >
            <UserX className="w-4 h-4" />
            Ликвидировать
          </Button>
        </div>
      )}
    </>
  );
};
