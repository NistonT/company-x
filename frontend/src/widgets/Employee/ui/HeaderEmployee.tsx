import type { IEmployee } from "@/entities/employees/model/types";
import { Briefcase, Building2, UserRound, X } from "lucide-react";

type Props = {
  employee: IEmployee;
  onClose: () => void;
};

export const HeaderEmployee = ({ employee, onClose }: Props) => {
  return (
    <div className="relative bg-linear-to-r from-gray-600 to-gray-700 p-4 sm:p-6 text-white">
      <button
        onClick={onClose}
        className="absolute top-2 right-2 sm:top-4 sm:right-4 p-1.5 sm:p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
      >
        <X className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
        {employee.photoUrl ? (
          <img
            src={employee.photoUrl}
            alt={employee.fullName}
            className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 ${employee.gender === "Male" ? "border-blue-500" : "border-pink-500"} object-cover shrink-0`}
          />
        ) : (
          <div
            className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 ${employee.gender === "Male" ? "border-blue-500" : "border-pink-500"} bg-white/20 flex items-center justify-center shrink-0`}
          >
            <UserRound className={`w-10 h-10 sm:w-12 sm:h-12 ${employee.gender === "Male" ? "text-blue-500" : "text-pink-500"}`} />
          </div>
        )}

        <div className="text-center sm:text-left">
          <h2 className="text-xl sm:text-2xl font-bold wrap-break-word">{employee.fullName}</h2>
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 mt-2 text-gray-100 text-xs sm:text-sm">
            <div className="flex items-center gap-1">
              <Building2 className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{employee.departmentName || "Не указано"}</span>
            </div>
            <span className="hidden sm:inline mx-1">•</span>
            <div className="flex items-center gap-1">
              <Briefcase className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{employee.position}</span>
            </div>
          </div>
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-semibold mt-2 sm:mt-3 ${
              employee.isActive
                ? "bg-green-500/20 text-green-100 border border-green-400/30"
                : "bg-gray-500/20 text-gray-200 border border-gray-400/30"
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${employee.isActive ? "bg-green-400" : "bg-gray-400"}`} />
            {employee.isActive ? "Работает" : "Ликвидирован"}
          </div>
        </div>
      </div>
    </div>
  );
};
