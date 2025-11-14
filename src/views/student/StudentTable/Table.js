// import React, { useEffect, useCallback, useMemo, useState } from "react";
// import { Dropdown, Tooltip } from "components/ui";
// import { Changed_DataTable, DataTable } from "components/shared";
// import {
//   HiOutlineDotsVertical,
//   HiOutlineEye,
//   HiOutlineEyeOff,
//   HiOutlinePencilAlt,
//   HiOutlineTrash,
// } from "react-icons/hi";
// import { useDispatch, useSelector } from "react-redux";
// import useThemeClass from "utils/hooks/useThemeClass";
// import { useLocation, useNavigate } from "react-router-dom";
// import cloneDeep from "lodash/cloneDeep";
// import { getStudents, setSortedColumn, setTableData } from "./store/dataSlice";
// import {
//   delete_students,
//   get_student_table_details_api,
//   reset_student_pass,
//   upd_student_status_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import { setStudentList } from "./store/dataSlice";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import { addRowItem, removeRowItem, setSelectedRows } from "./store/stateSlice";
// import { AiOutlineCalculator } from "react-icons/ai";
// import { MdLockReset } from "react-icons/md";
// import {
//   SCHOOL_DATA_ENCRYPTION_KEY,
//   check_permission,
//   getFormattedDate,
//   getPermissionsByPath,
//   get_table_index,
//   limit_check,
// } from "constants/app.constant";
// import CryptoJS from "crypto-js";
// import { get_st_img_name } from "utilities/getst_img_name";

// const orderStatusColor = {
//   0: {
//     label: "Paid",
//     dotClass: "bg-emerald-500",
//     textClass: "text-emerald-500",
//   },
//   1: {
//     label: "Pending",
//     dotClass: "bg-amber-500",
//     textClass: "text-amber-500",
//   },
//   2: { label: "Failed", dotClass: "bg-red-500", textClass: "text-red-500" },
// };

// const StudentColumn = (props) => {
//   const { textTheme } = useThemeClass();
//   const navigate = useNavigate();
//   return (
//     <span
//       className={`cursor-pointer select-none font-semibold hover:${textTheme}`}
//     >
//       #{props.id}
//     </span>
//   );
// };
// const ActionColumn = ({ row, ups_student_status }) => {
//   const { textTheme } = useThemeClass();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const data = useSelector((state) => state.studentList.data.studentList);
//   const tableData = useSelector((state) => state.studentList.data.tableData);
//   const { pathname } = useLocation();
//   const permissions = getPermissionsByPath(pathname);

//   return (
//     <div className="flex justify-center text-lg">
//       <Dropdown
//         renderTitle={<HiOutlineDotsVertical className="cursor-pointer" />}
//         placement="middle-end-bottom"
//         title="Hover"
//         trigger="hover"
//       >
//         <Dropdown.Item eventKey="a" c>
//           <div style={{ display: "flex", alignItems: "center" }}>
//             {check_permission(permissions, '1') &&
//               <>
//                 {row.promotion_table.status ? (
//                   <Tooltip title={"Edit"}>
//                     <span
//                       className={`cursor-pointer p-2 hover:${textTheme}`}
//                       onClick={() => {
//                         get_student_table_details_api({
//                           reg_no: row.id,
//                         })
//                           .then((res) => {
//                             navigate("/student-registration", {
//                               state: {
//                                 ...res.data[0],
//                                 reg_no: res.data[0]?.id,
//                                 first_time: false,
//                                 student_type_2:
//                                   row?.promotion_table?.student_type_2,
//                               },
//                             });
//                             // console.log('res?.data[0]?.promotion_table',row?.promotion_table?.student_type_2);
//                           })
//                           .catch((err) => {
//                             console.log(err);
//                           });
//                       }}
//                     >
//                       <HiOutlinePencilAlt />
//                     </span>
//                   </Tooltip>
//                 ) : null}
//               </>
//             }
//             {check_permission(permissions, '2') &&
//               <Tooltip title={"Delete"}>
//                 <span
//                   className={`cursor-pointer p-2 hover:${textTheme}`}
//                   onClick={(e) => {
//                     e.preventDefault();
//                     Openconfirm_dialog(
//                       "Delete Student",
//                       "Do you want to delete this student",
//                       () => {
//                         delete_students({ students: [row.id] })
//                           .then((res) => {
//                             console.log(res);
//                             OpenNotification(
//                               "success",
//                               "Successfully deleted student"
//                             );
//                             dispatch(
//                               setStudentList(
//                                 data.filter((item) => {
//                                   return item != row;
//                                 })
//                               )
//                             );
//                             dispatch(
//                               setTableData({
//                                 ...tableData,
//                                 total: tableData.total - 1,
//                               })
//                             );
//                           })
//                           .catch((err) => {
//                             console.log(err);
//                           });
//                       }
//                     );
//                   }}
//                 >
//                   <HiOutlineTrash />
//                 </span>
//               </Tooltip>
//             }
//             {check_permission(permissions, '3') &&
//               <Tooltip
//                 title={row.promotion_table.status == 1 ? "Active" : "Disabled"}
//               >
//                 <span
//                   onClick={() => {
//                     ups_student_status(
//                       row.promotion_table?.id,
//                       row.promotion_table.status == 1 ? 0 : 1
//                     );
//                   }}
//                   className={`cursor-pointer p-2 hover:${textTheme}`}
//                 >
//                   {row.promotion_table.status == 0 ? (
//                     <HiOutlineEyeOff />
//                   ) : (
//                     <HiOutlineEye />
//                   )}
//                 </span>
//               </Tooltip>
//             }
//             {/* {row.promotion_table.status ? (
//               <Tooltip title={"Fee"}>
//                 <span
//                   className={`cursor-pointer p-2 hover:${textTheme}`}
//                   onClick={() => {
//                     navigate("/student-fees", {
//                       state: {
//                         reg_no: row.id,
//                       },
//                     });
//                   }}
//                 >
//                   <AiOutlineCalculator />
//                 </span>
//               </Tooltip>
//             ) : null} */}
//             {row.promotion_table.status ? (
//               <Tooltip title={"Forget password"}>
//                 <span
//                   className={`cursor-pointer p-2 hover:${textTheme}`}
//                   onClick={() => {
//                     const param = {
//                       reg_no: row?.id,
//                       email: row?.primary_email,
//                       name: row?.name,
//                     };
//                     reset_student_pass(param)
//                       .then((res) => {
//                         if (res) {
//                           OpenNotification(
//                             "success",
//                             "Password Reset Successfully!"
//                           );
//                         }
//                       })
//                       .catch((err) => { });
//                   }}
//                 >
//                   <MdLockReset size={20} />
//                 </span>
//               </Tooltip>
//             ) : null}
//           </div>
//         </Dropdown.Item>
//       </Dropdown>
//     </div>
//   );
// };

// const StudentTable = ({ date_range, text, class_id, classes }) => {
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};
//   const db_name = parsed_user_data.db_name;
//   const data = useSelector((state) => state.studentList.data.studentList);
//   const { pageIndex, pageSize, sort, query, total, val, cat_filter, religion_filter } = useSelector(
//     (state) => state.studentList.data.tableData
//   );
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const [cat_filter_value, setcat_filter_value] = useState()
//   const [religion_filter_value, setreligion_filter_value] = useState()
//   const fetch_student_list = () => {
//     dispatch(
//       getStudents({
//         pageIndex,
//         pageSize,
//         sort,
//         date_range,
//         query: text.toLowerCase(),
//         classes,
//         student_type: val,
//         class_text: class_id ? JSON.stringify(class_id) : "",
//         cat_filter: cat_filter_value,
//         religion_filter: religion_filter_value
//       })
//     );
//   };


//   // console.log(data);

//   const tableData = useMemo(
//     () => ({ pageIndex, pageSize, sort, query, total }),
//     [pageIndex, pageSize, sort, query, total]
//   );

//   useEffect(() => {
//     let delayFetch;

//     if (text) {
//       // Only apply delay when `text` changes
//       delayFetch = setTimeout(() => {
//         fetch_student_list();
//       }, 1000);
//     } else {
//       // Immediate fetch for other dependencies
//       fetch_student_list();
//     }

//     // Cleanup timeout if `text` changes before the timeout completes
//     return () => clearTimeout(delayFetch);

//     // Run effect when any of these dependencies change
//   }, [dispatch, pageIndex, pageSize, sort, text, date_range, classes, cat_filter, religion_filter]);

//   const ups_student_status = (id, status) => {
//     upd_student_status_api({ id, status }).then((res) => {
//       OpenNotification(
//         "success",
//         "Student " + (status == 1 ? "activated" : "disabled") + " successfully"
//       );
//       // dispatch(setSelectedRows([]));
//       fetch_student_list();
//     });
//   };

//   const columns = React.useMemo(
//     () => [
//       {
//         Header: <div style={{ width: "40px" }}>#</div>,
//         id: "action2",
//         Cell: (props) => {
//           const row = props.row.original;

//           return (
//             <div className="flex items-center justify-center hover:underline cursor-pointer w-[40px]">
//               <span>
//                 {get_table_index(pageSize, pageIndex, props.cell.row.index)}
//               </span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: <div className="w-full text-center">Reg No.</div>,
//         accessor: "st_id",
//         sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div
//               className="flex items-center justify-center cursor-pointer"
//               onClick={() => {
//                 navigate("/student-profile", {
//                   state: row,
//                 });
//               }}
//             >
//               <span className="hover:underline ">{row.st_id}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: <div className="w-full text-center">Scholar No.</div>,
//         accessor: "scholar_no",
//         sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div
//               className="flex items-center justify-center cursor-pointer"
//               onClick={() => {
//                 navigate("/student-profile", {
//                   state: row,
//                 });
//               }}
//             >
//               <span className="hover:underline ">{row.scholar_no}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: <div style={{ textAlign: "start" }}>Name</div>,
//         accessor: "name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;

//           return (
//             <div
//               className="flex items-center justify-start hover:underline cursor-pointer gap-3"
//               onClick={() => {
//                 navigate("/student-profile", {
//                   state: {
//                     ...row,
//                     reg_no: row.id,
//                   },
//                 });
//               }}
//             >
//               <img
//                 src={get_st_img_name(row?.profile_pic, db_name)}
//                 style={{
//                   height: "26px",
//                   width: "26px",
//                   borderRadius: "50%",
//                   border: row.promotion_table.management
//                     ? "2px solid seagreen"
//                     : "2px solid #c9c9c9",
//                 }}
//               />
//               <span
//                 style={{ fontWeight: row.promotion_table.management && "800" }}
//               >
//                 {row.name}
//               </span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: <div style={{ textAlign: "start" }}>Father Name</div>,
//         accessor: "father_name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-start">
//               <span>{row.father_name}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Class",
//         accessor: "class",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-center">
//               <span>
//                 {row.promotion_table.class_name +
//                   " (" +
//                   row.promotion_table.section_name +
//                   ")"}
//               </span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Sex",
//         accessor: "gender",
//         sortable: true,
//         Cell: (props) => {
//           const { gender } = props.row.original;
//           return (
//             <div className="flex items-center justify-center">
//               <span>{gender == 1 ? "M" : gender == 2 ? "F" : "O"}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "DOA",
//         accessor: "doa",
//         sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-center">
//               {/* {new Date(row.doa).toDateString().slice(4, 15)} */}
//               {getFormattedDate(new Date(row.doa))}
//             </div>
//           );
//         },
//       },
//       {
//         Header: "DOB",
//         accessor: "dob",
//         sortable: true,
//         Cell: (props) => {
//           const { dob } = props.row.original;
//           return (
//             <div className="flex items-center justify-center">
//               <span>
//                 {/* {new Date(dob).toDateString().slice(4, 15)} */}
//                 {getFormattedDate(new Date(dob))}
//               </span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Phone",
//         accessor: "category",
//         // sortable: true,
//         Cell: (props) => {
//           const { category } = props.row.original;
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-center">
//               {row.primary_contact == 1
//                 ? row.father_phone
//                 : row.primary_contact == 2
//                   ? row.mother_phone
//                   : row.guardian_phone}
//             </div>
//           );
//         },
//       },
//       {
//         Header: "",
//         id: "action",
//         accessor: (row) => row,
//         Cell: (props) => (
//           <ActionColumn
//             row={props.row.original}
//             data={data}
//             ups_student_status={ups_student_status}
//           />
//         ),
//       },
//     ],
//     [pageSize, pageIndex]
//   );
//   const onPaginationChange = (page) => {
//     const newTableData = cloneDeep(tableData);
//     newTableData.pageIndex = page;
//     newTableData.val = val;
//     newTableData.religion_filter = "";
//     newTableData.cat_filter = "";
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
//       // console.log({ checked, rows });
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

//   const onselectChange = (e) => {
//     const newTableData = cloneDeep(tableData);
//     newTableData.pageIndex = 1;
//     newTableData.pageSize = e;
//     newTableData.val = val;
//     // limit_check(total, e) &&
//     dispatch(setTableData(newTableData));
//   };
//   // const PaginationDropdown = ({ totalRecords }) => {
//   //   const [selectedValue, setSelectedValue] = useState(15);
//   //   const options = [15, 30, 50, 100];

//   //   const handleChange = (e) => {
//   //     setSelectedValue(Number(e.target.value));
//   //   };

//   //   return (
//   //     <select value={selectedValue} onChange={handleChange}>
//   //       {options.map((option) => (
//   //         <option key={option} value={option} disabled={option > totalRecords}>
//   //           {option}
//   //         </option>
//   //       ))}
//   //     </select>
//   //   );
//   // };

//   const onSort = (sort, sortingColumn) => {
//     const newTableData = cloneDeep(data);

//     newTableData.sort((a, b) => {
//       const valueA = a[sortingColumn.id];
//       const valueB = b[sortingColumn.id];
//       if (sort.order === "asc") {
//         return valueA > valueB ? 1 : valueA < valueB ? -1 : 0;
//       } else if (sort.order === "desc") {
//         return valueA < valueB ? 1 : valueA > valueB ? -1 : 0;
//       } else {
//         return 0; // If sort type is neither 'asc' nor 'desc', do nothing
//       }
//     });
//     dispatch(setStudentList(newTableData));
//   };
//   const cat_options = [
//     { label: "All", value: "" },
//     { label: "OBC", value: "OBC" },
//     { label: "SC", value: "SC" },
//     { label: "General", value: "General" },
//     { label: "ST", value: "ST" },
//     { label: "EWS", value: "EWS" },
//   ];

//   const religion_options = [
//     { label: "All", value: "" },
//     { label: "Hindu", value: "Hindu" },
//     { label: "Islam", value: "Islam" },
//     { label: "Christian", value: "Christian" },
//     { label: "Sikh", value: "Sikh" },
//     { label: "Jain", value: "Jain" },
//     { label: "Budhism", value: "Budhism" },
//     { label: "Other", value: "Other" },
//   ];




//   return (
//     // data?.length > 0 && (
//     <>
//       <Changed_DataTable
//         paddingBottom="6px"
//         paddingTop="6px"
//         columns={columns}
//         data={data}
//         selectable
//         pagingData={tableData}
//         onPaginationChange={onPaginationChange}
//         onSelectChange={onselectChange}
//         onCheckBoxChange={onRowSelect}
//         onIndeterminateCheckBoxChange={onAllRowSelect}
//         selectBoxStyle={{
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//         }}
//         // pageSizes={[15, 25, 50, 100]}
//         onSort={onSort}
//         cat_options={cat_options}
//         religion_options={religion_options}
//         cat_filter_value={cat_filter}
//         religion_filter_value={religion_filter}
//         handlereligion_filterChange={(e) => {
//           const newTableData = cloneDeep(tableData);
//           newTableData.religion_filter = e?.value;
//           newTableData.cat_filter = "";
//           newTableData.pageIndex = 1;
//           dispatch(setTableData(newTableData));
//           setreligion_filter_value(e?.value)
//         }}
//         handlecat_filterChange={(e) => {
//           const newTableData = cloneDeep(tableData);
//           newTableData.cat_filter = e?.value;
//           newTableData.religion_filter = "";
//           newTableData.pageIndex = 1;
//           dispatch(setTableData(newTableData));
//           setcat_filter_value(e?.value)
//         }}
//       />
//     </>
//     // )
//   );
// };

// export default StudentTable;







//------------------------
import React, { useEffect, useCallback, useMemo, useState, useRef } from "react";
import { Dropdown, Spinner, Tooltip } from "components/ui";
import { Changed_DataTable, DataTable } from "components/shared";
import {
  HiOutlineDotsVertical,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlinePencilAlt,
  HiOutlineTrash,
} from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import useThemeClass from "utils/hooks/useThemeClass";
import { useLocation, useNavigate } from "react-router-dom";
import cloneDeep from "lodash/cloneDeep";
import { getStudents, setTableData } from "./store/dataSlice";
import {
  delete_students,
  get_student_table_details_api,
  reset_student_pass,
  upd_student_status_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { setStudentList } from "./store/dataSlice";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { addRowItem, removeRowItem, setSelectedRows } from "./store/stateSlice";
import { MdLockReset } from "react-icons/md";
import {
  SCHOOL_DATA_ENCRYPTION_KEY,
  check_permission,
  getFormattedDate,
  getPermissionsByPath,
  get_table_index,
} from "constants/app.constant";
import CryptoJS from "crypto-js";
import { get_st_img_name } from "utilities/getst_img_name";
import { useMediaQuery } from "@mui/material";
import { debounce } from "lodash";
const ActionColumn = ({ row, ups_student_status }) => {
  const { textTheme } = useThemeClass();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const data = useSelector((state) => state.studentList.data.studentList);
  const tableData = useSelector((state) => state.studentList.data.tableData);
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  return (
    <div className="flex justify-center text-lg">
      <Dropdown
        renderTitle={<HiOutlineDotsVertical className="cursor-pointer" />}
        placement="bottom-end"
        title="Hover"
        trigger="hover"
      >
        <Dropdown.Item eventKey="a" c>
          <div style={{ display: "flex", alignItems: "center" }}>
            {check_permission(permissions, "1") && (
              <>
                {row.promotion_table.status ? (
                  <Tooltip title={"Edit"}>
                    <span
                      className={`cursor-pointer p-2 hover:${textTheme}`}
                      onClick={() => {
                        get_student_table_details_api({
                          reg_no: row.id,
                        })
                          .then((res) => {
                            navigate("/student-registration", {
                              state: {
                                ...res.data[0],
                                reg_no: res.data[0]?.id,
                                first_time: false,
                                student_type_2:
                                  row?.promotion_table?.student_type_2,
                                st_id: row?.st_id
                              },
                            });
                          })
                          .catch((err) => {
                            console.log(err);
                          });
                      }}
                    >
                      <HiOutlinePencilAlt />
                    </span>
                  </Tooltip>
                ) : null}
              </>
            )}
            {check_permission(permissions, "2") && (
              <Tooltip title={"Delete"}>
                <span
                  className={`cursor-pointer p-2 hover:${textTheme}`}
                  onClick={(e) => {
                    e.preventDefault();
                    Openconfirm_dialog(
                      "Delete Student",
                      "Do you want to delete this student",
                      () => {
                        delete_students({ students: [row.id] })
                          .then((res) => {
                            console.log(res);
                            OpenNotification(
                              "success",
                              "Successfully deleted student"
                            );
                            dispatch(
                              setStudentList(
                                data.filter((item) => {
                                  return item != row;
                                })
                              )
                            );
                            dispatch(
                              setTableData({
                                ...tableData,
                                total: tableData.total - 1,
                              })
                            );
                          })
                          .catch((err) => {
                            console.log(err);
                          });
                      }
                    );
                  }}
                >
                  <HiOutlineTrash />
                </span>
              </Tooltip>
            )}
            {check_permission(permissions, "3") && (
              <Tooltip
                title={row.promotion_table.status == 1 ? "Active" : "Disabled"}
              >
                <span
                  onClick={() => {
                    ups_student_status(
                      row.promotion_table?.id,
                      row.promotion_table.status == 1 ? 0 : 1
                    );
                  }}
                  className={`cursor-pointer p-2 hover:${textTheme}`}
                >
                  {row.promotion_table.status == 0 ? (
                    <HiOutlineEyeOff />
                  ) : (
                    <HiOutlineEye />
                  )}
                </span>
              </Tooltip>
            )}
            {row.promotion_table.status ? (
              <Tooltip title={"Forget password"}>
                <span
                  className={`cursor-pointer p-2 hover:${textTheme}`}
                  onClick={() => {
                    if (!row?.primary_email) {
                      OpenNotification(
                        "danger",
                        "Primary Email is not set"
                      );
                      return
                    }
                    const param = {
                      reg_no: row?.id,
                      email: row?.primary_email,
                      name: row?.name,
                      fcm_id: row?.fcm_id
                    };
                    reset_student_pass(param)
                      .then((res) => {
                        if (res) {
                          OpenNotification(
                            "success",
                            "Password Reset Successfully!"
                          );
                        }
                      })
                      .catch((err) => { });
                  }}
                >
                  <MdLockReset size={20} />
                </span>
              </Tooltip>
            ) : null}
          </div>
        </Dropdown.Item>
      </Dropdown>
    </div>
  );
};

const StudentTable = ({ date_range, text, class_id, classes }) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = useMemo(() => {
    if (!user) return {};
    return JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)
    );
  }, [user]);

  const db_name = parsed_user_data.db_name;
  const data = useSelector((state) => state.studentList.data.studentList);
  const {
    pageIndex,
    pageSize,
    sort,
    query,
    total,
    val,
    cat_filter,
    religion_filter,
  } = useSelector((state) => state.studentList.data.tableData);
  const loading = useSelector((state) => state.studentList.data.loading);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [cat_filter_value, setcat_filter_value] = useState();
  const [religion_filter_value, setreligion_filter_value] = useState();
  const fetch_student_list = useCallback(
    debounce(() => {
      dispatch(
        getStudents({
          pageIndex,
          pageSize,
          sort,
          date_range,
          query: text.toLowerCase(),
          classes,
          student_type: val,
          class_text: class_id ? JSON.stringify(class_id) : "",
          cat_filter: cat_filter_value,
          religion_filter: religion_filter_value,
        })
      );
    }, 100),
    [
      dispatch,
      pageIndex,
      pageSize,
      sort,
      date_range,
      text,
      val,
      class_id,
      classes,
      cat_filter_value,
      religion_filter_value,
    ]
  );


  const tableData = useMemo(
    () => ({ pageIndex, pageSize, sort, query, total }),
    [pageIndex, pageSize, sort, query, total]
  );




  const firstRenderSkipped = useRef(false);


  // const 
  const location = useLocation();

  useEffect(() => {
    if (location.state?.fromProfileBack && !firstRenderSkipped.current) {
      firstRenderSkipped.current = true; // mark skip done
      window.history.replaceState({}, document.title);

      // ✅ only skip if redux already has data
      if (data?.length > 0) {
        return;
      }
    }

    let delayFetch;
    if (text) {
      delayFetch = setTimeout(() => {
        fetch_student_list();
      }, 500);
    } else {
      fetch_student_list();
    }

    return () => clearTimeout(delayFetch);
  }, [
    dispatch,
    pageIndex,
    pageSize,
    sort,
    text,
    date_range,
    classes,
    cat_filter,
    religion_filter,
  ]);


  const ups_student_status = (id, status) => {
    upd_student_status_api({ id, status }).then((res) => {
      OpenNotification(
        "success",
        "Student " + (status == 1 ? "activated" : "disabled") + " successfully"
      );
      fetch_student_list();
    });
  };
  const uiMatches = useMediaQuery("(min-width:1152px)");
  const columns = React.useMemo(
    () => [
      {
        Header: <div style={{ textAlign: "center" }}>#</div>,
        width: "4%",
        textAlign: "center",
        // padding: "5px",
        // bgColor: "#00ffff",
        id: "action2",
        Cell: (props) => {
          const row = props.row.original;

          return (
            <div className="flex items-center justify-center hover:underline cursor-pointer w-[40px]">
              <span>
                {get_table_index(pageSize, pageIndex, props.cell.row.index)}
              </span>
            </div>
          );
        },
      },
      // {
      //   Header: <div className="w-full text-center">Reg#</div>,
      //   accessor: "st_id",
      //   sortable: true,
      //   Cell: (props) => {
      //     const row = props.row.original;
      //     return (
      //       <div
      //         className="flex items-center justify-center cursor-pointer"
      //         onClick={() => {
      //           navigate("/student-profile", {
      //             state: row,
      //           });
      //         }}
      //       >
      //         <span className="hover:underline ">{row.st_id}</span>
      //       </div>
      //     );
      //   },
      // },
      // {
      //   Header: <div className="w-full text-center">Scholar No.</div>,
      //   accessor: "scholar_no",
      //   sortable: true,
      //   Cell: (props) => {
      //     const row = props.row.original;
      //     return (
      //       <div
      //         className="flex items-center justify-center cursor-pointer"
      //         onClick={() => {
      //           navigate("/student-profile", {
      //             state: row,
      //           });
      //         }}
      //       >
      //         <span className="hover:underline ">{row.scholar_no}</span>
      //       </div>
      //     );
      //   },
      // },

      ...(uiMatches
        ? [
          {
            Header: <div className="text-start">Reg#</div>,
            width: "10%",
            id: "reg_scholar", // required if accessor is custom
            accessor: (row) => row.st_id, // needed to avoid error
            Cell: (props) => {
              const row = props.row.original;
              const regNum = row?.st_id;
              const scholarNo = row?.scholar_no;

              return (
                <div
                  className=" cursor-pointer"
                  onClick={() => {
                    navigate("/student-profile", {
                      state: row,
                    });
                  }}
                >
                  <span className="hover:underline">
                    {regNum} / {scholarNo}
                  </span>
                </div>
              );
            },
          },
        ]
        : [
          {
            Header: <div className="text-start">Reg#</div>,

            width: "8%",
            id: "reg_scholar", // required if accessor is custom
            accessor: (row) => row.st_id, // needed to avoid error
            Cell: (props) => {
              const row = props.row.original;
              const regNum = parseInt(row?.st_id?.replace("ST-", ""), 10);
              const scholarNo = row?.scholar_no;

              return (
                <div
                  className="flex items-center justify-start cursor-pointer pr-2"
                  onClick={() => {
                    navigate("/student-profile", {
                      state: row,
                    });
                  }}
                >
                  <span className="hover:underline">
                    {regNum} / {scholarNo}
                  </span>
                </div>
              );
            },
          },
        ]),

      {
        Header: <div style={{ textAlign: "start" }}>Name</div>,
        width: "15%",
        accessor: "name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;

          return (
            <div
              className="flex items-center justify-start hover:underline cursor-pointer gap-3"
              onClick={() => {
                navigate("/student-profile", {
                  state: {
                    ...row,
                    reg_no: row.id,
                  },
                });
              }}
            >
              <img
                src={get_st_img_name(row?.profile_pic, db_name)}
                style={{
                  height: "26px",
                  width: "26px",
                  borderRadius: "50%",
                  border: row.promotion_table.management
                    ? "2px solid seagreen"
                    : "2px solid #c9c9c9",
                }}
              />
              <span
                style={{ fontWeight: row.promotion_table.management && "800" }}
              >
                {row.name}
              </span>
            </div>
          );
        },
      },
      {
        Header: <div style={{ textAlign: "start" }}>Father Name</div>,
        width: "15%",
        accessor: "father_name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-start">
              <span>{row.father_name}</span>
            </div>
          );
        },
      },
      {
        Header: "Class",
        width: "10%",
        accessor: "class",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center">
              <span>
                {row.promotion_table.class_name +
                  " (" +
                  row.promotion_table.section_name +
                  ")"}
              </span>
            </div>
          );
        },
      },
      // {
      //   Header: "Sex",
      //   accessor: "gender",
      //   sortable: true,
      //   Cell: (props) => {
      //     const { gender } = props.row.original;
      //     return (
      //       <div className="flex items-center justify-center">
      //         <span>{gender == 1 ? "M" : gender == 2 ? "F" : "O"}</span>
      //       </div>
      //     );
      //   },
      // },
      ...(uiMatches
        ? [
          {
            Header: "Sex",
            width: "5%",
            accessor: "gender",
            sortable: true,
            Cell: (props) => {
              const { gender } = props.row.original;
              return (
                <div className="flex items-center justify-center">
                  <span>{gender == 1 ? "M" : gender == 2 ? "F" : "O"}</span>
                </div>
              );
            },
          },
        ]
        : []),

      ...(!uiMatches
        ? [
          {
            Header: "DOA",
            width: "8%",
            accessor: "doa",
            sortable: true,
            Cell: (props) => {
              const row = props.row.original;
              const date = new Date(row.doa);

              // Extract Day and Month Short Name
              const formatted =
                date.getDate().toString().padStart(2, "0") +
                "-" +
                date.toLocaleString("default", { month: "short" });

              return (
                <div className="flex items-center justify-center">
                  {formatted}
                </div>
              );
            },
          },
        ]
        : [
          {
            Header: "DOA",
            width: "8%",
            accessor: "doa",
            sortable: true,
            Cell: (props) => {
              const row = props.row.original;
              return (
                <div className="flex items-center justify-center">
                  {/* {new Date(row.doa).toDateString().slice(4, 15)} */}
                  {getFormattedDate(new Date(row.doa))}
                </div>
              );
            },
          },
        ]),

      // {
      //   Header: "DOB",
      //   accessor: "dob",
      //   sortable: true,
      //   Cell: (props) => {
      //     const { dob } = props.row.original;
      //     return (
      //       <div className="flex items-center justify-center">
      //         <span>
      //           {/* {new Date(dob).toDateString().slice(4, 15)} */}
      //           {getFormattedDate(new Date(dob))}
      //         </span>
      //       </div>
      //     );
      //   },
      // },
      // {
      //   Header: "Phone",
      //   accessor: "category",
      //   // sortable: true,
      //   Cell: (props) => {
      //     const { category } = props.row.original;
      //     const row = props.row.original;
      //     return (
      //       <div className="flex items-center justify-center">
      //         {row.primary_contact == 1
      //           ? row.father_phone
      //           : row.primary_contact == 2
      //             ? row.mother_phone
      //             : row.guardian_phone}
      //       </div>
      //     );
      //   },
      // },
      ...(uiMatches
        ? [
          {
            Header: "DOB",
            width: "8%",
            accessor: "dob",
            sortable: true,
            Cell: (props) => {
              const { dob } = props.row.original;
              return (
                <div className="flex items-center justify-center">
                  <span>
                    {/* {new Date(dob).toDateString().slice(4, 15)} */}
                    {getFormattedDate(new Date(dob))}
                  </span>
                </div>
              );
            },
          },
        ]
        : []),
      ...(uiMatches
        ? [
          {
            Header: "Phone",
            width: "10%",
            accessor: "category",
            // sortable: true,
            Cell: (props) => {
              const { category } = props.row.original;
              const row = props.row.original;
              return (
                <div className="flex items-center justify-center">
                  {row.primary_phone}
                </div>
              );
            },
          },
        ]
        : []),
      {
        Header: "",
        id: "action",
        width: "3%",
        accessor: (row) => row,
        Cell: (props) => (
          <ActionColumn
            row={props.row.original}
            data={data}
            ups_student_status={ups_student_status}
          />
        ),
      },
    ],
    [pageSize, pageIndex]
  );

  const onPaginationChange = (page) => {
    const newTableData = cloneDeep(tableData);
    newTableData.pageIndex = page;
    newTableData.val = val;
    newTableData.religion_filter = "";
    newTableData.cat_filter = "";
    dispatch(setTableData(newTableData));
  };

  const onRowSelect = (checked, row) => {
    if (checked) {
      dispatch(addRowItem([row.id]));
    } else {
      dispatch(removeRowItem(row.id));
    }
  };

  const onAllRowSelect = useCallback(
    (checked, rows) => {
      // console.log({ checked, rows });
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

  const onselectChange = (e) => {
    const newTableData = cloneDeep(tableData);
    newTableData.pageIndex = 1;
    newTableData.pageSize = e;
    newTableData.val = val;
    // limit_check(total, e) &&
    dispatch(setTableData(newTableData));
  };

  const onSort = (sort, sortingColumn) => {
    const newTableData = cloneDeep(data);

    newTableData.sort((a, b) => {
      const valueA = a[sortingColumn.id];
      const valueB = b[sortingColumn.id];
      if (sort.order === "asc") {
        return valueA > valueB ? 1 : valueA < valueB ? -1 : 0;
      } else if (sort.order === "desc") {
        return valueA < valueB ? 1 : valueA > valueB ? -1 : 0;
      } else {
        return 0; // If sort type is neither 'asc' nor 'desc', do nothing
      }
    });
    dispatch(setStudentList(newTableData));
  };

  const cat_options = useMemo(() => [
    { label: "All", value: "" },
    { label: "OBC", value: "OBC" },
    { label: "SC", value: "SC" },
    { label: "General", value: "General" },
    { label: "ST", value: "ST" },
    { label: "EWS", value: "EWS" },
  ], []);
  const religion_options = useMemo(() => [
    { label: "All", value: "" },
    { label: "Hindu", value: "Hindu" },
    { label: "Islam", value: "Islam" },
    { label: "Christian", value: "Christian" },
    { label: "Sikh", value: "Sikh" },
    { label: "Jain", value: "Jain" },
    { label: "Budhism", value: "Budhism" },
    { label: "Other", value: "Other" },
  ], []);

  return (
    <>

      <Changed_DataTable
        paddingBottom="6px"
        paddingTop="6px"
        columns={columns}
        data={data}
        selectable
        pagingData={tableData}
        onPaginationChange={onPaginationChange}
        onSelectChange={onselectChange}
        onCheckBoxChange={onRowSelect}
        onIndeterminateCheckBoxChange={onAllRowSelect}
        selectBoxStyle={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        onSort={onSort}
        cat_options={cat_options}
        religion_options={religion_options}
        cat_filter_value={cat_filter}
        religion_filter_value={religion_filter}
        handlereligion_filterChange={(e) => {
          const newTableData = cloneDeep(tableData);
          newTableData.religion_filter = e?.value;
          newTableData.cat_filter = "";
          newTableData.pageIndex = 1;
          dispatch(setTableData(newTableData));
          setreligion_filter_value(e?.value);
        }}
        handlecat_filterChange={(e) => {
          const newTableData = cloneDeep(tableData);
          newTableData.cat_filter = e?.value;
          newTableData.religion_filter = "";
          newTableData.pageIndex = 1;
          dispatch(setTableData(newTableData));
          setcat_filter_value(e?.value);
        }}
        loading={loading}
      />

    </>
  );
};

export default StudentTable;