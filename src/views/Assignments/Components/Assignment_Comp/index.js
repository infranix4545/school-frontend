import React, { useEffect, useState } from "react";
import { AdaptableCard } from "components/shared";
import AssignmentTable from "./Table";
import AssignmentTools from "./AssignmentTools";

const Assignments_Comp = ({
  total_count,
  setdocs_dialog,
  openDialog,
  assignment_arr,
  setassignment_arr,
  setupd_data,
  get_assignments,
  filterData,
  setfilterData,
}) => {
  return (
    <AdaptableCard className="h-full bg-transparent" bodyClass="h-full">
      <div className="flex items-center justify-between px-6 py-1 bg-white border-b">
        <span style={{ fontSize: "18px", color: "#6E7176" }}>
          Records {total_count ? "(" + total_count + ")" : "(0)"}
        </span>
        <AssignmentTools
          setfilterData={setfilterData}
          filterData={filterData}
          openDialog={openDialog}
          setupd_data={setupd_data}
        />
      </div>
      <div className="">
        <AssignmentTable

          openDialog={openDialog}
          assignment_arr={assignment_arr}
          setassignment_arr={setassignment_arr}
          setupd_data={setupd_data}
          get_assignments={get_assignments}
          filterData={filterData}
          setfilterData={setfilterData}
          setdocs_dialog={setdocs_dialog}
        />
      </div>
    </AdaptableCard>
  );
};

export default Assignments_Comp;
