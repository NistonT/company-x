import { useDeleteMutation } from "@/entities/departments/api/departmentsApi";
import { m } from "motion/react";

interface Props {
  departmentId: number;
}

export const DeleteDepartmentButton = ({ departmentId }: Props) => {
  const [deleteDepartment, { isLoading }] = useDeleteMutation();

  return (
    <m.span
      onClick={() => deleteDepartment(departmentId)}
      className="relative inline-flex items-center justify-center px-2 py-1 sm:px-3 sm:py-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-500 dark:hover:text-red-400 active:bg-red-200 dark:active:bg-red-900/50 transition-colors rounded cursor-pointer"
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      aria-label="Удалить"
    >
      <m.div
        key={isLoading ? "loading" : "idle"}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.15 }}
        className="text-xs sm:text-sm whitespace-nowrap"
      >
        {isLoading ? <span>Ликвид...</span> : <span>Ликвидировать</span>}
      </m.div>
    </m.span>
  );
};
