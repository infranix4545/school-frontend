// import React, { useEffect, useCallback, useMemo, useState, useRef } from "react";
// import { Badge, Dropdown, Tooltip } from "components/ui";
// import { Changed_DataTable } from "components/shared";
// import debounce from "lodash/debounce";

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
// import {
//   BASE_URL,
//   IMG_PREFIX,
//   STAFF_DOC_IMG_PREFIX,
// } from "constants/api.constant";
// import { TbSend } from "react-icons/tb";
// import { getStaff, setTableData } from "./store/dataSlice";
// // import { delete_staffs } from 'services/SchoolService'
// import OpenNotification from "utilities/ToastNotification";
// import { setStaffList } from "./store/dataSlice";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import { addRowItem, removeRowItem, setSelectedRows } from "./store/stateSlice";
// import { AiOutlineCalculator } from "react-icons/ai";
// import {
//   delete_staff_api,
//   get_staff_details_api,
//   reset_driver_password_api,
//   update_staff_website_visibility,
// } from "services/SchoolService";
// import CryptoJS from "crypto-js";
// import {
//   ACTIVE_INACTIVE,
//   DELETE,
//   EDIT,
//   SCHOOL_DATA_ENCRYPTION_KEY,
//   check_permission,
//   getFormattedDate,
//   getPermissionsByPath,
//   get_table_index,
// } from "constants/app.constant";
// import {
//   non_teaching_department_options,
//   teaching_department_options,
// } from "../../../utilities/Staff_options";
// import { get_staff_img_name } from "utilities/getst_img_name";
// import { IoGlobeOutline } from "react-icons/io5";
// import { MdLockReset } from "react-icons/md";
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

// const StaffColumn = (props) => {
//   // let id = props.id
//   const { textTheme } = useThemeClass();
//   const navigate = useNavigate();
//   // console.log({row});

//   // const onView = useCallback(() => {
//   // 	navigate(`/app/sales/order-details/${id}`);
//   // }, [navigate, row])
//   // parseInt(props.id) ? parseInt(props.id) + 1 : "";
//   return (
//     <span
//       className={`cursor-pointer select-none font-semibold hover:${textTheme}`}
//     // onClick={onView}
//     >
//       #{props.id}
//     </span>
//   );
// };

// const ActionColumn = ({ row, db_name }) => {
//   const { textTheme } = useThemeClass();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const data = useSelector((state) => state.staffList.data.staffList);
//   const tableData = useSelector((state) => state.staffList.data.tableData);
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
//         <Dropdown.Item eventKey="a">
//           <div style={{ display: "flex", alignItems: "center" }}>
//             {check_permission(permissions, EDIT) &&
//               <Tooltip title={"Edit"}>
//                 <span
//                   className={`cursor-pointer p-2 hover:${textTheme}`}
//                   onClick={() => {
//                     get_staff_details_api({
//                       id: row.id,
//                     })
//                       .then((res) => {
//                         const res_data = res.data[0];
//                         navigate("/staff-reg", {
//                           state: {
//                             ...res_data,
//                             pass_book_img: res_data.pass_book_img
//                               ? BASE_URL +
//                               IMG_PREFIX +
//                               db_name +
//                               "/" +
//                               STAFF_DOC_IMG_PREFIX +
//                               "St" +
//                               res_data.id +
//                               "/pass_book.png"
//                               : "",
//                             cancelled_cheque: res_data.cancelled_cheque
//                               ? BASE_URL +
//                               IMG_PREFIX +
//                               db_name +
//                               "/" +
//                               STAFF_DOC_IMG_PREFIX +
//                               "St" +
//                               res_data.id +
//                               "/cancelled_cheque.png"
//                               : "",
//                             documents: res_data.staff_documents,
//                           },
//                         });
//                       })
//                       .catch((err) => {
//                         console.log(err);
//                       });
//                   }}
//                 >
//                   <HiOutlinePencilAlt />
//                 </span>
//               </Tooltip>
//             }
//             {check_permission(permissions, DELETE) &&
//               <Tooltip title={"Delete"}>
//                 <span
//                   className={`cursor-pointer p-2 hover:${textTheme}`}
//                   onClick={(e) => {
//                     e.preventDefault();
//                     Openconfirm_dialog(
//                       "Delete Staff",
//                       "Do you want to delete this staff",
//                       () => {
//                         delete_staff_api({ deleted_staff: [row.id] })
//                           .then((res) => {
//                             console.log(res);
//                             OpenNotification(
//                               "success",
//                               "Successfully deleted staff"
//                             );
//                             dispatch(
//                               setStaffList(
//                                 data.filter((item) => {
//                                   return item.id != row.id;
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
//             {check_permission(permissions, ACTIVE_INACTIVE) &&
//               <Tooltip title={row.status == 1 ? "Disabled" : "Activated"}>
//                 <span className={`cursor-pointer p-2 hover:${textTheme}`}>
//                   {row.status == 1 ? <HiOutlineEyeOff /> : <HiOutlineEye />}
//                 </span>
//               </Tooltip>
//             }
//             <Tooltip title={"Send Notification"}>
//               <span className={`cursor-pointer p-2 hover:${textTheme}`}>
//                 <TbSend />
//               </span>
//             </Tooltip>
//             <Tooltip title={"Visibility"}>
//               <span onClick={() => {
//                 const param = {
//                   staff_id: row?.id,
//                   website_visibility: row?.website_visibility == 1 ? 0 : 1
//                 }
//                 update_staff_website_visibility(param).then((res) => {
//                   if (res) {
//                     OpenNotification(
//                       "success",
//                       "Successfully Updated"
//                     );
//                     dispatch(
//                       setStaffList(
//                         data.map((item) =>
//                           item.id == row.id
//                             ? { ...item, website_visibility: param.website_visibility }
//                             : item
//                         )
//                       )
//                     );
//                   }
//                 }).catch((err) => {
//                   console.error(err);
//                 })
//               }} className={`cursor-pointer p-2 hover:${textTheme}`}>
//                 <IoGlobeOutline />
//               </span>
//             </Tooltip>
//             <Tooltip title={"Reset password"}>
//               <span
//                 className={`cursor-pointer p-2 hover:${textTheme}`}
//                 onClick={() => {
//                   const param = {
//                     id: row?.id,
//                   };
//                   reset_driver_password_api(param)
//                     .then((res) => {
//                       if (res) {
//                         OpenNotification(
//                           "success",
//                           "Password Reset Successfully!"
//                         );
//                       }
//                     })
//                     .catch((err) => { });
//                 }}
//               >
//                 <MdLockReset size={20} />
//               </span>
//             </Tooltip>
//           </div>
//         </Dropdown.Item>
//       </Dropdown>
//     </div>
//   );
// };

// const StaffTable = ({ date_range, text, class_id }) => {
//   const data = useSelector((state) => state.staffList.data.staffList);
//   const checkBoxLists = useSelector(
//     (state) => state.staffList.data.checkBoxLists
//   );
//   const desgi_filter = useSelector((state) => state.staffList.data.desgi_filter)


//   const { pageIndex, pageSize, sort, query, total, offset, } = useSelector(
//     (state) => state.staffList.data.tableData
//   );
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const department_options = [
//     ...teaching_department_options,
//     ...non_teaching_department_options,
//   ];
//   // console.log(checkBoxList);

//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};
//   const db_name = parsed_user_data?.db_name;
//   const fetch_staff_list = () => {
//     dispatch(
//       getStaff({
//         pageIndex,
//         pageSize,
//         sort,
//         offset,
//         date_range,
//         staff_type: checkBoxLists == 0 ? [1, 2,3] : [checkBoxLists],
//         desgination_id: desgi_filter,
//         query: text.toLowerCase(),
//         class_text: class_id ? JSON.stringify(class_id) : "",
//       })
//     );
//   };

//   const tableData = useMemo(
//     () => ({ pageIndex, pageSize, sort, query, total }),
//     [pageIndex, pageSize, sort, query, total, offset, checkBoxLists, desgi_filter]
//   );
//   // useEffect(() => {
//   //   fetch_staff_list();
//   // }, [
//   //   dispatch,
//   //   pageIndex,
//   //   pageSize,
//   //   sort,
//   //   text,
//   //   date_range?.[1],
//   //   class_id,
//   //   offset,
//   //   checkBoxLists,
//   // ]);
//   // const debouncedFetchStaffList = useCallback(
//   //   debounce(() => {
//   //     fetch_staff_list();
//   //   }, 1000),
//   //   [dispatch, pageIndex, pageSize, sort, text, date_range?.[1], class_id, offset, checkBoxLists, desgi_filter]
//   // );

//   // useEffect(() => {
//   //   debouncedFetchStaffList();
//   //   return () => {
//   //     debouncedFetchStaffList.cancel();
//   //   };
//   // }, [debouncedFetchStaffList]);
//   const useFetchStaffList = () => {
//     const isFirstLoad = useRef(true); // To track if it's the first render

//     const debouncedFetchStaffList = useCallback(
//       debounce(() => {
//         if (!isFirstLoad.current) {
//           fetch_staff_list(); // Only call after the first render
//         }
//       }, 700),
//       [dispatch, pageIndex, pageSize, sort, text, date_range?.[1], class_id, offset, checkBoxLists, desgi_filter]
//     );

//     useEffect(() => {
//       if (isFirstLoad.current) {
//         // Immediate call on first load
//         fetch_staff_list();
//         isFirstLoad.current = false; // Set to false after first call
//       } else {
//         // Subsequent debounced calls
//         debouncedFetchStaffList();
//       }

//       // Cleanup for the debounced function
//       return () => {
//         debouncedFetchStaffList.cancel();
//       };
//     }, [
//       debouncedFetchStaffList,
//       dispatch,
//       pageIndex,
//       pageSize,
//       sort,
//       text,
//       date_range?.[1],
//       class_id,
//       offset,
//       checkBoxLists,
//       desgi_filter,
//     ]);
//   };
//   // useEffect(() => {
//   //   useFetchStaffList()
//   // }, [])
//   useFetchStaffList()

//   const columns = React.useMemo(
//     () => [
//       {
//         Header: <div style={{ width: "40px" }}>#</div>,
//         id: "action2	`",
//         sortable: false,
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
//         Header: <div style={{ minWidth: "70px" }}>Reg No.</div>,
//         accessor: "id",
//         sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div
//               className="flex items-center justify-center hover:underline cursor-pointer"
//               onClick={() => {
//                 console.log(row);
//                 get_staff_details_api({
//                   id: row.id,
//                 })
//                   .then((res) => {
//                     navigate("/staff-profile", {
//                       state: res.data[0],
//                     });
//                   })
//                   .catch((err) => {
//                     console.log(err);
//                   });
//               }}
//             >
//               <span>{row.id}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: <div className="w-full text-start">Name</div>,
//         accessor: "name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div
//               className="flex items-center justify-start hover:underline cursor-pointer"
//               onClick={() => {
//                 get_staff_details_api({
//                   id: row.id,
//                 })
//                   .then((res) => {
//                     navigate("/staff-profile", {
//                       state: res.data[0],
//                     });
//                   })
//                   .catch((err) => {
//                     console.log(err);
//                   });
//               }}
//             >
//               {row?.website_visibility ? <Badge
//                 className="mr-4 rounded-full"
//                 innerClass="bg-emerald-500"
//                 badgeStyle={{ top: '7px', left: '-7px' }}
//               > <img
//                   src={get_staff_img_name(row?.profile_pic, db_name, row?.id)}
//                   style={{
//                     height: "26px",
//                     width: "26px",
//                     borderRadius: "50%",
//                     border: "2px solid #c9c9c9",
//                     marginRight: "10px",
//                   }}
//                 />
//               </Badge> :
//                 <img
//                   src={get_staff_img_name(row?.profile_pic, db_name, row?.id)}
//                   style={{
//                     height: "26px",
//                     width: "26px",
//                     borderRadius: "50%",
//                     border: "2px solid #c9c9c9",
//                     marginRight: "10px",
//                   }}
//                 />
//               }
//               <span>{row.name}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: <div className="w-full text-start">Father Name</div>,
//         accessor: "father_name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-start">
//               <span>{row?.father_name}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: <div className="w-full text-start">Type</div>,
//         accessor: "staff_type",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-start">
//               {row?.staff_type == 2 ? "NT" : "T"}
//             </div>
//           );
//         },
//       },
//       {
//         Header: <div className="w-full text-start">Designation</div>,
//         accessor: "department",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original?.m_designation;

//           return (
//             <div className="flex items-center justify-start">
//               <span>{row?.designation}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "DOJ",
//         accessor: "doj",
//         sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-center">
//               {/* {new Date(row.doj).toDateString().slice(4, 15)} */}
//               {getFormattedDate(new Date(row?.doj))}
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
//         Header: "Phone",
//         accessor: "permanent_phone",
//         // sortable: true,
//         Cell: (props) => {
//           const { permanent_phone } = props.row.original;
//           return (
//             <div className="flex items-center justify-center">
//               {permanent_phone}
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
//             data={data}
//             db_name={db_name}
//           />
//         ),
//       },
//     ],
//     [pageIndex, offset]
//   );

//   const onPaginationChange = (page) => {
//     // alert(page);
//     const newTableData = cloneDeep(tableData);
//     newTableData.pageIndex = page;
//     newTableData.offset = (page - 1) * pageSize;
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
//   const onSelectChange = (value) => {
//     const newTableData = cloneDeep(tableData);
//     newTableData.pageSize = value;
//     newTableData.pageIndex = 1;
//     newTableData.offset = 0;
//     dispatch(setTableData(newTableData));
//   };
//   const onSort = (sort, sortingColumn) => {
//     const staff_data = cloneDeep(data);
//     // console.log(staff_data);
//     staff_data.sort((a, b) => {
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
//     dispatch(setStaffList(staff_data));
//   };
//   const options = [
//     { value: 15, label: "15 / page" },
//     { value: 30, label: "30 / page" },
//     { value: 50, label: "50 / page" },
//     { value: 100, label: "100 / page" },
//   ];
//   return (
//     data?.length > 0 && (
//       <Changed_DataTable
//         columns={columns}
//         data={data}
//         selectable
//         pagingData={tableData}
//         onSelectChange={onSelectChange}
//         onPaginationChange={onPaginationChange}
//         onCheckBoxChange={onRowSelect}
//         onIndeterminateCheckBoxChange={onAllRowSelect}
//         options={options}

//         selectBoxStyle={{
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//         }}
//         onSort={onSort}
//       />
//     )
//   );
// };

// export default StaffTable;


import React, {
  useEffect,
  useCallback,
  useMemo,
  useState,
  useRef,
} from "react";
import { Badge, Dropdown, Tooltip } from "components/ui";
import { Changed_DataTable } from "components/shared";
import debounce from "lodash/debounce";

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
import {
  BASE_URL,
  IMG_PREFIX,
  STAFF_DOC_IMG_PREFIX,
} from "constants/api.constant";
import { TbSend } from "react-icons/tb";
import { getStaff, setTableData } from "./store/dataSlice";
// import { delete_staffs } from 'services/SchoolService'
import OpenNotification from "utilities/ToastNotification";
import { setStaffList } from "./store/dataSlice";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { addRowItem, removeRowItem, setSelectedRows } from "./store/stateSlice";
import { AiOutlineCalculator } from "react-icons/ai";
import {
  delete_staff_api,
  get_staff_details_api,
  reset_driver_password_api,
  update_staff_website_visibility,
} from "services/SchoolService";
import CryptoJS from "crypto-js";
import {
  ACTIVE_INACTIVE,
  DELETE,
  EDIT,
  SCHOOL_DATA_ENCRYPTION_KEY,
  check_permission,
  getFormattedDate,
  getPermissionsByPath,
  get_table_index,
} from "constants/app.constant";
import {
  non_teaching_department_options,
  teaching_department_options,
} from "../../../utilities/Staff_options";
import { get_staff_img_name } from "utilities/getst_img_name";
import { IoGlobeOutline } from "react-icons/io5";
import { MdLockReset } from "react-icons/md";
import { useMediaQuery } from "@mui/material";

const orderStatusColor = {
  0: {
    label: "Paid",
    dotClass: "bg-emerald-500",
    textClass: "text-emerald-500",
  },
  1: {
    label: "Pending",
    dotClass: "bg-amber-500",
    textClass: "text-amber-500",
  },
  2: { label: "Failed", dotClass: "bg-red-500", textClass: "text-red-500" },
};

const StaffColumn = (props) => {
  // let id = props.id
  const { textTheme } = useThemeClass();
  const navigate = useNavigate();
  // console.log({row});

  // const onView = useCallback(() => {
  // 	navigate(`/app/sales/order-details/${id}`);
  // }, [navigate, row])
  // parseInt(props.id) ? parseInt(props.id) + 1 : "";
  return (
    <span
      className={`cursor-pointer select-none font-semibold hover:${textTheme}`}
    // onClick={onView}
    >
      #{props.id}
    </span>
  );
};

const ActionColumn = ({ row, db_name }) => {
  const { textTheme } = useThemeClass();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const data = useSelector((state) => state.staffList.data.staffList);
  const tableData = useSelector((state) => state.staffList.data.tableData);
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  return (
    <div className="flex justify-center text-lg">
      <Dropdown
        renderTitle={<HiOutlineDotsVertical className="cursor-pointer" />}
        placement='bottom-end'
        title="Hover"
        trigger="hover"
      >
        <Dropdown.Item eventKey="a">
          <div style={{ display: "flex", alignItems: "center" }}>
            {check_permission(permissions, EDIT) && (
              <Tooltip title={"Edit"}>
                <span
                  className={`cursor-pointer p-2 hover:${textTheme}`}
                  onClick={() => {
                    get_staff_details_api({
                      id: row.id,
                    })
                      .then((res) => {
                        const res_data = res.data[0];
                        navigate("/staff-reg", {
                          state: {
                            ...res_data,
                            pass_book_img: res_data.pass_book_img
                              ? BASE_URL +
                              IMG_PREFIX +
                              db_name +
                              "/" +
                              STAFF_DOC_IMG_PREFIX +
                              "St" +
                              res_data.id +
                              "/pass_book.png"
                              : "",
                            cancelled_cheque: res_data.cancelled_cheque
                              ? BASE_URL +
                              IMG_PREFIX +
                              db_name +
                              "/" +
                              STAFF_DOC_IMG_PREFIX +
                              "St" +
                              res_data.id +
                              "/cancelled_cheque.png"
                              : "",
                            documents: res_data.staff_documents,
                            staff_id: row?.staff_id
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
            )}
            {check_permission(permissions, DELETE) && (
              <Tooltip title={"Delete"}>
                <span
                  className={`cursor-pointer p-2 hover:${textTheme}`}
                  onClick={(e) => {
                    e.preventDefault();
                    Openconfirm_dialog(
                      "Delete Staff",
                      "Do you want to delete this staff",
                      () => {
                        delete_staff_api({ deleted_staff: [row.id] })
                          .then((res) => {
                            console.log(res);
                            OpenNotification(
                              "success",
                              "Successfully deleted staff"
                            );
                            dispatch(
                              setStaffList(
                                data.filter((item) => {
                                  return item.id != row.id;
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
            {check_permission(permissions, ACTIVE_INACTIVE) && (
              <Tooltip title={row.status == 1 ? "Disabled" : "Activated"}>
                <span className={`cursor-pointer p-2 hover:${textTheme}`}>
                  {row.status == 1 ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                </span>
              </Tooltip>
            )}
            <Tooltip title={"Send Notification"}>
              <span className={`cursor-pointer p-2 hover:${textTheme}`}>
                <TbSend />
              </span>
            </Tooltip>
            <Tooltip title={"Visibility"}>
              <span
                onClick={() => {
                  const param = {
                    staff_id: row?.id,
                    website_visibility: row?.website_visibility == 1 ? 0 : 1,
                  };
                  update_staff_website_visibility(param)
                    .then((res) => {
                      if (res) {
                        OpenNotification("success", "Successfully Updated");
                        dispatch(
                          setStaffList(
                            data.map((item) =>
                              item.id == row.id
                                ? {
                                  ...item,
                                  website_visibility:
                                    param.website_visibility,
                                }
                                : item
                            )
                          )
                        );
                      }
                    })
                    .catch((err) => {
                      console.error(err);
                    });
                }}
                className={`cursor-pointer p-2 hover:${textTheme}`}
              >
                <IoGlobeOutline />
              </span>
            </Tooltip>
            <Tooltip title={"Reset password"}>
              <span
                className={`cursor-pointer p-2 hover:${textTheme}`}
                onClick={() => {
                  const param = {
                    id: row?.id,
                  };
                  reset_driver_password_api(param)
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
          </div>
        </Dropdown.Item>
      </Dropdown>
    </div>
  );
};

const StaffTable = ({ date_range, text, class_id }) => {
  const uiMatches = useMediaQuery("(min-width:1152px)");
  const data = useSelector((state) => state.staffList.data.staffList);
  const checkBoxLists = useSelector(
    (state) => state.staffList.data.checkBoxLists
  );
  const desgi_filter = useSelector(
    (state) => state.staffList.data.desgi_filter
  );

  const { pageIndex, pageSize, sort, query, total, offset } = useSelector(
    (state) => state.staffList.data.tableData
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const department_options = [
    ...teaching_department_options,
    ...non_teaching_department_options,
  ];
  // console.log(checkBoxList);

  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data?.db_name;
  const fetch_staff_list = () => {
    dispatch(
      getStaff({
        pageIndex,
        pageSize,
        sort,
        offset,
        date_range,
        staff_type: checkBoxLists == 0 ? [1, 2, 3] : [checkBoxLists],
        desgination_id: desgi_filter,
        query: text.toLowerCase(),
        class_text: class_id ? JSON.stringify(class_id) : "",
      })
    );
  };

  const tableData = useMemo(
    () => ({ pageIndex, pageSize, sort, query, total }),
    [
      pageIndex,
      pageSize,
      sort,
      query,
      total,
      offset,
      checkBoxLists,
      desgi_filter,
    ]
  );
  // useEffect(() => {
  //   fetch_staff_list();
  // }, [
  //   dispatch,
  //   pageIndex,
  //   pageSize,
  //   sort,
  //   text,
  //   date_range?.[1],
  //   class_id,
  //   offset,
  //   checkBoxLists,
  // ]);
  // const debouncedFetchStaffList = useCallback(
  //   debounce(() => {
  //     fetch_staff_list();
  //   }, 1000),
  //   [dispatch, pageIndex, pageSize, sort, text, date_range?.[1], class_id, offset, checkBoxLists, desgi_filter]
  // );

  // useEffect(() => {
  //   debouncedFetchStaffList();
  //   return () => {
  //     debouncedFetchStaffList.cancel();
  //   };
  // }, [debouncedFetchStaffList]);
  const location = useLocation();
  const firstRenderSkipped = useRef(false);

  const useFetchStaffList = () => {
    const isFirstLoad = useRef(true); // To track if it's the first render

    const debouncedFetchStaffList = useCallback(
      debounce(() => {
        if (!isFirstLoad.current) {
          fetch_staff_list(); // Only call after the first render
        }
      }, 700),
      [
        dispatch,
        pageIndex,
        pageSize,
        sort,
        text,
        date_range?.[1],
        class_id,
        offset,
        checkBoxLists,
        desgi_filter,
      ]
    );

    useEffect(() => {

      if (isFirstLoad.current) {
        // Immediate call on first load
        fetch_staff_list();
        isFirstLoad.current = false; // Set to false after first call
        if (location.state?.fromProfileBack && !firstRenderSkipped.current) {
          firstRenderSkipped.current = true; // mark skip done
          window.history.replaceState({}, document.title);
          return;
        }
      } else {
        // Subsequent debounced calls
        debouncedFetchStaffList();
      }

      // Cleanup for the debounced function
      return () => {
        debouncedFetchStaffList.cancel();
      };
    }, [
      debouncedFetchStaffList,
      dispatch,
      pageIndex,
      pageSize,
      sort,
      text,
      date_range?.[1],
      class_id,
      offset,
      checkBoxLists,
      desgi_filter,
    ]);
  };
  // useEffect(() => {
  //   useFetchStaffList()
  // }, [])
  useFetchStaffList();

  const columns = React.useMemo(
    () => [
      {
        Header: <div style={{}}>#</div>,
        width: "4%",
        id: "action2	`",
        sortable: false,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center hover:underline cursor-pointer">
              <span>
                {get_table_index(pageSize, pageIndex, props.cell.row.index)}
              </span>
            </div>
          );
        },
      },
      {
        Header: <div style={{}}>Reg#</div>,
        width: "6%",
        accessor: "id",
        sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div
              className="flex items-center justify-center hover:underline cursor-pointer"
              onClick={() => {
                console.log(row);
                get_staff_details_api({
                  id: row.id,
                })
                  .then((res) => {
                    navigate("/staff-profile", {
                      state: res.data[0],
                    });
                  })
                  .catch((err) => {
                    console.log(err);
                  });
              }}
            >
              <span>{row.id}</span>
            </div>
          );
        },
      },
      {
        Header: <div className="text-start">Name</div>,
        width: "15%",
        accessor: "name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div
              className="flex items-center justify-start hover:underline cursor-pointer"
              onClick={() => {
                get_staff_details_api({
                  id: row.id,
                })
                  .then((res) => {
                    navigate("/staff-profile", {
                      state: res.data[0],
                    });
                  })
                  .catch((err) => {
                    console.log(err);
                  });
              }}
            >
              {row?.website_visibility ? (
                <Badge
                  className="mr-4 rounded-full"
                  innerClass="bg-emerald-500"
                  badgeStyle={{ top: "7px", left: "-7px" }}
                >
                  {" "}
                  <img
                    src={get_staff_img_name('50x50_' + row?.profile_pic, db_name, row?.id)}
                    style={{
                      height: "26px",
                      width: "26px",
                      borderRadius: "50%",
                      border: "2px solid #c9c9c9",
                      marginRight: "10px",
                    }}
                  />
                </Badge>
              ) : (
                <img
                  src={get_staff_img_name('50x50_' + row?.profile_pic, db_name, row?.id)}
                  style={{
                    height: "26px",
                    width: "26px",
                    borderRadius: "50%",
                    border: "2px solid #c9c9c9",
                    marginRight: "10px",
                  }}
                />
              )}
              <span>{row.name}</span>
            </div>
          );
        },
      },
      ...(uiMatches
        ? [
          {
            Header: <div className="text-start">Father Name</div>,
            width: "15%",
            accessor: "father_name",
            // sortable: true,
            Cell: (props) => {
              const row = props.row.original;
              return (
                <div className="flex items-center justify-start">
                  <span>{row?.father_name}</span>
                </div>
              );
            },
          },
        ]
        : []),
      {
        Header: <div className="text-start">Type</div>,
        width: "5%",
        accessor: "staff_type",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-start">
              {row?.staff_type == 2 ? "NT" : "T"}
            </div>
          );
        },
      },
      {
        Header: <div className="text-start">Designation</div>,
        width: "10%",
        accessor: "department",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original?.m_designation;

          return (
            <div className="flex items-center justify-start">
              <span>{row?.designation}</span>
            </div>
          );
        },
      },
      {
        Header: "DOJ",
        width: "8%",
        accessor: "doj",
        sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center">
              {/* {new Date(row.doj).toDateString().slice(4, 15)} */}
              {getFormattedDate(new Date(row?.doj))}
            </div>
          );
        },
      },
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
      {
        Header: "Phone",
        width: "10%",
        accessor: "permanent_phone",
        // sortable: true,
        Cell: (props) => {
          const { permanent_phone } = props.row.original;
          return (
            <div className="flex items-center justify-center">
              {permanent_phone}
            </div>
          );
        },
      },
      {
        Header: "",
        width: "3%",
        id: "action",
        accessor: (row) => row,
        Cell: (props) => (
          <ActionColumn
            row={props.row.original}
            data={data}
            db_name={db_name}
          />
        ),
      },
    ],
    [pageIndex, offset]
  );

  const onPaginationChange = (page) => {
    // alert(page);
    const newTableData = cloneDeep(tableData);
    newTableData.pageIndex = page;
    newTableData.offset = (page - 1) * pageSize;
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
  const onSelectChange = (value) => {
    const newTableData = cloneDeep(tableData);
    newTableData.pageSize = value;
    newTableData.pageIndex = 1;
    newTableData.offset = 0;
    dispatch(setTableData(newTableData));
  };
  const onSort = (sort, sortingColumn) => {
    const staff_data = cloneDeep(data);
    // console.log(staff_data);
    staff_data.sort((a, b) => {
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
    dispatch(setStaffList(staff_data));
  };
  const options = [
    { value: 15, label: "15 / page" },
    { value: 30, label: "30 / page" },
    { value: 50, label: "50 / page" },
    { value: 100, label: "100 / page" },
  ];
  return (
    <>
      {
        data?.length > 0 && (
          <Changed_DataTable
            columns={columns}
            data={data}
            selectable
            pagingData={tableData}
            onSelectChange={onSelectChange}
            onPaginationChange={onPaginationChange}
            onCheckBoxChange={onRowSelect}
            onIndeterminateCheckBoxChange={onAllRowSelect}
            options={options}
            selectBoxStyle={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
            onSort={onSort}
          />
        )}
    </>
  );
};

export default StaffTable;