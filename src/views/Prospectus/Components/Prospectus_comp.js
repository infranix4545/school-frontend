// // import { Changed_DataTable } from "components/shared";
// // import { Badge, Button, Dialog, Dropdown, Input, Select, Tooltip } from "components/ui";
// // import { getFormattedDate } from "constants/app.constant";
// // import React, { useMemo, useRef, useState } from "react";
// // import { GiCancel, GiCheckMark } from "react-icons/gi";
// // import {
// //   HiOutlineDotsVertical,
// //   HiOutlinePencil,
// //   HiOutlinePencilAlt,
// //   HiOutlineTrash,
// //   HiX,
// // } from "react-icons/hi";
// // import { useReactToPrint } from "react-to-print";
// // import { cancel_prospectus, delete_prospectus_api, get_prospectus_follow_up_api, get_recipt_details_api, insert_prospectus_follow_up_api, update_prospectus_admission_api } from "services/SchoolService";
// // import Openconfirm_dialog from "utilities/Confirm_Dialog";
// // import OpenNotification from "utilities/ToastNotification";
// // import useThemeClass from "utils/hooks/useThemeClass";
// // import Fee_rct_comp from "views/PDF/Components/Fee_rct_comp";
// // import doodle from "assets/ui/doodle.png"

// // const ActionColumn = ({ row, open_formDialog, upd_state_data, delete_st, upd_list_data, prospectus_arr }) => {
// //   const { textTheme } = useThemeClass();

// //   return (
// //     <div className="flex justify-center text-lg">
// //       <Dropdown
// //         renderTitle={<HiOutlineDotsVertical className="cursor-pointer" />}
// //         placement="middle-end-bottom"
// //         title="Hover"
// //         trigger="hover"
// //       >
// //         <Dropdown.Item eventKey="a">
// //           <div style={{ display: "flex", alignItems: "center" }}>
// //             <Tooltip title={"Edit"}>
// //               <span
// //                 className={`cursor-pointer p-2 hover:${textTheme}`}
// //                 onClick={() => {
// //                   open_formDialog();
// //                   upd_state_data({
// //                     id: row.id,
// //                     name: row.name,
// //                     father_name: row.father_name,
// //                     class_id: row.class_id,
// //                     gender: row.gender,
// //                     dob: row.dob,
// //                     phone: row.phone,
// //                     class_name: row.class_name,
// //                     createdAt: row.createdAt,
// //                   });
// //                 }}
// //               >
// //                 <HiOutlinePencilAlt />
// //               </span>
// //             </Tooltip>
// //             <Tooltip title={"Delete"}>
// //               <span
// //                 className={`cursor-pointer p-2 hover:${textTheme}`}
// //                 onClick={(e) => {
// //                   Openconfirm_dialog(
// //                     "Delete",
// //                     "Do you want to delete this student",
// //                     () => {
// //                       delete_st(row.id);
// //                     }
// //                   );
// //                 }}
// //               >
// //                 <HiOutlineTrash />
// //               </span>
// //             </Tooltip>
// //             <Tooltip title={"Cancel Prospectus"}>
// //               <span
// //                 className={`cursor-pointer p-2 hover:${textTheme}`}
// //                 onClick={(e) => {
// //                   Openconfirm_dialog(
// //                     "Cancel",
// //                     "Do you want to cancel this Prospectus ?",
// //                     () => {
// //                       const param = {
// //                         p_id: row?.id
// //                       };
// //                       cancel_prospectus(param).then((res) => {
// //                         if (res) {
// //                           OpenNotification("success", "Prospectus Cancel");
// //                           const res_data = prospectus_arr.filter((el) => {
// //                             return el.id != row?.id;
// //                           });

// //                           upd_list_data({ prospectus_arr: res_data, stored_arr: res_data });
// //                         }
// //                       }).catch((err) => {
// //                         console.error(err);
// //                       })

// //                     }
// //                   );
// //                 }}
// //               >
// //                 <GiCancel />
// //               </span>
// //             </Tooltip>
// //             <Tooltip title={"Admission Status"}>
// //               <span
// //                 className={`cursor-pointer p-2 hover:${textTheme}`}
// //                 onClick={(e) => {
// //                   Openconfirm_dialog(
// //                     "CancAlertel",
// //                     "Do you want to Update the Admission Status ?",
// //                     () => {
// //                       const param = {
// //                         id: row?.id,
// //                         admission_taken: row?.admission_taken ? 0 : 1
// //                       };
// //                       update_prospectus_admission_api(param).then((res) => {
// //                         if (res) {
// //                           OpenNotification("success", "Prospectus Update");
// //                           const res_data = prospectus_arr.map((el) => {
// //                             if (el.id == row?.id) {
// //                               return { ...el, admission_taken: row?.admission_taken ? 0 : 1 }; // Updating admission_taken value
// //                             }
// //                             return el;
// //                           });

// //                           upd_list_data({ prospectus_arr: res_data, stored_arr: res_data });

// //                         }
// //                       }).catch((err) => {
// //                         console.error(err);
// //                       })

// //                     }
// //                   );
// //                 }}
// //               >
// //                 <GiCheckMark />
// //               </span>
// //             </Tooltip>


// //           </div>
// //         </Dropdown.Item>
// //       </Dropdown>
// //     </div>
// //   );
// // };

// // const Prospectus_Table = ({ prop_data }) => {
// //   const {
// //     list_data,
// //     open_formDialog,
// //     upd_state_data,
// //     upd_list_data,
// //     filterData,
// //     paging_data,
// //     upd_paging_data,
// //   } = prop_data;
// //   const { prospectus_arr, total } = list_data;
// //   const { pageIndex, pageSize, sort } = paging_data;
// //   const { text } = filterData;

// //   const tableData = useMemo(
// //     () => ({ pageIndex, pageSize, sort, text, total }),
// //     [pageIndex, pageSize, sort, text, total]
// //   );

// //   const delete_st = (id) => {
// //     delete_prospectus_api({ id })
// //       .then((res) => {
// //         const res_data = prospectus_arr.filter((el) => {
// //           return el.id != id;
// //         });
// //         // console.log({ res_data });
// //         upd_list_data({ prospectus_arr: res_data, stored_arr: res_data });
// //       })
// //       .catch((err) => {
// //         console.log(err);
// //       });
// //   };
// //   const update_admission = () => {
// //     update_prospectus_admission_api()
// //   }
// //   const [selected_row, setselected_row] = useState([])
// //   const columns = React.useMemo(
// //     () => [
// //       {
// //         Header: <div style={{ width: "40px" }}>#</div>,
// //         accessor: "reg_no",
// //         sortable: false,
// //         Cell: (props) => {
// //           const row = props.row.original;
// //           return (
// //             <div className="flex items-center justify-center  w-[40px]">
// //               <span>
// //                 {pageSize * (pageIndex - 1) + props.cell.row.index + 1}
// //               </span>
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         Header: <div style={{ textAlign: "start" }}>Form No</div>,
// //         accessor: "name",
// //         // sortable: true,
// //         Cell: (props) => {
// //           const row = props.row.original;
// //           return (
// //             <div onClick={() => {
// //               setstudent_profile([
// //                 {

// //                   st_id: row?.prosp_id,
// //                 },
// //               ]);
// //               get_data(row?.id)
// //             }} className="flex items-center justify-start cursor-pointer gap-3">

// //               {row?.admission_taken ?
// //                 <span style={{ position: "relative", display: "inline-block" }}>
// //                   {row.prosp_id ? row.prosp_id : row?.id}

// //                   <div
// //                     style={{
// //                       position: "absolute",
// //                       top: "0px",
// //                       right: "-10px",
// //                       width: "8px",
// //                       height: "8px",
// //                       backgroundColor: "green",
// //                       borderRadius: "50%",
// //                       pointerEvents: "none", // Prevents cursor flickering
// //                     }}
// //                   ></div>

// //                 </span>
// //                 :
// //                 <span>{row.prosp_id ? row.prosp_id : row?.id}</span>
// //               }
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         Header: <div style={{ textAlign: "start" }}>Date</div>,
// //         accessor: "naXCVme",
// //         // sortable: true,
// //         Cell: (props) => {
// //           const row = props.row.original;
// //           return (
// //             <div className="flex items-center justify-start  gap-3">
// //               <span>{getFormattedDate(new Date(row.createdAt))}</span>
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         Header: <div style={{ textAlign: "start" }}>Name</div>,
// //         accessor: "nCXVame",
// //         // sortable: true,
// //         Cell: (props) => {
// //           const row = props.row.original;
// //           return (
// //             <div className="flex items-center justify-start  gap-3">
// //               <span>{row.name}</span>
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         Header: <div style={{ textAlign: "start" }}>Father Name</div>,
// //         accessor: "father_name",
// //         // sortable: true,
// //         Cell: (props) => {
// //           const row = props.row.original;
// //           return (
// //             <div className="flex items-center justify-start">
// //               <span>{row.father_name}</span>
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         Header: "Class",
// //         accessor: "class",
// //         // sortable: true,
// //         Cell: (props) => {
// //           const row = props.row.original;
// //           return (
// //             <div className="flex items-center justify-center">
// //               <span>{row.class_name}</span>
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         Header: "Sex",
// //         accessor: "gender",
// //         sortable: true,
// //         Cell: (props) => {
// //           const { gender } = props.row.original;
// //           return (
// //             <div className="flex items-center justify-center">
// //               <span>{gender == 1 ? "M" : gender == 2 ? "F" : "O"}</span>
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         Header: "DOB",
// //         accessor: "dob",
// //         sortable: true,
// //         Cell: (props) => {
// //           const { dob } = props.row.original;
// //           return (
// //             <div className="flex items-center justify-center">
// //               <span>{dob ? getFormattedDate(new Date(dob)) : ""}</span>
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         Header: "Phone",
// //         accessor: "category",
// //         // sortable: true,
// //         Cell: (props) => {
// //           const { category } = props.row.original;
// //           const row = props.row.original;
// //           return (
// //             <div className="flex items-center justify-center">{row.phone}</div>
// //           );
// //         },
// //       },
// //       {
// //         Header: "Follow Up",
// //         accessor: "last_followup_date",
// //         // sortable: true,
// //         Cell: (props) => {
// //           const row = props.row.original;
// //           return (
// //             <div onClick={() => {
// //               setselected_row(row)
// //               follow_up_dialog_open()
// //               get_prospectus_follow_up(row?.id)
// //             }} className="flex items-center justify-center cursor-pointer">{row.last_followup_date == null ? getFormattedDate(new Date()) : getFormattedDate(new Date(row.last_followup_date))}</div>
// //           );
// //         },
// //       },

// //       {
// //         Header: "",
// //         id: "action",
// //         accessor: (row) => row,
// //         Cell: (props) => (
// //           <ActionColumn
// //             delete_st={delete_st}
// //             row={props.row.original}
// //             open_formDialog={open_formDialog}
// //             upd_state_data={upd_state_data}
// //             upd_list_data={upd_list_data}
// //             prospectus_arr={prospectus_arr}
// //           />
// //         ),
// //       },
// //     ],
// //     [prospectus_arr, pageSize, pageIndex]
// //   );

// //   const onPaginationChange = (page) => {
// //     upd_paging_data({
// //       pageIndex: page,
// //     });
// //   };

// //   const onSelectChange = (pageSize) => {
// //     upd_paging_data({
// //       pageSize,
// //       pageIndex: 1
// //     });
// //   };
// //   const [row_data, setrow_data] = useState([]);
// //   const [fee_data, setfee_data] = useState([]);
// //   const [student_profile, setstudent_profile] = useState([]);
// //   const ref_print = useRef(null);
// //   const generateprint = useReactToPrint({
// //     documentTitle: "",
// //     content: () => ref_print.current,
// //   });
// //   const [dialogIsOpen, setIsOpen] = useState(false);

// //   const openDialog = () => {
// //     setIsOpen(true);
// //   };

// //   const onDialogClose = (e) => {
// //     console.log("onDialogClose", e);
// //     setIsOpen(false);
// //   };
// //   const get_data = (r_id) => {
// //     const param_data = {
// //       t_id: r_id,
// //       prosp: true
// //     };
// //     get_recipt_details_api(param_data)
// //       .then((res) => {
// //         openDialog();
// //         setrow_data({
// //           ...row_data,
// //           installment_months: res.data.result[0]?.installment_months,
// //           installments: res.data.result[0]?.installments,
// //           // createdAt: res.data.result[0]?.createdAt,
// //           txn_date: res.data.result[0]?.txn_date,
// //           balance: res.data.result[0]?.balance,
// //           session: res.data.result[0]?.session,
// //           rct_id: res.data.result[0]?.rct_id,
// //           class_name: res.data.result[0]?.class_name,
// //           section_name: res.data.result[0]?.section_name,
// //           name: res.data.result[0]?.name,
// //           father_name: res.data.result[0]?.father_name,
// //         });
// //         setfee_data(res.data.result);
// //         openDialog();
// //       })
// //       .catch((err) => {
// //         console.log(err);
// //       });
// //   };
// //   const [follow_up_dialog, setfollow_up_dialog] = useState(false)
// //   const follow_up_dialog_open = () => {
// //     setfollow_up_dialog(true)
// //   }
// //   const follow_up_dialog_cloase = () => {
// //     setfollow_up_dialog(false)
// //   }
// //   // const 
// //   const [remark, setremark] = useState('')
// //   const [status, setstatus] = useState('')

// //   const insert_prospectus_follow_up = () => {
// //     if (remark != '') {
// //       const param = {
// //         prosp_id: selected_row?.id,
// //         follow_up_date: new Date(),
// //         remark,
// //         status
// //       }
// //       insert_prospectus_follow_up_api(param).then((res) => {
// //         OpenNotification("success", "Success")
// //         setremark('')
// //         setstatus('')
// //         follow_up_dialog_cloase()
// //       }).catch((err) => {
// //         console.error(err);
// //       })
// //     }
// //   }
// //   const [follow_up_data, setfollow_up_data] = useState([])
// //   const get_prospectus_follow_up = (id) => {
// //     const param = {
// //       prosp_id: id
// //     }
// //     get_prospectus_follow_up_api(param).then((res) => {
// //       setfollow_up_data(res?.data?.data)
// //     }).catch((err) => {
// //       console.error(err);
// //     })
// //   }
// //   const status_options = [{
// //     label: "Intrested", value: "Intrested"
// //   }, {
// //     label: "Not Intreseted", value: "Not Intrested"
// //   }]

// //   return (
// //     <>
// //       <Changed_DataTable
// //         paddingBottom="6px"
// //         paddingTop="6px"
// //         columns={columns}
// //         data={prospectus_arr}
// //         pagingData={tableData}
// //         onPaginationChange={onPaginationChange}
// //         onSelectChange={onSelectChange}
// //         // pageSizes={[15, 25, 50, 100]}
// //       />

// //       <Dialog
// //         contentClassName="p-0 overflow-hidden"
// //         closable={false}
// //         isOpen={follow_up_dialog}
// //         onClose={follow_up_dialog_cloase}
// //         onRequestClose={follow_up_dialog_cloase}
// //         width={600}
// //       >
// //         <div className="w-full pb-2">
// //           {/* Header */}
// //           <div className="px-4 flex justify-between py-3 bg-slate-50 border-t-4">
// //             <div>&nbsp;</div>
// //             <h5 className="">Follow Up</h5>
// //             <h5 className="flex items-center justify-center cursor-pointer">
// //               <HiX onClick={follow_up_dialog_cloase} />
// //             </h5>
// //           </div>

// //           {/* Input Section */}
// //           <div className="">
// //             <div style={{
// //               backgroundImage: `url(${doodle})`,
// //               backgroundRepeat: "repeat",
// //               backgroundSize: "670px 100px",
// //               // backgroundColor:"#f5f5f5"
// //             }}>
// //               <div className="px-4 py-4">
// //                 <textarea
// //                   className="h-[60px] text-[14px] p-2 border rounded w-full resize-none"
// //                   placeholder="Text area example"
// //                   onChange={(e) => setremark(e.target.value)}
// //                   rows={2}
// //                 />

// //                 <div className="mt-2 flex flex-row justify-end gap-4 w-full">
// //                   <Select
// //                     size="sm"
// //                     options={status_options}
// //                     onChange={(e) => setstatus(e.value)}
// //                     className="w-[180px]"
// //                     placeholder="Select Status"
// //                   />
// //                   <Button
// //                     size="sm"
// //                     variant="solid"
// //                     onClick={insert_prospectus_follow_up}
// //                   >
// //                     Save
// //                   </Button>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Follow-Up Data Section (Fixed Height with Scroll) */}
// //           <div className="px-4 max-h-[300px] overflow-y-auto">
// //             {follow_up_data?.map((item, index) => (
// //               <div key={index} className="my-2 mt-4">
// //                 <p className="text-[12px]">{item?.remark}</p>
// //                 <div className="mt-1 flex flex-row justify-between w-full">
// //                   <p className="text-[10px] font-bold">{item?.status}</p>
// //                   <p className="text-[10px] font-semibold">{item?.follow_up_date}</p>
// //                 </div>
// //                 <hr className="border-t border-gray-200 border-dashed mt-2" />
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </Dialog>

// //       <Dialog
// //         contentClassName="p-0 overflow-hidden"
// //         closable={false}
// //         isOpen={dialogIsOpen}
// //         onClose={onDialogClose}
// //         onRequestClose={onDialogClose}
// //         width={600}
// //       >
// //         <div className="w-full pb-2">
// //           <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
// //             <div>&nbsp;</div>
// //             <h5 className="">Fee Reciept</h5>
// //             <h5 className="flex items-center justify-center cursor-pointer">
// //               <HiX onClick={onDialogClose} />
// //             </h5>
// //           </div>
// //           <Fee_rct_comp
// //             student_profile={student_profile}
// //             fee_data={fee_data}
// //             row_data={row_data}
// //             generatepdf={generateprint}
// //             dialog={true}
// //             show_footer={false}
// //           />
// //         </div>
// //       </Dialog>
// //     </>
// //   );
// // };

// // export default Prospectus_Table;




// import { Changed_DataTable } from "components/shared";
// import { Badge, Button, Dialog, Dropdown, Input, Select, Tooltip } from "components/ui";
// import { getFormattedDate } from "constants/app.constant";
// import React, { useMemo, useRef, useState } from "react";
// import { GiCancel, GiCheckMark } from "react-icons/gi";
// import {
//   HiOutlineDotsVertical,
//   HiOutlinePencil,
//   HiOutlinePencilAlt,
//   HiOutlineTrash,
//   HiX,
// } from "react-icons/hi";
// import { useReactToPrint } from "react-to-print";
// import { cancel_prospectus, delete_prospectus_api, get_prospectus_follow_up_api, get_recipt_details_api, insert_prospectus_follow_up_api, update_prospectus_admission_api } from "services/SchoolService";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import OpenNotification from "utilities/ToastNotification";
// import useThemeClass from "utils/hooks/useThemeClass";
// import Fee_rct_comp from "views/PDF/Components/Fee_rct_comp";
// import doodle from "assets/ui/doodle.png"
// import { useMediaQuery } from "@mui/material";

// const ActionColumn = ({ row, open_formDialog, upd_state_data, delete_st, upd_list_data, prospectus_arr }) => {
//   const { textTheme } = useThemeClass();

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
//             <Tooltip title={"Edit"}>
//               <span
//                 className={`cursor-pointer p-2 hover:${textTheme}`}
//                 onClick={() => {
//                   open_formDialog();
//                   upd_state_data({
//                     id: row.id,
//                     name: row.name,
//                     father_name: row.father_name,
//                     class_id: row.class_id,
//                     gender: row.gender,
//                     dob: row.dob,
//                     phone: row.phone,
//                     class_name: row.class_name,
//                     createdAt: row.createdAt,
//                   });
//                 }}
//               >
//                 <HiOutlinePencilAlt />
//               </span>
//             </Tooltip>
//             <Tooltip title={"Delete"}>
//               <span
//                 className={`cursor-pointer p-2 hover:${textTheme}`}
//                 onClick={(e) => {
//                   Openconfirm_dialog(
//                     "Delete",
//                     "Do you want to delete this student",
//                     () => {
//                       delete_st(row.id);
//                     }
//                   );
//                 }}
//               >
//                 <HiOutlineTrash />
//               </span>
//             </Tooltip>
//             <Tooltip title={"Cancel Prospectus"}>
//               <span
//                 className={`cursor-pointer p-2 hover:${textTheme}`}
//                 onClick={(e) => {
//                   Openconfirm_dialog(
//                     "Cancel",
//                     "Do you want to cancel this Prospectus ?",
//                     () => {
//                       const param = {
//                         p_id: row?.id
//                       };
//                       cancel_prospectus(param).then((res) => {
//                         if (res) {
//                           OpenNotification("success", "Prospectus Cancel");
//                           const res_data = prospectus_arr.filter((el) => {
//                             return el.id != row?.id;
//                           });

//                           upd_list_data({ prospectus_arr: res_data, stored_arr: res_data });
//                         }
//                       }).catch((err) => {
//                         console.error(err);
//                       })

//                     }
//                   );
//                 }}
//               >
//                 <GiCancel />
//               </span>
//             </Tooltip>
//             <Tooltip title={"Admission Status"}>
//               <span
//                 className={`cursor-pointer p-2 hover:${textTheme}`}
//                 onClick={(e) => {
//                   Openconfirm_dialog(
//                     "CancAlertel",
//                     "Do you want to Update the Admission Status ?",
//                     () => {
//                       const param = {
//                         id: row?.id,
//                         admission_taken: row?.admission_taken ? 0 : 1
//                       };
//                       update_prospectus_admission_api(param).then((res) => {
//                         if (res) {
//                           OpenNotification("success", "Prospectus Update");
//                           const res_data = prospectus_arr.map((el) => {
//                             if (el.id == row?.id) {
//                               return { ...el, admission_taken: row?.admission_taken ? 0 : 1 }; // Updating admission_taken value
//                             }
//                             return el;
//                           });

//                           upd_list_data({ prospectus_arr: res_data, stored_arr: res_data });

//                         }
//                       }).catch((err) => {
//                         console.error(err);
//                       })

//                     }
//                   );
//                 }}
//               >
//                 <GiCheckMark />
//               </span>
//             </Tooltip>


//           </div>
//         </Dropdown.Item>
//       </Dropdown>
//     </div>
//   );
// };

// const Prospectus_Table = ({ prop_data }) => {
//   const {
//     list_data,
//     open_formDialog,
//     upd_state_data,
//     upd_list_data,
//     filterData,
//     paging_data,
//     upd_paging_data,
//   } = prop_data;
//   const { prospectus_arr, total } = list_data;
//   const { pageIndex, pageSize, sort } = paging_data;
//   const { text } = filterData;

//   const tableData = useMemo(
//     () => ({ pageIndex, pageSize, sort, text, total }),
//     [pageIndex, pageSize, sort, text, total]
//   );

//   const delete_st = (id) => {
//     delete_prospectus_api({ id })
//       .then((res) => {
//         const res_data = prospectus_arr.filter((el) => {
//           return el.id != id;
//         });
//         // console.log({ res_data });
//         upd_list_data({ prospectus_arr: res_data, stored_arr: res_data });
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };
//   const update_admission = () => {
//     update_prospectus_admission_api()
//   }
//   const [selected_row, setselected_row] = useState([])

//   const uiMatches = useMediaQuery("(min-width:1152px)");

//   const columns = React.useMemo(
//     () => [
//       {
//         Header: <div style={{ width: "40px" }}>#</div>,
//         accessor: "reg_no",
//         sortable: false,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-center  w-[40px]">
//               <span>
//                 {pageSize * (pageIndex - 1) + props.cell.row.index + 1}
//               </span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: <div style={{ textAlign: "start" }}>Form No</div>,
//         accessor: "name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div onClick={() => {
//               setstudent_profile([
//                 {

//                   st_id: row?.prosp_id,
//                 },
//               ]);
//               get_data(row?.id)
//             }} className="flex items-center justify-start cursor-pointer gap-3">

//               {row?.admission_taken ?
//                 <Tooltip title="Admission Taken">
//                   <span style={{ position: "relative", display: "inline-block" }}>
//                     {row.prosp_id ? row.prosp_id : row?.id}

//                     <div
//                       style={{
//                         position: "absolute",
//                         top: "0px",
//                         right: "-10px",
//                         width: "8px",
//                         height: "8px",
//                         backgroundColor: "green",
//                         borderRadius: "50%",
//                         pointerEvents: "none", // Prevents cursor flickering
//                       }}
//                     ></div>

//                   </span>
//                 </Tooltip>
//                 :
//                 <span>{row.prosp_id ? row.prosp_id : row?.id}</span>
//               }
//             </div>
//           );
//         },
//       },
//       // {
//       //   Header: <div style={{ textAlign: "start" }}>Date</div>,
//       //   accessor: "naXCVme",
//       //   // sortable: true,
//       //   Cell: (props) => {
//       //     const row = props.row.original;
//       //     return (
//       //       <div className="flex items-center justify-start  gap-3">
//       //         <span>{getFormattedDate(new Date(row.createdAt))}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//       ...(!uiMatches
//         ? [
//           {
//             Header: <div style={{ textAlign: "start" }}>Date</div>,
//             accessor: "createdAt", // assuming this is the correct key
//             Cell: (props) => {
//               const row = props.row.original;
//               const date = new Date(row.createdAt); // ← make sure this exists

//               const formatted =
//                 date.getDate().toString().padStart(2, "0") +
//                 "-" +
//                 date.toLocaleString("default", { month: "short" }); // "Jun"

//               return (
//                 <div className="flex items-center justify-start gap-3">
//                   <span>{formatted}</span>
//                 </div>
//               );
//             },
//           }

//         ]
//         : [
//           {
//             Header: <div style={{ textAlign: "start" }}>Date</div>,
//             accessor: "naXCVme",
//             // sortable: true,
//             Cell: (props) => {
//               const row = props.row.original;
//               return (
//                 <div className="flex items-center justify-start  gap-3">
//                   <span>{getFormattedDate(new Date(row.createdAt))}</span>
//                 </div>
//               );
//             },
//           },
//         ]),
//       {
//         Header: <div style={{ textAlign: "start" }}>Name</div>,
//         accessor: "nCXVame",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-start  gap-3">
//               <span>{row.name}</span>
//             </div>
//           );
//         },
//       },
//       // {
//       //   Header: <div style={{ textAlign: "start" }}>Father Name</div>,
//       //   accessor: "father_name",
//       //   // sortable: true,
//       //   Cell: (props) => {
//       //     const row = props.row.original;
//       //     return (
//       //       <div className="flex items-center justify-start">
//       //         <span>{row.father_name}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//       ...(uiMatches
//         ? [
//           {
//             id: "father_name", // ✅ required if Header is JSX
//             Header: <div style={{ textAlign: "start" }}>Father Name</div>,
//             accessor: "father_name",
//             Cell: (props) => {
//               const row = props.row.original;
//               return (
//                 <div className="flex items-center justify-start ">
//                   <span>{row.father_name}</span>
//                 </div>
//               );
//             },
//           },
//         ]
//         : []
//       ),

//       {
//         Header: "Class",
//         accessor: "class",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           return (
//             <div className="flex items-center justify-center">
//               <span>{row.class_name}</span>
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
//         Header: "DOB",
//         accessor: "dob",
//         sortable: true,
//         Cell: (props) => {
//           const { dob } = props.row.original;
//           return (
//             <div className="flex items-center justify-center">
//               <span>{dob ? getFormattedDate(new Date(dob)) : ""}</span>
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
//             <div className="flex items-center justify-center">{row.phone}</div>
//           );
//         },
//       },
//       // {
//       //   Header: "Follow Up",
//       //   accessor: "last_followup_date",
//       //   // sortable: true,
//       //   Cell: (props) => {
//       //     const row = props.row.original;
//       //     return (
//       //       <div onClick={() => {
//       //         setselected_row(row)
//       //         follow_up_dialog_open()
//       //         get_prospectus_follow_up(row?.id)
//       //       }} className="flex items-center justify-center cursor-pointer">{row.last_followup_date == null ? getFormattedDate(new Date()) : getFormattedDate(new Date(row.last_followup_date))}</div>
//       //     );
//       //   },
//       // },
//       ...(!uiMatches
//         ? [
//           {
//             Header: "Follow Up",
//             accessor: "last_followup_date",
//             Cell: (props) => {
//               const row = props.row.original;
//               const rawDate = row.last_followup_date;

//               const date = rawDate ? new Date(rawDate) : new Date();

//               const formatted =
//                 date.getDate().toString().padStart(2, "0") +
//                 "-" +
//                 date.toLocaleString("default", { month: "short" }); // e.g. 30-Jun

//               return (
//                 <div
//                   onClick={() => {
//                     setselected_row(row);
//                     follow_up_dialog_open();
//                     get_prospectus_follow_up(row?.id);
//                   }}
//                   className="flex items-center justify-center cursor-pointer"
//                 >
//                   <b>{formatted}</b>
//                 </div>
//               );
//             },
//           }


//         ]
//         : [
//           {
//             Header: "Follow Up",
//             accessor: "last_followup_date",
//             // sortable: true,
//             Cell: (props) => {
//               const row = props.row.original;
//               return (
//                 <div onClick={() => {
//                   setselected_row(row)
//                   follow_up_dialog_open()
//                   get_prospectus_follow_up(row?.id)
//                 }} className="flex items-center justify-center cursor-pointer">{row.last_followup_date == null ? getFormattedDate(new Date()) : getFormattedDate(new Date(row.last_followup_date))}</div>
//               );
//             },
//           },
//         ]),

//       {
//         Header: "",
//         id: "action",
//         accessor: (row) => row,
//         Cell: (props) => (
//           <ActionColumn
//             delete_st={delete_st}
//             row={props.row.original}
//             open_formDialog={open_formDialog}
//             upd_state_data={upd_state_data}
//             upd_list_data={upd_list_data}
//             prospectus_arr={prospectus_arr}
//           />
//         ),
//       },
//     ],
//     [prospectus_arr, pageSize, pageIndex]
//   );

//   const onPaginationChange = (page) => {
//     upd_paging_data({
//       pageIndex: page,
//     });
//   };

//   const onSelectChange = (pageSize) => {
//     upd_paging_data({
//       pageSize,
//       pageIndex: 1
//     });
//   };
//   const [row_data, setrow_data] = useState([]);
//   const [fee_data, setfee_data] = useState([]);
//   const [student_profile, setstudent_profile] = useState([]);
//   const ref_print = useRef(null);
//   const generateprint = useReactToPrint({
//     documentTitle: "",
//     content: () => ref_print.current,
//   });
//   const [dialogIsOpen, setIsOpen] = useState(false);

//   const openDialog = () => {
//     setIsOpen(true);
//   };

//   const onDialogClose = (e) => {
//     console.log("onDialogClose", e);
//     setIsOpen(false);
//   };
//   const get_data = (r_id) => {
//     const param_data = {
//       t_id: r_id,
//       prosp: true
//     };
//     get_recipt_details_api(param_data)
//       .then((res) => {
//         openDialog();
//         setrow_data({
//           ...row_data,
//           installment_months: res.data.result[0]?.installment_months,
//           installments: res.data.result[0]?.installments,
//           // createdAt: res.data.result[0]?.createdAt,
//           txn_date: res.data.result[0]?.txn_date,
//           balance: res.data.result[0]?.balance,
//           session: res.data.result[0]?.session,
//           rct_id: res.data.result[0]?.rct_id,
//           class_name: res.data.result[0]?.class_name,
//           section_name: res.data.result[0]?.section_name,
//           name: res.data.result[0]?.name,
//           father_name: res.data.result[0]?.father_name,
//         });
//         setfee_data(res.data.result);
//         openDialog();
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };
//   const [follow_up_dialog, setfollow_up_dialog] = useState(false)
//   const follow_up_dialog_open = () => {
//     setfollow_up_dialog(true)
//   }
//   const follow_up_dialog_cloase = () => {
//     setfollow_up_dialog(false)
//   }
//   // const 
//   const [remark, setremark] = useState('')
//   const [status, setstatus] = useState('')

//   const insert_prospectus_follow_up = () => {
//     if (remark != '') {
//       const param = {
//         prosp_id: selected_row?.id,
//         follow_up_date: new Date(),
//         remark,
//         status
//       }
//       insert_prospectus_follow_up_api(param).then((res) => {
//         OpenNotification("success", "Success")
//         setremark('')
//         setstatus('')
//         follow_up_dialog_cloase()
//       }).catch((err) => {
//         console.error(err);
//       })
//     }
//   }
//   const [follow_up_data, setfollow_up_data] = useState([])
//   const get_prospectus_follow_up = (id) => {
//     const param = {
//       prosp_id: id
//     }
//     get_prospectus_follow_up_api(param).then((res) => {
//       setfollow_up_data(res?.data?.data)
//     }).catch((err) => {
//       console.error(err);
//     })
//   }
//   const status_options = [{
//     label: "Intrested", value: "Intrested"
//   }, {
//     label: "Not Intreseted", value: "Not Intrested"
//   }]

//   return (
//     <>
//       <Changed_DataTable
//         paddingBottom="6px"
//         paddingTop="6px"
//         columns={columns}
//         data={prospectus_arr}
//         pagingData={tableData}
//         onPaginationChange={onPaginationChange}
//         onSelectChange={onSelectChange}
//       // pageSizes={[15, 25, 50, 100]}
//       />

//       <Dialog
//         contentClassName="p-0 overflow-hidden"
//         closable={false}
//         isOpen={follow_up_dialog}
//         onClose={follow_up_dialog_cloase}
//         onRequestClose={follow_up_dialog_cloase}
//         width={700}

//       >
//         <div className="w-full ">
//           {/* Header */}
//           <div className="px-4 flex justify-between py-3 bg-slate-50 border-t-4">
//             <div>&nbsp;</div>
//             <h5 className="">Follow Up</h5>
//             <h5 className="flex items-center justify-center cursor-pointer">
//               <HiX onClick={follow_up_dialog_cloase} />
//             </h5>
//           </div>

//           {/* Input Section */}
//           <div className="">
//             <div style={{
//               // backgroundImage: `url(${doodle})`,
//               backgroundRepeat: "repeat",
//               backgroundSize: "670px 100px",

//             }}>
//               <div className="px-4 py-4">
//                 <textarea
//                   className="h-[60px] text-[14px] p-2 border rounded w-full resize-none"
//                   placeholder="Text area example"
//                   onChange={(e) => setremark(e.target.value)}
//                   rows={2}
//                 />

//                 <div className="mt-2 flex flex-row justify-end gap-4 w-full">
//                   <Select
//                     size="sm"
//                     options={status_options}
//                     onChange={(e) => setstatus(e.value)}
//                     className="w-[180px]"
//                     placeholder="Select Status"
//                     styles={{
//                       menuPortal: (base) => ({ ...base, zIndex: 99 }),
//                     }}
//                     menuPortalTarget={document.body}
//                   />
//                   <Button
//                     size="sm"
//                     variant="solid"
//                     onClick={insert_prospectus_follow_up}
//                   >
//                     Save
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <hr className="h-[2px] w-[700px] border-t-2 border-dashed-black mx-2" />
//           {/* Follow-Up Data Section (Fixed Height with Scroll) */}
//           <div className="px-4 max-h-[300px] overflow-y-auto bg-gray-100">

//             {follow_up_data?.map((item, index) => (
//               <div key={index} className="my-2 mt-4">
//                 <p className="text-[14px]">{item?.remark}</p>
//                 <div className="mt-1 flex flex-row justify-between w-full">
//                   <p className="text-[12px] font-bold">{item?.status}</p>
//                   <p className="text-[12px] font-semibold">{item?.follow_up_date}</p>
//                 </div>
//                 {/* <hr className="border-t border-gray-200 border-dashed mt-2" /> */}
//               </div>
//             ))}
//           </div>
//         </div>
//       </Dialog>

//       <Dialog
//         contentClassName="p-0 overflow-hidden"
//         closable={false}
//         isOpen={dialogIsOpen}
//         onClose={onDialogClose}
//         onRequestClose={onDialogClose}
//         width={600}
//       >
//         <div className="w-full pb-2">
//           <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
//             <div>&nbsp;</div>
//             <h5 className="">Fee Reciept</h5>
//             <h5 className="flex items-center justify-center cursor-pointer">
//               <HiX onClick={onDialogClose} />
//             </h5>
//           </div>
//           <Fee_rct_comp
//             student_profile={student_profile}
//             fee_data={fee_data}
//             row_data={row_data}
//             generatepdf={generateprint}
//             dialog={true}
//             show_footer={false}
//           />
//         </div>
//       </Dialog>
//     </>
//   );
// };

// export default Prospectus_Table;

import { Changed_DataTable } from "components/shared";
import {
  Badge,
  Button,
  Dialog,
  Dropdown,
  Input,
  Select,
  Tooltip,
} from "components/ui";
import { getFormattedDate } from "constants/app.constant";
import React, { useMemo, useRef, useState } from "react";
import { GiCancel, GiCheckMark } from "react-icons/gi";
import {
  HiOutlineDotsVertical,
  HiOutlinePencil,
  HiOutlinePencilAlt,
  HiOutlineTrash,
  HiX,
} from "react-icons/hi";
import { useReactToPrint } from "react-to-print";
import {
  cancel_prospectus,
  delete_prospectus_api,
  get_prospectus_follow_up_api,
  get_recipt_details_api,
  insert_prospectus_follow_up_api,
  update_prospectus_admission_api,
} from "services/SchoolService";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import OpenNotification from "utilities/ToastNotification";
import useThemeClass from "utils/hooks/useThemeClass";
import Fee_rct_comp from "views/PDF/Components/Fee_rct_comp";
import doodle from "assets/ui/doodle.png";
import { useMediaQuery } from "@mui/material";

const ActionColumn = ({
  row,
  open_formDialog,
  upd_state_data,
  delete_st,
  upd_list_data,
  prospectus_arr,
}) => {
  const { textTheme } = useThemeClass();

  return (
    <div className="flex justify-center text-lg">
      <Dropdown
        renderTitle={<HiOutlineDotsVertical className="cursor-pointer" />}
        placement="middle-end-bottom"
        title="Hover"
        trigger="hover"
      >
        <Dropdown.Item eventKey="a">
          <div style={{ display: "flex", alignItems: "center" }}>
            <Tooltip title={"Edit"}>
              <span
                className={`cursor-pointer p-2 hover:${textTheme}`}
                onClick={() => {
                  open_formDialog();
                  upd_state_data({
                    id: row.id,
                    name: row.name,
                    father_name: row.father_name,
                    class_id: row.class_id,
                    gender: row.gender,
                    dob: row.dob,
                    phone: row.phone,
                    class_name: row.class_name,
                    createdAt: row.createdAt,
                  });
                }}
              >
                <HiOutlinePencilAlt />
              </span>
            </Tooltip>
            <Tooltip title={"Delete"}>
              <span
                className={`cursor-pointer p-2 hover:${textTheme}`}
                onClick={(e) => {
                  Openconfirm_dialog(
                    "Delete",
                    "Do you want to delete this student",
                    () => {
                      delete_st(row.id);
                    }
                  );
                }}
              >
                <HiOutlineTrash />
              </span>
            </Tooltip>
            <Tooltip title={"Cancel Prospectus"}>
              <span
                className={`cursor-pointer p-2 hover:${textTheme}`}
                onClick={(e) => {
                  Openconfirm_dialog(
                    "Cancel",
                    "Do you want to cancel this Prospectus ?",
                    () => {
                      const param = {
                        p_id: row?.id,
                      };
                      cancel_prospectus(param)
                        .then((res) => {
                          if (res) {
                            OpenNotification("success", "Prospectus Cancel");
                            const res_data = prospectus_arr.filter((el) => {
                              return el.id != row?.id;
                            });

                            upd_list_data({
                              prospectus_arr: res_data,
                              stored_arr: res_data,
                            });
                          }
                        })
                        .catch((err) => {
                          console.error(err);
                        });
                    }
                  );
                }}
              >
                <GiCancel />
              </span>
            </Tooltip>
            <Tooltip title={"Admission Status"}>
              <span
                className={`cursor-pointer p-2 hover:${textTheme}`}
                onClick={(e) => {
                  Openconfirm_dialog(
                    "CancAlertel",
                    "Do you want to Update the Admission Status ?",
                    () => {
                      const param = {
                        id: row?.id,
                        admission_taken: row?.admission_taken ? 0 : 1,
                      };
                      update_prospectus_admission_api(param)
                        .then((res) => {
                          if (res) {
                            OpenNotification("success", "Prospectus Update");
                            const res_data = prospectus_arr.map((el) => {
                              if (el.id == row?.id) {
                                return {
                                  ...el,
                                  admission_taken: row?.admission_taken ? 0 : 1,
                                }; // Updating admission_taken value
                              }
                              return el;
                            });

                            upd_list_data({
                              prospectus_arr: res_data,
                              stored_arr: res_data,
                            });
                          }
                        })
                        .catch((err) => {
                          console.error(err);
                        });
                    }
                  );
                }}
              >
                <GiCheckMark />
              </span>
            </Tooltip>
          </div>
        </Dropdown.Item>
      </Dropdown>
    </div>
  );
};

const Prospectus_Table = ({ prop_data }) => {
  const {
    list_data,
    open_formDialog,
    upd_state_data,
    upd_list_data,
    filterData,
    paging_data,
    upd_paging_data,
  } = prop_data;
  const { prospectus_arr, total } = list_data;
  const { pageIndex, pageSize, sort } = paging_data;
  const { text } = filterData;

  const tableData = useMemo(
    () => ({ pageIndex, pageSize, sort, text, total }),
    [pageIndex, pageSize, sort, text, total]
  );

  const delete_st = (id) => {
    delete_prospectus_api({ id })
      .then((res) => {
        const res_data = prospectus_arr.filter((el) => {
          return el.id != id;
        });
        // console.log({ res_data });
        upd_list_data({ prospectus_arr: res_data, stored_arr: res_data });
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const update_admission = () => {
    update_prospectus_admission_api();
  };
  const [selected_row, setselected_row] = useState([]);

  const uiMatches = useMediaQuery("(min-width:1152px)");

  // const columns = React.useMemo(
  //   () => [
  //     {
  //       Header: <div style={{ width: "40px" }}>#</div>,
  //       accessor: "reg_no",
  //       sortable: false,
  //       Cell: (props) => {
  //         const row = props.row.original;
  //         return (
  //           <div className="flex items-center justify-center  w-[40px]">
  //             <span>
  //               {pageSize * (pageIndex - 1) + props.cell.row.index + 1}
  //             </span>
  //           </div>
  //         );
  //       },
  //     },
  //     {
  //       Header: <div style={{ textAlign: "start" }}>Form No</div>,
  //       accessor: "name",
  //       // sortable: true,
  //       Cell: (props) => {
  //         const row = props.row.original;
  //         return (
  //           <div onClick={() => {
  //             setstudent_profile([
  //               {

  //                 st_id: row?.prosp_id,
  //               },
  //             ]);
  //             get_data(row?.id)
  //           }} className="flex items-center justify-start cursor-pointer gap-3">

  //             {row?.admission_taken ?
  //               <Tooltip title="Admission Taken">
  //                 <span style={{ position: "relative", display: "inline-block" }}>
  //                   {row.prosp_id ? row.prosp_id : row?.id}

  //                   <div
  //                     style={{
  //                       position: "absolute",
  //                       top: "0px",
  //                       right: "-10px",
  //                       width: "8px",
  //                       height: "8px",
  //                       backgroundColor: "green",
  //                       borderRadius: "50%",
  //                       pointerEvents: "none", // Prevents cursor flickering
  //                     }}
  //                   ></div>

  //                 </span>
  //               </Tooltip>
  //               :
  //               <span>{row.prosp_id ? row.prosp_id : row?.id}</span>
  //             }
  //           </div>
  //         );
  //       },
  //     },
  //     // {
  //     //   Header: <div style={{ textAlign: "start" }}>Date</div>,
  //     //   accessor: "naXCVme",
  //     //   // sortable: true,
  //     //   Cell: (props) => {
  //     //     const row = props.row.original;
  //     //     return (
  //     //       <div className="flex items-center justify-start  gap-3">
  //     //         <span>{getFormattedDate(new Date(row.createdAt))}</span>
  //     //       </div>
  //     //     );
  //     //   },
  //     // },
  //     ...(!uiMatches
  //       ? [
  //         {
  //           Header: <div style={{ textAlign: "start" }}>Date</div>,
  //           accessor: "createdAt", // assuming this is the correct key
  //           Cell: (props) => {
  //             const row = props.row.original;
  //             const date = new Date(row.createdAt); // ← make sure this exists

  //             const formatted =
  //               date.getDate().toString().padStart(2, "0") +
  //               "-" +
  //               date.toLocaleString("default", { month: "short" }); // "Jun"

  //             return (
  //               <div className="flex items-center justify-start gap-3">
  //                 <span>{formatted}</span>
  //               </div>
  //             );
  //           },
  //         }

  //       ]
  //       : [
  //         {
  //           Header: <div style={{ textAlign: "start" }}>Date</div>,
  //           accessor: "naXCVme",
  //           // sortable: true,
  //           Cell: (props) => {
  //             const row = props.row.original;
  //             return (
  //               <div className="flex items-center justify-start  gap-3">
  //                 <span>{getFormattedDate(new Date(row.createdAt))}</span>
  //               </div>
  //             );
  //           },
  //         },
  //       ]),
  //     {
  //       Header: <div style={{ textAlign: "start" }}>Name</div>,
  //       accessor: "nCXVame",
  //       // sortable: true,
  //       Cell: (props) => {
  //         const row = props.row.original;
  //         return (
  //           <div className="flex items-center justify-start  gap-3">
  //             <span>{row.name}</span>
  //           </div>
  //         );
  //       },
  //     },
  //     // {
  //     //   Header: <div style={{ textAlign: "start" }}>Father Name</div>,
  //     //   accessor: "father_name",
  //     //   // sortable: true,
  //     //   Cell: (props) => {
  //     //     const row = props.row.original;
  //     //     return (
  //     //       <div className="flex items-center justify-start">
  //     //         <span>{row.father_name}</span>
  //     //       </div>
  //     //     );
  //     //   },
  //     // },
  //     ...(uiMatches
  //       ? [
  //         {
  //           id: "father_name", // ✅ required if Header is JSX
  //           Header: <div style={{ textAlign: "start" }}>Father Name</div>,
  //           accessor: "father_name",
  //           Cell: (props) => {
  //             const row = props.row.original;
  //             return (
  //               <div className="flex items-center justify-start ">
  //                 <span>{row.father_name}</span>
  //               </div>
  //             );
  //           },
  //         },
  //       ]
  //       : []
  //     ),

  //     {
  //       Header: "Class",
  //       accessor: "class",
  //       // sortable: true,
  //       Cell: (props) => {
  //         const row = props.row.original;
  //         return (
  //           <div className="flex items-center justify-center">
  //             <span>{row.class_name}</span>
  //           </div>
  //         );
  //       },
  //     },
  //     {
  //       Header: "Sex",
  //       accessor: "gender",
  //       sortable: true,
  //       Cell: (props) => {
  //         const { gender } = props.row.original;
  //         return (
  //           <div className="flex items-center justify-center">
  //             <span>{gender == 1 ? "M" : gender == 2 ? "F" : "O"}</span>
  //           </div>
  //         );
  //       },
  //     },
  //     {
  //       Header: "DOB",
  //       accessor: "dob",
  //       sortable: true,
  //       Cell: (props) => {
  //         const { dob } = props.row.original;
  //         return (
  //           <div className="flex items-center justify-center">
  //             <span>{dob ? getFormattedDate(new Date(dob)) : ""}</span>
  //           </div>
  //         );
  //       },
  //     },
  //     {
  //       Header: "Phone",
  //       accessor: "category",
  //       // sortable: true,
  //       Cell: (props) => {
  //         const { category } = props.row.original;
  //         const row = props.row.original;
  //         return (
  //           <div className="flex items-center justify-center">{row.phone}</div>
  //         );
  //       },
  //     },
  //     // {
  //     //   Header: "Follow Up",
  //     //   accessor: "last_followup_date",
  //     //   // sortable: true,
  //     //   Cell: (props) => {
  //     //     const row = props.row.original;
  //     //     return (
  //     //       <div onClick={() => {
  //     //         setselected_row(row)
  //     //         follow_up_dialog_open()
  //     //         get_prospectus_follow_up(row?.id)
  //     //       }} className="flex items-center justify-center cursor-pointer">{row.last_followup_date == null ? getFormattedDate(new Date()) : getFormattedDate(new Date(row.last_followup_date))}</div>
  //     //     );
  //     //   },
  //     // },
  //     ...(!uiMatches
  //       ? [
  //         {
  //           Header: "Follow Up",
  //           accessor: "last_followup_date",
  //           Cell: (props) => {
  //             const row = props.row.original;
  //             const rawDate = row.last_followup_date;

  //             const date = rawDate ? new Date(rawDate) : new Date();

  //             const formatted =
  //               date.getDate().toString().padStart(2, "0") +
  //               "-" +
  //               date.toLocaleString("default", { month: "short" }); // e.g. 30-Jun

  //             return (
  //               <div
  //                 onClick={() => {
  //                   setselected_row(row);
  //                   follow_up_dialog_open();
  //                   get_prospectus_follow_up(row?.id);
  //                 }}
  //                 className="flex items-center justify-center cursor-pointer"
  //               >
  //                 <b>{formatted}</b>
  //               </div>
  //             );
  //           },
  //         }

  //       ]
  //       : [
  //         {
  //           Header: "Follow Up",
  //           accessor: "last_followup_date",
  //           // sortable: true,
  //           Cell: (props) => {
  //             const row = props.row.original;
  //             return (
  //               <div onClick={() => {
  //                 setselected_row(row)
  //                 follow_up_dialog_open()
  //                 get_prospectus_follow_up(row?.id)
  //               }} className="flex items-center justify-center cursor-pointer">{row.last_followup_date == null ? getFormattedDate(new Date()) : getFormattedDate(new Date(row.last_followup_date))}</div>
  //             );
  //           },
  //         },
  //       ]),

  //     {
  //       Header: "",
  //       id: "action",
  //       accessor: (row) => row,
  //       Cell: (props) => (
  //         <ActionColumn
  //           delete_st={delete_st}
  //           row={props.row.original}
  //           open_formDialog={open_formDialog}
  //           upd_state_data={upd_state_data}
  //           upd_list_data={upd_list_data}
  //           prospectus_arr={prospectus_arr}
  //         />
  //       ),
  //     },
  //   ],
  //   [prospectus_arr, pageSize, pageIndex]
  // );

  const columns = React.useMemo(
    () => [
      {
        Header: <div style={{}}>#</div>,
        width: "5%",
        accessor: "reg_no",
        sortable: false,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center  w-[40px]">
              <span>
                {pageSize * (pageIndex - 1) + props.cell.row.index + 1}
              </span>
            </div>
          );
        },
      },
      {
        Header: <div style={{ textAlign: "start" }}>Form No</div>,
        width: "10%",
        accessor: "name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div
              onClick={() => {
                setstudent_profile([
                  {
                    st_id: row?.prosp_id,
                  },
                ]);
                get_data(row?.id);
              }}
              className="flex items-center justify-start cursor-pointer gap-3"
            >
              {row?.admission_taken ? (
                <Tooltip title="Admission Taken">
                  <span
                    style={{ position: "relative", display: "inline-block" }}
                  >
                    {row.prosp_id ? row.prosp_id : row?.id}

                    <div
                      style={{
                        position: "absolute",
                        top: "0px",
                        right: "-10px",
                        width: "8px",
                        height: "8px",
                        backgroundColor: "green",
                        borderRadius: "50%",
                        pointerEvents: "none", // Prevents cursor flickering
                      }}
                    ></div>
                  </span>
                </Tooltip>
              ) : (
                <span>{row.prosp_id ? row.prosp_id : row?.id}</span>
              )}
            </div>
          );
        },
      },

      ...(!uiMatches
        ? [
            {
              Header: <div style={{ textAlign: "center" }}>Date</div>,
              width: "10%",
              accessor: "createdAt", // assuming this is the correct key
              Cell: (props) => {
                const row = props.row.original;
                const date = new Date(row.createdAt); // ← make sure this exists

                const formatted =
                  date.getDate().toString().padStart(2, "0") +
                  "-" +
                  date.toLocaleString("default", { month: "short" }); // "Jun"

                return (
                  <div className="flex items-center justify-center gap-3">
                    <span>{formatted}</span>
                  </div>
                );
              },
            },
          ]
        : [
            {
              Header: <div style={{ textAlign: "start" }}>Date</div>,
              width: "10%",
              accessor: "naXCVme",
              // sortable: true,
              Cell: (props) => {
                const row = props.row.original;
                return (
                  <div className="flex items-center justify-start  gap-3">
                    <span>{getFormattedDate(new Date(row.createdAt))}</span>
                  </div>
                );
              },
            },
          ]),
      {
        Header: <div style={{ textAlign: "start" }}>Name</div>,
        width: "15%",
        accessor: "nCXVame",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-start  gap-3">
              <span>{row.name}</span>
            </div>
          );
        },
      },

      ...(uiMatches
        ? [
            {
              id: "father_name", // ✅ required if Header is JSX
              Header: <div style={{ textAlign: "start" }}>Father Name</div>,
              width: "15%",
              accessor: "father_name",
              Cell: (props) => {
                const row = props.row.original;
                return (
                  <div className="flex items-center justify-start ">
                    <span>{row.father_name}</span>
                  </div>
                );
              },
            },
          ]
        : []),

      {
        Header: "Class",
        width: "10%",
        accessor: "class",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center">
              <span>{row.class_name}</span>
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
        Header: "DOB",
        width: "10%",
        accessor: "dob",
        sortable: true,
        Cell: (props) => {
          const { dob } = props.row.original;
          return (
            <div className="flex items-center justify-center">
              <span>{dob ? getFormattedDate(new Date(dob)) : ""}</span>
            </div>
          );
        },
      },
      {
        Header: "Phone",
        width: "10%",
        accessor: "category",
        // sortable: true,
        Cell: (props) => {
          const { category } = props.row.original;
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center">{row.phone}</div>
          );
        },
      },

      ...(!uiMatches
        ? [
            {
              Header: "Follow Up",
              width: "10%",
              accessor: "last_followup_date",
              Cell: (props) => {
                const row = props.row.original;
                const rawDate = row.last_followup_date;

                const date = rawDate ? new Date(rawDate) : new Date();

                const formatted =
                  date.getDate().toString().padStart(2, "0") +
                  "-" +
                  date.toLocaleString("default", { month: "short" }); // e.g. 30-Jun

                return (
                  <div
                    onClick={() => {
                      setselected_row(row);
                      follow_up_dialog_open();
                      get_prospectus_follow_up(row?.id);
                    }}
                    className="flex items-center justify-center cursor-pointer"
                  >
                    <b>{formatted}</b>
                  </div>
                );
              },
            },
          ]
        : [
            {
              Header: "Follow Up",
              width: "10%",
              accessor: "last_followup_date",
              // sortable: true,
              Cell: (props) => {
                const row = props.row.original;
                return (
                  <div
                    onClick={() => {
                      setselected_row(row);
                      follow_up_dialog_open();
                      get_prospectus_follow_up(row?.id);
                    }}
                    className="flex items-center justify-center cursor-pointer"
                  >
                    {row.last_followup_date == null
                      ? getFormattedDate(new Date())
                      : getFormattedDate(new Date(row.last_followup_date))}
                  </div>
                );
              },
            },
          ]),

      {
        Header: "",
        id: "action",
        width: "3%",
        accessor: (row) => row,
        Cell: (props) => (
          <ActionColumn
            delete_st={delete_st}
            row={props.row.original}
            open_formDialog={open_formDialog}
            upd_state_data={upd_state_data}
            upd_list_data={upd_list_data}
            prospectus_arr={prospectus_arr}
          />
        ),
      },
    ],
    [prospectus_arr, pageSize, pageIndex]
  );

  const onPaginationChange = (page) => {
    upd_paging_data({
      pageIndex: page,
    });
  };

  const onSelectChange = (pageSize) => {
    upd_paging_data({
      pageSize,
      pageIndex: 1,
    });
  };
  const [row_data, setrow_data] = useState([]);
  const [fee_data, setfee_data] = useState([]);
  const [student_profile, setstudent_profile] = useState([]);
  const ref_print = useRef(null);
  const generateprint = useReactToPrint({
    documentTitle: "",
    content: () => ref_print.current,
  });
  const [dialogIsOpen, setIsOpen] = useState(false);

  const openDialog = () => {
    setIsOpen(true);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };
  const get_data = (r_id) => {
    const param_data = {
      t_id: r_id,
      prosp: true,
    };
    get_recipt_details_api(param_data)
      .then((res) => {
        openDialog();
        setrow_data({
          ...row_data,
          installment_months: res.data.result[0]?.installment_months,
          installments: res.data.result[0]?.installments,
          // createdAt: res.data.result[0]?.createdAt,
          txn_date: res.data.result[0]?.txn_date,
          balance: res.data.result[0]?.balance,
          session: res.data.result[0]?.session,
          rct_id: res.data.result[0]?.rct_id,
          class_name: res.data.result[0]?.class_name,
          section_name: res.data.result[0]?.section_name,
          name: res.data.result[0]?.name,
          father_name: res.data.result[0]?.father_name,
        });
        setfee_data(res.data.result);
        openDialog();
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const [follow_up_dialog, setfollow_up_dialog] = useState(false);
  const follow_up_dialog_open = () => {
    setfollow_up_dialog(true);
  };
  const follow_up_dialog_cloase = () => {
    setfollow_up_dialog(false);
  };
  // const
  const [remark, setremark] = useState("");
  const [status, setstatus] = useState("");

  const insert_prospectus_follow_up = () => {
    if (remark != "") {
      const param = {
        prosp_id: selected_row?.id,
        follow_up_date: new Date(),
        remark,
        status,
      };
      insert_prospectus_follow_up_api(param)
        .then((res) => {
          OpenNotification("success", "Success");
          setremark("");
          setstatus("");
          follow_up_dialog_cloase();
        })
        .catch((err) => {
          console.error(err);
        });
    }
  };
  const [follow_up_data, setfollow_up_data] = useState([]);
  const get_prospectus_follow_up = (id) => {
    const param = {
      prosp_id: id,
    };
    get_prospectus_follow_up_api(param)
      .then((res) => {
        setfollow_up_data(res?.data?.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };
  const status_options = [
    {
      label: "Intrested",
      value: "Intrested",
    },
    {
      label: "Not Intreseted",
      value: "Not Intrested",
    },
  ];

  return (
    <>
      <Changed_DataTable
        paddingBottom="6px"
        paddingTop="6px"
        columns={columns}
        data={prospectus_arr}
        pagingData={tableData}
        onPaginationChange={onPaginationChange}
        onSelectChange={onSelectChange}
        // pageSizes={[15, 25, 50, 100]}
      />

      <Dialog
        contentClassName="p-0 overflow-hidden"
        closable={false}
        isOpen={follow_up_dialog}
        onClose={follow_up_dialog_cloase}
        onRequestClose={follow_up_dialog_cloase}
        width={700}
      >
        <div className="w-full ">
          {/* Header */}
          <div className="px-4 flex justify-between py-3 bg-slate-50 border-t-4">
            <div>&nbsp;</div>
            <h5 className="">Follow Up</h5>
            <h5 className="flex items-center justify-center cursor-pointer">
              <HiX onClick={follow_up_dialog_cloase} />
            </h5>
          </div>

          {/* Input Section */}
          <div className="">
            <div
              style={{
                // backgroundImage: `url(${doodle})`,
                backgroundRepeat: "repeat",
                backgroundSize: "670px 100px",
              }}
            >
              <div className="px-4 py-4">
                <textarea
                  className="h-[60px] text-[14px] p-2 border rounded w-full resize-none"
                  placeholder="Text area example"
                  onChange={(e) => setremark(e.target.value)}
                  rows={2}
                />

                <div className="mt-2 flex flex-row justify-end gap-4 w-full">
                  <Select
                    size="sm"
                    options={status_options}
                    onChange={(e) => setstatus(e.value)}
                    className="w-[180px]"
                    placeholder="Select Status"
                    styles={{
                      menuPortal: (base) => ({ ...base, zIndex: 99 }),
                    }}
                    menuPortalTarget={document.body}
                  />
                  <Button
                    size="sm"
                    variant="solid"
                    onClick={insert_prospectus_follow_up}
                  >
                    Save
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <hr className="h-[2px] w-[700px] border-t-2 border-dashed-black mx-2" />
          {/* Follow-Up Data Section (Fixed Height with Scroll) */}
          <div className="px-4 max-h-[300px] overflow-y-auto bg-gray-100">
            {follow_up_data?.map((item, index) => (
              <div key={index} className="my-2 mt-4">
                <p className="text-[14px]">{item?.remark}</p>
                <div className="mt-1 flex flex-row justify-between w-full">
                  <p className="text-[12px] font-bold">{item?.status}</p>
                  <p className="text-[12px] font-semibold">
                    {item?.follow_up_date}
                  </p>
                </div>
                {/* <hr className="border-t border-gray-200 border-dashed mt-2" /> */}
              </div>
            ))}
          </div>
        </div>
      </Dialog>

      <Dialog
        contentClassName="p-0 overflow-hidden"
        closable={false}
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={600}
      >
        <div className="w-full pb-2">
          <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
            <div>&nbsp;</div>
            <h5 className="">Fee Reciept</h5>
            <h5 className="flex items-center justify-center cursor-pointer">
              <HiX onClick={onDialogClose} />
            </h5>
          </div>
          <Fee_rct_comp
            student_profile={student_profile}
            fee_data={fee_data}
            row_data={row_data}
            generatepdf={generateprint}
            dialog={true}
            show_footer={false}
          />
        </div>
      </Dialog>
    </>
  );
};

export default Prospectus_Table;