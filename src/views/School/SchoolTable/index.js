import React from "react";
import reducer from "./store";
import { injectReducer } from "store/index";
import StudentTable from "./Table";
injectReducer("schoolsList", reducer);

const StudentList = () => {
  return (
    <div className="h-full" bodyClass="h-full">
      <StudentTable />
    </div>
  );
};

export default StudentList;
