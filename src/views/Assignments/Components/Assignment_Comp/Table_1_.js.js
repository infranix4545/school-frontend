// import React, { useEffect, useCallback, useMemo, useState } from "react";
// import {
//   Badge,
//   Button,
//   Dropdown,
//   Input,
//   Notification,
//   toast,
//   Tooltip,
// } from "components/ui";
// import { Changed_DataTable, DataTable } from "components/shared";
// import {
//   HiOutlineDotsVertical,
//   HiOutlineEye,
//   HiOutlineEyeOff,
//   HiOutlinePencilAlt,
//   HiOutlineTrash,
//   HiOutlineUpload,
// } from "react-icons/hi";
// import {
//   delete_assignments_api,
//   delete_students,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import { subtract_days } from "utilities/Inc_dec_days";
// import { DELETE, EDIT, check_permission, getFormattedDate, getPermissionsByPath, get_table_index } from "constants/app.constant";
// import { useDispatch, useSelector } from "react-redux";
// import { setTableData } from "../../store/dataSlice";
// import cloneDeep from "lodash/cloneDeep";
// import { useLocation } from "react-router-dom";

// const ActionColumn = ({
//   setdocs_dialog,
//   row,
//   openDialog,
//   assignment_arr,
//   setassignment_arr,
//   setupd_data,
//   get_assignments,
//   filterData,
//   setfilterData,
// }) => {
//   const GET_SUFFIX = (item) => {
//     const name = item.split(".")[0];
//     const name_arr = name.split("_");
//     const name_arr_length = name_arr.length;
//     const suffix =
//       name_arr[name_arr_length - 3] +
//       "_" +
//       name_arr[name_arr_length - 2] +
//       "_" +
//       name_arr[name_arr_length - 1];
//     return suffix;
//   };

//   const delete_assignment = (item) => {
//     delete_assignments_api(item)
//       .then((result) => {
//         OpenNotification("success", "Assignment deleted successfully!");
//         get_assignments();
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   const staff_data = row.staff;
//   const { pathname } = useLocation();
//   const permissions = getPermissionsByPath(pathname);
//   return (
//     <div className="flex justify-center text-lg">
//       {check_permission(permissions, EDIT) && 
//         <Tooltip title={"Upload"}>
//           <span className={`cursor-pointer  hover:text-blue-500 border p-[1px]`}>
//             <HiOutlineUpload
//               className="text-lg"
//               onClick={() => {
//                 openDialog();
//                 setupd_data([]);
//                 setTimeout(() => {
//                   setupd_data([
//                     {
//                       id: row.id,
//                       class_id: JSON.stringify(row.class_id),
//                       section_id: row.section_id,
//                       subject_id: row.subject_id,
//                       title: row.title,
//                       assigned_by: staff_data?.id,
//                       assigned_date: subtract_days(row.assigned_date, 1),
//                       submission_date: subtract_days(row.submission_date, 1),
//                       documents: row.documents,
//                       suffix: GET_SUFFIX(row.documents.split(",")[0]),
//                     },
//                   ]);
//                   setdocs_dialog(true);
//                 }, 5);
//               }}
//             />
//           </span>
//         </Tooltip>
//       }
//       {check_permission(permissions, EDIT) &&
//         <Tooltip title={"Edit"}>
//           <span
//             className={`cursor-pointer ml-1 hover:text-blue-500 border p-[1px]`}
//           >
//             <HiOutlinePencilAlt
//               className="text-lg"
//               onClick={() => {
//                 openDialog();
//                 setupd_data([]);
//                 setTimeout(() => {
//                   setupd_data([
//                     {
//                       id: row.id,
//                       class_id: JSON.stringify(row.class_id),
//                       section_id: row.section_id,
//                       subject_id: row.subject_id,
//                       title: row.title,
//                       assigned_by: staff_data?.id,
//                       assigned_date: subtract_days(row.assigned_date, 1),
//                       submission_date: subtract_days(row.submission_date, 1),
//                       documents: row.documents,
//                       suffix: GET_SUFFIX(row.documents.split(",")[0]),
//                     },
//                   ]);
//                 }, 5);
//               }}
//             />
//           </span>
//         </Tooltip>
//       }
//       {check_permission(permissions, DELETE) &&
//         <Tooltip title={"Delete"}>
//           <span
//             className={`ml-1 cursor-pointer  hover:text-red-500 border p-[1px]`}
//           >
//             <HiOutlineTrash
//               className="text-lg"
//               onClick={() => {
//                 Openconfirm_dialog(
//                   "Delete Assignment",
//                   "Do you want to delete the assignment?",
//                   () => {
//                     delete_assignment({
//                       ...row,
//                       documents: row.documents || null,
//                     });
//                   }
//                 );
//               }}
//             />
//           </span>
//         </Tooltip>
//       }
//     </div>
//   );
// };

// const AssignmentTable = ({
//   setdocs_dialog,
//   openDialog,
//   assignment_arr,
//   setassignment_arr,
//   setupd_data,
//   get_assignments,
//   filterData,
//   setfilterData,
// }) => {
//   const { pageIndex, pageSize, sort, query, total } = useSelector(
//     (state) => state.assignemnts.data.tableData
//   );
//   const tableData = useMemo(
//     () => ({ pageIndex, pageSize, sort, query, total }),
//     [pageIndex, pageSize, sort, query, total]
//   );

//   const columns = React.useMemo(
//     () => [
//       {
//         Header: "#",
//         Header: <div style={{ textAlign: "left", marginLeft: "20px" }}> #</div>,

//         accessor: "index",
//         // sortable: true,
//         Cell: (props) => (
//           <div
//             onClick={() => { }}
//             style={{
//               display: "flex",
//               //   width: "40px",
//               // paddingLeft: "10px",
//               paddingRight: "10px",
//               // cursor: "pointer",
//               alignItems: "center",
//               justifyContent: "center",
//             }}
//           >
//             {get_table_index(pageSize, pageIndex, props.cell.row.index)}
//           </div>
//         ),
//       },
//       {
//         Header: (
//           <div
//             style={{ minWidth: "70px", textAlign: "left", marginLeft: "20px" }}
//           >
//             Title
//           </div>
//         ),
//         accessor: "reg_no",
//         sortable: false,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-start justify-start  ml-[20px]">
//               <span>{row.title}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: (
//           <div style={{ minWidth: "70px", textAlign: "left" }}>Assigned By</div>
//         ),

//         accessor: "name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           const staff_data = row.staff;
//           return (
//             <div className="flex items-start justify-start ">
//               <span style={{ fontWeight: row.student_type == 1 ? "bold" : "" }}>
//                 {staff_data?.name}
//               </span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Class",
//         accessor: "doa",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           const class_data = row.m_class;
//           const section_data = row.class_sections_table;
//           return (
//             <div className="flex items-center justify-center">
//               {class_data?.class_name + "/" + section_data?.section}
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Assigned",
//         accessor: "assigned",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           const staff_data = row.staff;
//           return (
//             <div className="flex items-center justify-center ">
//               <span style={{ fontWeight: row.student_type == 1 ? "bold" : "" }}>
//                 {getFormattedDate(new Date(row?.assigned_date))}
//               </span>
//             </div>
//           );
//         },
//       },

//       {
//         Header: "Submission",
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-center">
//               <span>{getFormattedDate(new Date(row?.submission_date))}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Due",
//         Cell: (props) => {
//           const row = props.row.original;
//           const submissionDate = new Date(row.submission_date);
//           const today = new Date();

//           // Calculate the difference in time
//           const timeDiff = submissionDate - today;
//           // Convert the difference in milliseconds to days
//           const dueDays = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

//           return (
//             <div className="flex items-center justify-center">
//               <span className="ml-2">
//                 {dueDays > 0 ? `(Due in ${dueDays} days)` : `Archived`}
//               </span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Action",
//         id: "action",
//         accessor: (row) => row,
//         Cell: (props) => (
//           <ActionColumn
//             row={props.row.original}
//             data={assignment_arr}
//             openDialog={openDialog}
//             assignment_arr={assignment_arr}
//             setassignment_arr={setassignment_arr}
//             setupd_data={setupd_data}
//             get_assignments={get_assignments}
//             filterData={filterData}
//             setfilterData={setfilterData}
//             setdocs_dialog={setdocs_dialog}
//           />
//         ),
//       },
//     ],
//     [assignment_arr]
//   );
//   const dispatch = useDispatch();
//   const onPaginationChange = (page) => {
//     const newTableData = cloneDeep(tableData);
//     newTableData.pageIndex = page;
//     newTableData.offset = (page - 1) * pageSize;
//     dispatch(setTableData(newTableData));
//   };

//   const onselectChange = (e) => {
//     const newTableData = cloneDeep(tableData);
//     newTableData.pageSize = e;
//     dispatch(setTableData(newTableData));
//   };
//   const bottom_filter = [
//     {
//       label: "All",
//       value: 1,
//     },
//     {
//       label: "Current",
//       value: 2,
//     },
//     {
//       label: "Archived",
//       value: 3,
//     },
//   ];
//   const [filter_value, setfilter_value] = useState(bottom_filter[0].value);
//   return (
//     assignment_arr?.length > 0 && (
//       <Changed_DataTable
//         columns={columns}
//         data={assignment_arr}
//         pagingData={tableData}
//         onPaginationChange={onPaginationChange}
//         onSelectChange={onselectChange}
//         // pageSizes={[15, 25, 50, 100]}
//         bottom_filter={bottom_filter}
//         bottom_filter_value={filterData.bottom_filter_data}
//         handlebottom_filterChange={(option) =>
//           setfilterData((prevFilterData) => ({
//             ...prevFilterData,
//             bottom_filter_data: option.value,
//           }))
//         }
//       />
//     )
//   );
// };

// export default AssignmentTable;



import React, { useEffect, useCallback, useMemo, useState } from "react";
import {
  Badge,
  Button,
  Dropdown,
  Input,
  Notification,
  toast,
  Tooltip,
} from "components/ui";
import { Changed_DataTable, DataTable } from "components/shared";
import {
  HiOutlineDotsVertical,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlinePencilAlt,
  HiOutlineTrash,
  HiOutlineUpload,
} from "react-icons/hi";
import {
  delete_assignments_api,
  delete_students,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { subtract_days } from "utilities/Inc_dec_days";
import {
  DELETE,
  EDIT,
  check_permission,
  getFormattedDate,
  getPermissionsByPath,
  get_table_index,
} from "constants/app.constant";
import { useDispatch, useSelector } from "react-redux";
import { setTableData } from "../../store/dataSlice";
import cloneDeep from "lodash/cloneDeep";
import { useLocation } from "react-router-dom";
import { useMediaQuery } from "@mui/material";

const ActionColumn = ({
  setdocs_dialog,
  row,
  openDialog,
  assignment_arr,
  setassignment_arr,
  setupd_data,
  get_assignments,
  filterData,
  setfilterData,
}) => {
  const GET_SUFFIX = (item) => {
    const name = item.split(".")[0];
    const name_arr = name.split("_");
    const name_arr_length = name_arr.length;
    const suffix =
      name_arr[name_arr_length - 3] +
      "_" +
      name_arr[name_arr_length - 2] +
      "_" +
      name_arr[name_arr_length - 1];
    return suffix;
  };

  const delete_assignment = (item) => {
    delete_assignments_api(item)
      .then((result) => {
        OpenNotification("success", "Assignment deleted successfully!");
        get_assignments();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const staff_data = row.staff;
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  return (
    <div className="flex justify-center text-lg">
      {check_permission(permissions, EDIT) && (
        <Tooltip title={"Upload"}>
          <span
            className={`cursor-pointer  hover:text-blue-500 border p-[1px]`}
          >
            <HiOutlineUpload
              className="text-lg"
              onClick={() => {
                openDialog();
                setupd_data([]);
                setTimeout(() => {
                  setupd_data([
                    {
                      id: row.id,
                      class_id: JSON.stringify(row.class_id),
                      section_id: row.section_id,
                      subject_id: row.subject_id,
                      title: row.title,
                      assigned_by: staff_data?.id,
                      assigned_date: subtract_days(row.assigned_date, 1),
                      submission_date: subtract_days(row.submission_date, 1),
                      documents: row.documents,
                      suffix: GET_SUFFIX(row.documents.split(",")[0]),
                    },
                  ]);
                  setdocs_dialog(true);
                }, 5);
              }}
            />
          </span>
        </Tooltip>
      )}
      {check_permission(permissions, EDIT) && (
        <Tooltip title={"Edit"}>
          <span
            className={`cursor-pointer ml-1 hover:text-blue-500 border p-[1px]`}
          >
            <HiOutlinePencilAlt
              className="text-lg"
              onClick={() => {
                openDialog();
                setupd_data([]);
                setTimeout(() => {
                  setupd_data([
                    {
                      id: row.id,
                      class_id: JSON.stringify(row.class_id),
                      section_id: row.section_id,
                      subject_id: row.subject_id,
                      title: row.title,
                      assigned_by: staff_data?.id,
                      assigned_date: subtract_days(row.assigned_date, 1),
                      submission_date: subtract_days(row.submission_date, 1),
                      documents: row.documents,
                      suffix: GET_SUFFIX(row.documents.split(",")[0]),
                    },
                  ]);
                }, 5);
              }}
            />
          </span>
        </Tooltip>
      )}
      {check_permission(permissions, DELETE) && (
        <Tooltip title={"Delete"}>
          <span
            className={`ml-1 cursor-pointer  hover:text-red-500 border p-[1px]`}
          >
            <HiOutlineTrash
              className="text-lg"
              onClick={() => {
                Openconfirm_dialog(
                  "Delete Assignment",
                  "Do you want to delete the assignment?",
                  () => {
                    delete_assignment({
                      ...row,
                      documents: row.documents || null,
                    });
                  }
                );
              }}
            />
          </span>
        </Tooltip>
      )}
    </div>
  );
};

const AssignmentTable = ({
  setdocs_dialog,
  openDialog,
  assignment_arr,
  setassignment_arr,
  setupd_data,
  get_assignments,
  filterData,
  setfilterData,
}) => {
  const { pageIndex, pageSize, sort, query, total } = useSelector(
    (state) => state.assignemnts.data.tableData
  );
  const tableData = useMemo(
    () => ({ pageIndex, pageSize, sort, query, total }),
    [pageIndex, pageSize, sort, query, total]
  );
  const uiMatches = useMediaQuery("(min-width:1152px)");

  const columns = React.useMemo(
    () => [
      {
        Header: "#",
        // Header: <div style={{ textAlign: "left", marginLeft: "20px" }}> #</div>,
        // Header: <div style={{ textAlign: "left", marginLeft: "20px" }}> #</div>,
        width: "4%",
        accessor: "index",
        // sortable: true,
        Cell: (props) => (
          <div
            onClick={() => { }}
            style={{
              display: "flex",
              //   width: "40px",
              // paddingLeft: "10px",
              // paddingRight: "10px",
              // cursor: "pointer",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {get_table_index(pageSize, pageIndex, props.cell.row.index)}
          </div>
        ),
      },
      {
        Header: <div style={{ textAlign: "start" }}>Title</div>,
        // Header: "Title",
        width: "15%",
        accessor: "reg_no",
        sortable: false,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-start justify-start ">
              <span>{row.title}</span>
            </div>
          );
        },
      },
      {
        Header: <div style={{ textAlign: "start" }}>Assigned By</div>,
        width: "15%",
        accessor: "name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          const staff_data = row.staff;
          return (
            <div className="flex items-start justify-start ">
              <span style={{ fontWeight: row.student_type == 1 ? "bold" : "" }}>
                {staff_data?.name}
              </span>
            </div>
          );
        },
      },
      {
        Header: "Class",
        width: "13%",
        accessor: "doa",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          const class_data = row.m_class;
          const section_data = row.class_sections_table;
          return (
            <div className="flex items-center justify-center">
              {class_data?.class_name + "/" + section_data?.section}
            </div>
          );
        },
      },
      {
        Header: "Assigned",
        width: "11%",
        accessor: "assigned",
        Cell: (props) => {
          const row = props.row.original;
          const staff_data = row.staff;
          return (
            <div className="flex items-center justify-center ">
              {uiMatches ? (
                <span
                  style={{ fontWeight: row.student_type == 1 ? "bold" : "" }}
                >
                  {getFormattedDate(new Date(row?.assigned_date))}
                </span>
              ) : (
                <span
                  style={{ fontWeight: row.student_type == 1 ? "bold" : "" }}
                >
                  {new Date(row?.assigned_date)
                    .toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                    })
                    .replace(" ", "-")}
                </span>
              )}
            </div>
          );
        },
      },
      {
        Header: "Submission",
        width: "11%",
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center">
              {uiMatches ? (
                <span>{getFormattedDate(new Date(row?.submission_date))}</span>
              ) : (
                <span>
                  {new Date(row?.submission_date)
                    .toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                    })
                    .replace(" ", "-")}
                </span>
              )}
            </div>
          );
        },
      },
      {
        Header: "Due",
        width: "15%",
        Cell: (props) => {
          const row = props.row.original;
          const submissionDate = new Date(row.submission_date);
          const today = new Date();

          // Calculate the difference in time
          const timeDiff = submissionDate - today;
          // Convert the difference in milliseconds to days
          const dueDays = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

          return (
            <div className="flex items-center justify-center">
              <span className="ml-1">
                {dueDays > 0 ? `(Due in ${dueDays} days)` : `Archived`}
              </span>
            </div>
          );
        },
      },
      {
        Header: "Action",
        width: "10%",
        id: "action",
        accessor: (row) => row,
        Cell: (props) => (
          <ActionColumn
            row={props.row.original}
            data={assignment_arr}
            openDialog={openDialog}
            assignment_arr={assignment_arr}
            setassignment_arr={setassignment_arr}
            setupd_data={setupd_data}
            get_assignments={get_assignments}
            filterData={filterData}
            setfilterData={setfilterData}
            setdocs_dialog={setdocs_dialog}
          />
        ),
      },
    ],
    [assignment_arr]
  );
  const dispatch = useDispatch();
  const onPaginationChange = (page) => {
    const newTableData = cloneDeep(tableData);
    newTableData.pageIndex = page;
    newTableData.offset = (page - 1) * pageSize;
    dispatch(setTableData(newTableData));
  };

  const onselectChange = (e) => {
    const newTableData = cloneDeep(tableData);
    newTableData.pageSize = e;
    dispatch(setTableData(newTableData));
  };
  const bottom_filter = [
    {
      label: "All",
      value: 1,
    },
    {
      label: "Current",
      value: 2,
    },
    {
      label: "Archived",
      value: 3,
    },
  ];
  const [filter_value, setfilter_value] = useState(bottom_filter[0].value);
  return (
    assignment_arr?.length > 0 && (
      <Changed_DataTable
        columns={columns}
        data={assignment_arr}
        pagingData={tableData}
        onPaginationChange={onPaginationChange}
        onSelectChange={onselectChange}
        // pageSizes={[15, 25, 50, 100]}
        bottom_filter={bottom_filter}
        bottom_filter_value={filterData.bottom_filter_data}
        handlebottom_filterChange={(option) =>
          setfilterData((prevFilterData) => ({
            ...prevFilterData,
            bottom_filter_data: option.value,
          }))
        }
      />
    )
  );
};

export default AssignmentTable;