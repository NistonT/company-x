import { useGetAllQuery } from "@/entities/departments/api/departmentsApi";
import { IDepartment } from "@/entities/departments/model/types";
import { DepartmentCreateForm } from "@/features/department/ui/DepartmentCreateForm";
import { ExportButton, FooterStatistics, SearchTable } from "@/shared/ui";
import { themeQuartz } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { m } from "motion/react";
import { useState } from "react";
import { columnDefs, getRowStyle } from "./table/columns";
import { ShowDeletes } from "./ui";

export const Department = () => {
  const { data = [] } = useGetAllQuery();
  const [filter, setFilter] = useState<string>("");
  const [showDeletes, setShowDeletes] = useState<boolean>(true);

  const filteredData = showDeletes ? data : data.filter((d) => !d.liquidatedDate);

  return (
    <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 sm:space-y-6 p-3 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-950">Подразделения</h2>
        <ExportButton type="departments" departments={data} />
      </div>

      <DepartmentCreateForm />

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 sm:p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <SearchTable filter={filter} setFilter={setFilter} placeholder="Поиск по коду, названию..." />
          <ShowDeletes showDeletes={showDeletes} setShowDeletes={setShowDeletes} />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 sm:p-4">
        <div className="ag-theme-quartz rounded-lg overflow-hidden border border-gray-200" style={{ height: 400, width: "100%" }}>
          <AgGridReact<IDepartment>
            theme={themeQuartz}
            rowData={filteredData}
            columnDefs={columnDefs}
            getRowStyle={getRowStyle}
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
          />
        </div>
      </div>

      <FooterStatistics data={data} />
    </m.div>
  );
};
