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
// import { useDispatch, useSelector } from "react-redux";
// // import { getOrders, setOrderList, setTableData, updateJobName } from '../store/dataSlice'
// // import { setSelectedRows, addRowItem, removeRowItem, setDeleteMode, setSelectedRow, setstatus } from '../store/stateSlice'
// import useThemeClass from "utils/hooks/useThemeClass";
// import { useNavigate } from "react-router-dom";
// import cloneDeep from "lodash/cloneDeep";
// import { getStudents, setTableData } from "./store/dataSlice";
// import { delete_students, leave_action_api } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import { addRowItem, removeRowItem, setSelectedRows } from "./store/stateSlice";
// import { AiOutlineCalculator } from "react-icons/ai";
// import { ImCheckmark } from "react-icons/im";
// import { MdCancel } from "react-icons/md";
// import { getFormattedDate, get_table_index } from "constants/app.constant";
// import { IoMdInformationCircleOutline } from "react-icons/io";
// import { FaCheckCircle } from "react-icons/fa";
// import { GiCancel } from "react-icons/gi";
// const ActionColumn = ({ row, leave_action, icon }) => {
//   const { textTheme } = useThemeClass();
//   const Tooltip_test = row?.status == 1 ? "Approve" : row?.status == 2 ? "Reject" : "Pending"
//   return (
//     <div
//       style={{
//         display: "flex",
//         width: "100%",
//         justifyContent: "center",
//         gap: 2,
//         alignItems: "center",
//       }}
//     >
//       <div className="mx-1">
//         <Tooltip title={Tooltip_test}>
//           {icon}
//         </Tooltip>
//       </div>
//       {(row.status == 2 || row.status == 0) && (
//         <Tooltip title={"Accept"}>
//           <span className={`cursor-pointer hover:${textTheme}`}>
//             <ImCheckmark
//               size={18}
//               onClick={() => {
//                 leave_action(row.id, 1, row?.promotion_table?.student?.fcm_id);
//               }}
//             />
//           </span>
//         </Tooltip>
//       )}

//       {(row.status == 1 || row.status == 0) && (
//         <Tooltip title={"Reject"}>
//           <span className={`cursor-pointer hover:${textTheme}`}>
//             <MdCancel
//               size={18}
//               onClick={() => {
//                 leave_action(row.id, 2, row?.promotion_table?.student?.fcm_id);
//               }}
//             />
//           </span>
//         </Tooltip>
//       )}
//     </div>
//   );
// };

// const StudentTable = ({ date_range, text, class_id }) => {
//   const data = useSelector((state) => state.leaveList.data.leaveList);
//   const { pageIndex, pageSize, sort, query, total } = useSelector(
//     (state) => state.leaveList.data.tableData
//   );
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const fetch_student_list = () => {
//     dispatch(
//       getStudents({
//         pageIndex,
//         pageSize,
//         sort,
//         date_range,
//         query: text.toLowerCase(),
//         status: class_id ? class_id : "",
//       })
//     );
//   };
//   // console.log(data);

//   const leave_action = (id, status, fcm_id) => {
//     leave_action_api({ ids: [id], status, fcm_id })
//       .then((res) => {
//         const msg = status == 1 ? "accepted" : "rejected";
//         OpenNotification("success", "Successfully " + msg + " request!");
//         fetch_student_list();
//       })
//       .catch((err) => {
//         console.log(err);
//         OpenNotification("danger", "Some error occured!");
//       });
//   };

//   const tableData = useMemo(
//     () => ({ pageIndex, pageSize, sort, query, total }),
//     [pageIndex, pageSize, sort, query, total]
//   );

//   useEffect(() => {
//     // Always call fetch_student_list when the other dependencies change

//     if (text) {
//       const debounceTimeout = setTimeout(() => {
//         fetch_student_list(); // Call the function after the 1 second delay
//       }, 1000); // 1-second debounce for text filter

//       return () => {
//         clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
//       };
//     } else {
//       // Call immediately if there is no text filter (page reload or other conditions)
//       fetch_student_list();
//     }
//   }, [pageIndex, pageSize, sort, text, class_id]);

//   useEffect(() => {
//     // Check if date_range has length and call fetch_student_list if it does
//     if (
//       date_range?.length > 0
//     ) {
//       fetch_student_list();
//     }
//   }, [date_range]); // This will only watch the date_range


//   const columns = React.useMemo(
//     () => [
//       {
//         Header: "#",
//         accessor: "index",
//         // sortable: true,
//         Cell: (props) => (
//           <div
//             onClick={() => { }}
//             style={{
//               display: "flex",
//               //   width: "40px",
//               paddingLeft: "0px",
//               cursor: "pointer",
//               alignItems: "center",
//               justifyContent: "center",
//             }}
//           >
//             {get_table_index(pageSize, pageIndex, props.cell.row.index)}
//           </div>
//         ),
//       },
//       {
//         Header: <div style={{ minWidth: "70px" }}>Reg No.</div>,
//         accessor: "reg_no",
//         sortable: false,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div
//               className="flex items-center justify-center "
//               onClick={() => {
//                 navigate("/student-profile", {
//                   state: row,
//                 });
//               }}
//             >
//               <span>{row?.promotion_table?.student?.st_id}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Name",
//         // accessor: "name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div
//               className="flex items-center justify-center "
//             // onClick={() => {
//             // 	navigate("/student-profile", {
//             // 		state: row
//             // 	})
//             // }}
//             >
//               <span style={{ fontWeight: row?.student_type == 1 ? "bold" : "" }}>
//                 {row?.promotion_table?.student?.name}
//               </span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Class",
//         // accessor: "name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div
//               className="flex items-center justify-center "
//             >
//               <span style={{ fontWeight: row?.student_type == 1 ? "bold" : "" }}>
//                 {row?.promotion_table?.class_name}{"/"}{row?.promotion_table?.section_name}
//               </span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Duration",
//         // accessor: "name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           const leave_from = new Date(row.leave_from).setHours(0, 0, 0, 0);
//           const leave_to = new Date(row.leave_to).setHours(0, 0, 0, 0);
//           const dur = (leave_to - leave_from) / (1000 * 60 * 60 * 24);
//           return (
//             <div className="flex items-center justify-center">
//               <span>{dur > 0 ? dur : 1}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "From DATE",
//         accessor: "leave_from",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-center">
//               {getFormattedDate(new Date(row?.leave_from))}
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Reason",
//         accessor: "leave_purpose",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-center">
//               {row?.leave_purpose}
//             </div>
//           );
//         },
//       },
//       {
//         Header: "",
//         accessor: "status",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;

//           const isAccepted = row.status == 1;
//           const isRejected = row.status == 2;

//           const icon = isAccepted ? (
//             <FaCheckCircle size={20} className="text-green-500" />
//           ) : isRejected ? (
//             <GiCancel size={20} className="text-red-500" />
//           ) : (
//             <IoMdInformationCircleOutline size={20} className="text-yellow-500" />
//           );


//           const colorClass = isAccepted
//             ? "text-green-500"
//             : isRejected
//               ? "text-red-500"
//               : "text-yellow-500";

//           return (
//             <div className="flex flex-row">

//               <ActionColumn
//                 icon={icon}
//                 row={props.row.original}
//                 data={data}
//                 leave_action={leave_action}
//               />
//             </div>
//           );
//         }
//       },
//       // {
//       //   Header: "Action",
//       //   id: "action",
//       //   accessor: (row) => row,
//       //   Cell: (props) => (
//       //     <ActionColumn
//       //       row={props.row.original}
//       //       data={data}
//       //       leave_action={leave_action}
//       //     />
//       //   ),
//       // },
//     ],
//     []
//   );

//   const onPaginationChange = (page) => {
//     // alert(page);
//     const newTableData = cloneDeep(tableData);
//     newTableData.pageIndex = page;
//     dispatch(setTableData(newTableData));
//   };

//   const onRowSelect = (checked, row) => {

//     if (checked) {
//       dispatch(addRowItem([row.id]));
//     } else {
//       dispatch(removeRowItem(row.id));
//     }
//   };

//   const onAllRowSelect = useCallback(
//     (checked, rows) => {
//       if (checked) {
//         const originalRows = rows.map((row) => row.original);
//         const selectedIds = [];
//         originalRows.forEach((row) => {
//           selectedIds.push(row.id);
//         });
//         dispatch(setSelectedRows(selectedIds));
//       } else {
//         dispatch(setSelectedRows([]));
//       }
//     },
//     [dispatch]
//   );

//   return (
//     data?.length > 0 && (
//       <Changed_DataTable
//         columns={columns}
//         data={data}
//         pagingData={tableData}
//         onPaginationChange={onPaginationChange}
//         onCheckBoxChange={onRowSelect}
//         onIndeterminateCheckBoxChange={onAllRowSelect}
//         selectBoxStyle={{
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//         }}
//       />
//     )
//   );
// };

// export default StudentTable;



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
import { useDispatch, useSelector } from "react-redux";
// import { getOrders, setOrderList, setTableData, updateJobName } from '../store/dataSlice'
// import { setSelectedRows, addRowItem, removeRowItem, setDeleteMode, setSelectedRow, setstatus } from '../store/stateSlice'
import useThemeClass from "utils/hooks/useThemeClass";
import { useNavigate } from "react-router-dom";
import cloneDeep from "lodash/cloneDeep";
import { getStudents, setTableData } from "./store/dataSlice";
import { delete_students, leave_action_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { addRowItem, removeRowItem, setSelectedRows } from "./store/stateSlice";
import { AiOutlineCalculator } from "react-icons/ai";
import { ImCheckmark } from "react-icons/im";
import { MdCancel } from "react-icons/md";
import { getFormattedDate, get_table_index } from "constants/app.constant";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { FaCheckCircle } from "react-icons/fa";
import { GiCancel } from "react-icons/gi";
import { useMediaQuery } from "@mui/material";

const ActionColumn = ({ row, leave_action, icon }) => {
  const { textTheme } = useThemeClass();
  const Tooltip_test =
    row?.status == 1 ? "Approve" : row?.status == 2 ? "Reject" : "Pending";
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        justifyContent: "center",
        gap: 2,
        alignItems: "center",
      }}
    >
      <div className="mx-1">
        <Tooltip title={Tooltip_test}>{icon}</Tooltip>
      </div>
      {(row.status == 2 || row.status == 0) && (
        <Tooltip title={"Accept"}>
          <span className={`cursor-pointer hover:${textTheme}`}>
            <ImCheckmark
              size={18}
              onClick={() => {
                leave_action(row.id, 1);
              }}
            />
          </span>
        </Tooltip>
      )}

      {(row.status == 1 || row.status == 0) && (
        <Tooltip title={"Reject"}>
          <span className={`cursor-pointer hover:${textTheme}`}>
            <MdCancel
              size={18}
              onClick={() => {
                leave_action(row.id, 2);
              }}
            />
          </span>
        </Tooltip>
      )}
    </div>
  );
};

const StudentTable = ({ date_range, text, class_id }) => {
  const uiMatches = useMediaQuery("(min-width:1152px)");
  const data = useSelector((state) => state.leaveList.data.leaveList);
  const { pageIndex, pageSize, sort, query, total } = useSelector(
    (state) => state.leaveList.data.tableData
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const fetch_student_list = () => {
    dispatch(
      getStudents({
        pageIndex,
        pageSize,
        sort,
        date_range,
        query: text.toLowerCase(),
        status: class_id ? class_id : "",
      })
    );
  };
  // console.log(data);

  const leave_action = (id, status) => {
    leave_action_api({ ids: [id], status })
      .then((res) => {
        const msg = status == 1 ? "accepted" : "rejected";
        OpenNotification("success", "Successfully " + msg + " request!");
        fetch_student_list();
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured!");
      });
  };

  const tableData = useMemo(
    () => ({ pageIndex, pageSize, sort, query, total }),
    [pageIndex, pageSize, sort, query, total]
  );

  useEffect(() => {
    // Always call fetch_student_list when the other dependencies change

    if (text) {
      const debounceTimeout = setTimeout(() => {
        fetch_student_list(); // Call the function after the 1 second delay
      }, 1000); // 1-second debounce for text filter

      return () => {
        clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
      };
    } else {
      // Call immediately if there is no text filter (page reload or other conditions)
      fetch_student_list();
    }
  }, [pageIndex, pageSize, sort, text, class_id]);

  useEffect(() => {
    // Check if date_range has length and call fetch_student_list if it does
    if (date_range?.length > 0) {
      fetch_student_list();
    }
  }, [date_range]); // This will only watch the date_range

  const columns = React.useMemo(
    () => [
      {
        Header: "#",
        width: "4%",
        accessor: "index",
        // sortable: true,
        Cell: (props) => (
          <div
            onClick={() => {}}
            style={{
              display: "flex",
              //   width: "40px",
              paddingLeft: "0px",
              cursor: "pointer",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {get_table_index(pageSize, pageIndex, props.cell.row.index)}
          </div>
        ),
      },
      ...(uiMatches
        ? [
            {
              Header: "Reg No.",
              width: "10%",
              accessor: "reg_no",
              sortable: false,
              Cell: (props) => {
                const row = props.row.original;

                return (
                  <div
                    className="flex items-center justify-center "
                    onClick={() => {
                      navigate("/student-profile", {
                        state: row,
                      });
                    }}
                  >
                    <span>{row?.promotion_table?.student?.st_id}</span>
                  </div>
                );
              },
            },
          ]
        : [
            {
              // Header: <div style={{ minWidth: "70px" }}>Reg No.</div>,
              Header: "Reg No.",
              width: "8%",
              accessor: "reg_no",
              sortable: false,
              Cell: (props) => {
                const row = props.row.original;
                const student = row.promotion_table?.student;
                let stId = "";
                if (student?.st_id) {
                  const cleaned = student?.st_id.replace("ST-", "");
                  stId = Number(cleaned).toString();
                }

                const scholarNo = student?.scholar_no
                  ? `/${student.scholar_no}`
                  : "";

                return (
                  <div
                    className="flex items-center justify-center "
                    onClick={() => {
                      navigate("/student-profile", {
                        state: row,
                      });
                    }}
                  >
                    {/* <span>{row?.promotion_table?.student?.st_id}</span> */}
                    <span>
                      {stId || scholarNo ? `${stId}${scholarNo}` : ""}
                    </span>
                  </div>
                );
              },
            },
          ]),
      {
        Header: <div className="text-left">Name</div>,
        width: "15%",
        accessor: "name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div
              className="flex items-center justify-start"
              // onClick={() => {
              // 	navigate("/student-profile", {
              // 		state: row
              // 	})
              // }}
            >
              <span
                style={{ fontWeight: row?.student_type == 1 ? "bold" : "" }}
              >
                {row?.promotion_table?.student?.name}
              </span>
            </div>
          );
        },
      },
      {
        Header: "Class",
        width: "12%",
        // accessor: "name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center ">
              <span
                style={{ fontWeight: row?.student_type == 1 ? "bold" : "" }}
              >
                {row?.promotion_table?.class_name}
                {"/"}
                {row?.promotion_table?.section_name}
              </span>
            </div>
          );
        },
      },
      {
        Header: "Duration",
        width: "8%",
        // accessor: "name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          const leave_from = new Date(row.leave_from).setHours(0, 0, 0, 0);
          const leave_to = new Date(row.leave_to).setHours(0, 0, 0, 0);
          const dur = (leave_to - leave_from) / (1000 * 60 * 60 * 24);
          return (
            <div className="flex items-center justify-center">
              <span>{dur > 0 ? dur : 1}</span>
            </div>
          );
        },
      },
      {
        Header: "From DATE",
        width: "10%",
        accessor: "leave_from",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center">
              {getFormattedDate(new Date(row?.leave_from))}
            </div>
          );
        },
      },
      {
        Header: "Reason",
        width: "12%",
        accessor: "leave_purpose",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center">
              {row?.leave_purpose}
            </div>
          );
        },
      },
      {
        Header: "",
        width: "10%",
        accessor: "status",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;

          const isAccepted = row.status == 1;
          const isRejected = row.status == 2;

          const icon = isAccepted ? (
            <FaCheckCircle size={20} className="text-green-500" />
          ) : isRejected ? (
            <GiCancel size={20} className="text-red-500" />
          ) : (
            <IoMdInformationCircleOutline
              size={20}
              className="text-yellow-500"
            />
          );

          const colorClass = isAccepted
            ? "text-green-500"
            : isRejected
            ? "text-red-500"
            : "text-yellow-500";

          return (
            <div className="flex flex-row">
              <ActionColumn
                icon={icon}
                row={props.row.original}
                data={data}
                leave_action={leave_action}
              />
            </div>
          );
        },
      },
      // {
      //   Header: "Action",
      //   id: "action",
      //   accessor: (row) => row,
      //   Cell: (props) => (
      //     <ActionColumn
      //       row={props.row.original}
      //       data={data}
      //       leave_action={leave_action}
      //     />
      //   ),
      // },
    ],
    []
  );

  const onPaginationChange = (page) => {
    // alert(page);
    const newTableData = cloneDeep(tableData);
    newTableData.pageIndex = page;
    dispatch(setTableData(newTableData));
  };

  const onRowSelect = (checked, row) => {
    console.log({ checked, row });
    if (checked) {
      dispatch(addRowItem([row.id]));
    } else {
      dispatch(removeRowItem(row.id));
    }
  };

  const onAllRowSelect = useCallback(
    (checked, rows) => {
      if (checked) {
        const originalRows = rows.map((row) => row.original);
        const selectedIds = [];
        originalRows.forEach((row) => {
          selectedIds.push(row.id);
        });
        dispatch(setSelectedRows(selectedIds));
      } else {
        dispatch(setSelectedRows([]));
      }
    },
    [dispatch]
  );

  return (
    data?.length > 0 && (
      <Changed_DataTable
        columns={columns}
        data={data}
        pagingData={tableData}
        onPaginationChange={onPaginationChange}
        onCheckBoxChange={onRowSelect}
        onIndeterminateCheckBoxChange={onAllRowSelect}
        selectBoxStyle={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
    )
  );
};

export default StudentTable;