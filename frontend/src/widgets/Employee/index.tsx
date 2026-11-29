import type { IEmployee } from "@/entities/employees/model/types";
import { Button, ExportButton, FooterStatistics, HeaderMedium, SearchTable } from "@/shared/ui";
import { AllCommunityModule, themeQuartz } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { Plus } from "lucide-react";
import { m } from "motion/react";
import { useEmployee } from "./hook/useEmployee";
import { getEmployeeRowStyle } from "./table/column";
import { AddEmployeeModal, FireModal, ModalEmployee, ShowDeleted, TransferModal } from "./ui";

export const Employee = () => {
  const {
    employees,
    departments,
    filter,
    setFilter,
    showDismissed,
    setShowDismissed,
    selectedEmployee,
    setSelectedEmployee,
    transferEmployee,
    setTransferEmployee,
    fireEmployee,
    setFireEmployee,
    handleTransfer,
    handleFire,
    columnDefs,
    filteredData,
    isAddModalOpen,
    setIsAddModalOpen,
  } = useEmployee();

  return (
    <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 sm:space-y-6 p-3 sm:p-6 bg-gray-50 dark:bg-gray-950 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <HeaderMedium>Сотрудники</HeaderMedium>
          <ExportButton type="employees" employees={employees} />
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} className="w-full sm:w-auto">
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Добавить сотрудника</span>
          <span className="sm:hidden">Добавить</span>
        </Button>
      </div>

      <div className="space-y-3 sm:space-y-4">
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <SearchTable filter={filter} setFilter={setFilter} placeholder="Поиск по ФИО, таб. номеру, должности..." />
            <ShowDeleted showDismissed={showDismissed} setShowDismissed={setShowDismissed} />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-3 sm:p-4">
          <div
            className="ag-theme-quartz rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800"
            style={{ height: 400, width: "100%" }}
          >
            <AgGridReact<IEmployee>
              theme={themeQuartz}
              modules={[AllCommunityModule]}
              rowData={filteredData}
              columnDefs={columnDefs}
              getRowStyle={getEmployeeRowStyle}
              quickFilterText={filter}
              defaultColDef={{
                resizable: true,
                sortable: true,
                filter: true,
              }}
              animateRows={true}
              rowSelection="single"
              pagination={true}
              paginationPageSize={20}
              onRowClicked={(event) => {
                if (event.data) {
                  setSelectedEmployee(event.data);
                }
              }}
            />
          </div>
        </div>

        <FooterStatistics data={employees} />
      </div>

      <AddEmployeeModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />

      <ModalEmployee
        employee={selectedEmployee}
        isOpen={!!selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
        onTransfer={(data) => setTransferEmployee(data)}
        onFire={(data) => setFireEmployee(data)}
      />

      <TransferModal
        employee={transferEmployee}
        departments={departments}
        isOpen={!!transferEmployee}
        onClose={() => setTransferEmployee(null)}
        onConfirm={handleTransfer}
      />

      <FireModal employee={fireEmployee} isOpen={!!fireEmployee} onClose={() => setFireEmployee(null)} onConfirm={handleFire} />
    </m.div>
  );
};
