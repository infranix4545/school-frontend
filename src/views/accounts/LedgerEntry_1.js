// import React, { useEffect, useRef, useState } from "react";
// import { Avatar, Button, Dialog, Dropdown, Input, Pagination, Select, Tooltip, Upload } from "components/ui";
// import { MdEdit, MdDelete } from "react-icons/md";
// import NavHeading from "utilities/NavHeading";
// import { delete_ledger_api, get_all_ledger_api, get_all_pay_head_api, ledger_create_api, ledger_update_image } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import { check_permission, get_table_index, getFormattedDate, getPermissionsByPath, page_options } from "constants/app.constant";
// import { HiDownload, HiOutlineFilter } from "react-icons/hi";
// import { useMediaQuery } from "@mui/material";
// import { motion } from "framer-motion";
// import { IoAdd } from "react-icons/io5";
// import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
// import { HiOutlinePlus } from "react-icons/hi";
// import { useLocation } from "react-router-dom";
// import { ledger_file_name } from "utilities/getst_img_name";
// import { useSelector } from "react-redux";
// import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import CryptoJS from "crypto-js";
// import { MdDriveFolderUpload } from "react-icons/md";
// import { useReactToPrint } from "react-to-print";
// import LedgerEntryPageComp from "views/PDF/Components/Print_Comps/LedgerEntryPageComp";
// import Papa from "papaparse";
// import DownloadDDL from "utilities/DownloadDDL";
// import { borderColors } from "utilities/color";
// import { SIDE_NAV_COLLAPSED_WIDTH, SIDE_NAV_WIDTH } from "constants/theme.constant";
// const options = page_options

// const LedgerEntry = () => {
//     const [ledgerEntries, setLedgerEntries] = useState([]);
//     const [payHeads, setPayHeads] = useState([]);
//     const [filter, setFilter] = useState({
//         search_text: "",
//         start_date_range: "",
//         end_date_range: "",
//     })

//     const [newEntry, setNewEntry] = useState({
//         head_id: "",
//         txn_type: "",
//         amount: "",
//         payment_mode: "",
//         txn_date: "",
//         description: "",
//         head_name: "",
//         txn_num: "",
//         deprecation: "",
//     });

//     const [editIndex, setEditIndex] = useState(null);
//     const [editEntry, setEditEntry] = useState({});
//     const [totals, setTotals] = useState({});




//     const paymentModeOptions = [
//         { value: "Cash", label: "Cash" },
//         { value: "Online", label: "Online" },
//         { value: "Bank", label: "Bank" },
//         { value: "Other", label: "Other" }
//     ];

//     const calculateTotals = (entries) => {
//         return entries.reduce((acc, entry) => {
//             const type = entry.head_type?.trim(); // normalize
//             const amount = parseFloat(entry.amount) || 0;

//             if (!acc[type]) acc[type] = 0;
//             acc[type] += amount;

//             return acc;
//         }, {});
//     };

//     const [pageSize, setPageSize] = useState(options[0].value);
//     const [total_count, setcount] = useState(0);
//     const [offset, setoffset] = useState(0);
//     const onPageSelect = ({ value }) => {
//         setpage(1);
//         setoffset(0);
//         setPageSize(value);
//     };
//     const [page, setpage] = useState(1);

//     const onPaginationChange = (page) => {
//         setpage(page);
//         setoffset((page - 1) * pageSize);
//     };
//     const get_data = async (print) => {
//         const param = {
//             limit: print ? total_count : pageSize,
//             offset: print ? 0 : offset,
//             query: filter?.search_text
//         };
//         get_all_ledger_api(param).then((res) => {
//             setLedgerEntries(res?.data?.data?.rows)
//             setcount(res?.data?.data?.count);
//             const sums = calculateTotals(res?.data?.data?.rows);
//             setTotals(sums);

//         }).catch((err) => {
//             console.error(err);
//         })
//     }
//     useEffect(() => {
//         get_all_pay_head_api()
//             .then((res) => {
//                 const heads = res?.data?.data || [];
//                 setPayHeads(heads);
//             })
//             .catch(console.error);
//     }, []);
//     useEffect(() => {
//         // if search_text exists -> debounce
//         if (filter?.search_text !== undefined) {
//             const handler = setTimeout(() => {
//                 get_data();
//             }, 500);

//             return () => clearTimeout(handler); // cleanup
//         } else {
//             // no search_text -> call immediately
//             get_data();
//         }
//     }, [filter, offset,
//         pageSize]);


//     const txn_type_option = payHeads.map((item) => {
//         return { label: item?.head_type, value: item?.head_type }
//     })
//     const handleAddEntry = () => {

//         const { head_id, txn_type, amount, payment_mode, head_name, description, txn_date } = newEntry;

//         if (!head_id || !txn_type || !amount || !payment_mode) return window.alert("Fill all required fields!");
//         // console.log("head_id", head_id);

//         const payHead = payHeads.find(h => h.id == txn_type);


//         const params = {
//             head_id: txn_type,
//             head_name: head_name,
//             head_type: head_id,
//             amount: amount,
//             depreciation: payHead?.deprecation,
//             pay_mode: payment_mode,
//             txn_num: description,
//             txn_date: txn_date,
//             images: base64Images
//         }

//         ledger_create_api(params).then((res) => {
//             if (res) {
//                 setLedgerEntries([
//                     {
//                         ...newEntry,
//                         head_name: payHead?.head_name || "",
//                         head_type: head_id,
//                         pay_mode: payment_mode,
//                         txn_num: description,
//                         id: res?.data?.data?.id
//                     },
//                     ...ledgerEntries
//                 ]);
//                 setNewEntry({
//                     head_id: "",
//                     txn_type: "",
//                     amount: "",
//                     payment_mode: "",
//                     txn_date: "",
//                     description: "",
//                     head_name: "",
//                     txn_num: "",
//                     deprecation: ""
//                 })
//                 setAvatarImg(null)
//                 OpenNotification("success", "Data Created")
//             }
//         }).catch((err) => {
//             console.error(err);

//         })
//     };

//     const handleDeleteEntry = (index) => {
//         const entry = ledgerEntries[index];

//         if (!window.confirm(`Are you sure you want to delete this ledger entry?`)) {
//             return; // Exit if user cancels
//         }

//         const param = {
//             id: entry?.id
//         };

//         delete_ledger_api(param)
//             .then((res) => {
//                 // Remove from local state after successful deletion
//                 const updated = ledgerEntries.filter((_, i) => i !== index);
//                 setLedgerEntries(updated);
//                 console.log("Entry deleted:", res);
//             })
//             .catch((err) => {
//                 console.error("Error deleting entry:", err);
//             });
//     };


//     const handleEditEntry = (index) => {
//         const entry = ledgerEntries[index];
//         setEditEntry({
//             head_id: entry.head_type,
//             head_name: entry.head_name,
//             txn_type: entry.head_id,
//             amount: entry.amount,
//             payment_mode: entry.pay_mode,
//             description: entry.description || "",
//             txn_num: entry.txn_num || "",
//             deprecation: entry.deprecation || ""
//         });
//         setEditIndex(index);
//     };


//     const handleSaveEdit = () => {
//         const updated = [...ledgerEntries];
//         updated[editIndex] = editEntry;
//         setLedgerEntries(updated);
//         setEditIndex(null);
//     };

//     const handleCancelEdit = () => {
//         setEditIndex(null);
//     };

//     const txnTypeOptions = payHeads.filter(item => item.head_type === newEntry.head_id).map((item) => {
//         return { label: item?.head_name, value: item?.id }
//     });
//     const edittxnTypeOptions = payHeads.filter(item => item.head_type === editEntry.head_id).map((item) => {
//         return { label: item?.head_name, value: item?.id }
//     });
//     // const [isOpen, setIsOpen] = useState(false)
//     const [dialogIsOpen, setIsOpen] = useState(false)

//     const openDialog = () => {
//         setIsOpen(true)
//     }

//     const onDialogClose = (e) => {
//         console.log('onDialogClose', e)
//         setIsOpen(false)
//     }


//     const uiMatches = useMediaQuery("(min-width:1152px)");


//     const [isModalOpen, setModalOpen] = useState(false)
//     const matches = useMediaQuery("(min-width:1240px)");

//     const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);

//     const openFilterDialog = () => {

//         if (FilterDialogIsOpen) {
//             setFilterIsOpen(false);
//         } else {
//             setFilterIsOpen(true);
//         }
//     };
//     const handleModalOpen = () => {
//         setModalOpen(true)
//     }

//     const handleModalClose = () => {
//         setModalOpen(false)
//     }
//     const [avatarImg, setAvatarImg] = useState(null)

//     const [base64Images, setBase64Images] = useState([]);

//     const onFileUpload = (files) => {
//         if (files.length > 0) {
//             const file = files[0];

//             // Show preview
//             setAvatarImg(URL.createObjectURL(file));

//             // Convert to base64
//             const reader = new FileReader();
//             reader.onloadend = () => {
//                 const base64String = reader.result;

//                 setBase64Images((prev) => [
//                     ...prev,
//                     {
//                         img_name: file.name,
//                         img_src: base64String,
//                     },
//                 ]);
//             };

//             reader.readAsDataURL(file);
//         }
//     };
//     const { pathname } = useLocation();
//     const permissions = getPermissionsByPath(pathname);
//     const { user } = useSelector((state) => state?.auth);
//     const parsed_user_data = user
//         ? JSON.parse(
//             CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//                 CryptoJS.enc.Utf8
//             )
//         )
//         : {};
//     const db_name = parsed_user_data.db_name;
//     const [uploadDialog, setuploadDialog] = useState(false)
//     const openuploadDialog = () => {
//         setuploadDialog(true)
//     }

//     const onuploadDialogClose = (e) => {
//         setuploadDialog(false)
//     }
//     const [update_id, setupdate_id] = useState()
//     const [img_open, setimg_open] = useState(false)
//     const [doc_img, setdoc_img] = useState('')
//     const openimgDialog = () => {
//         setimg_open(true)
//     }
//     const onimgDialogClose = (e) => {
//         setimg_open(false)
//     }
//     const ref_p = useRef(null);
//     const [print_comp, setprint_comp] = useState(false);
//     const generatepdf = useReactToPrint({
//         documentTitle: "",
//         content: () => ref_p.current,
//     });
//     const create_pdf = () => {
//         setTimeout(() => {
//             generatepdf();
//         }, 200);
//         // setprint_comp(false)

//     };
//     const downloadLedgerXLS = (ledgerEntries) => {
//         // Define column headers (same as your table)
//         const key_array = [
//             "#",
//             "Date",
//             "Particulars",
//             "Type",
//             "Mode",
//             "Narration",
//             "Amount",
//         ];

//         // Map table rows into exportable array
//         const xl_data = ledgerEntries.map((item, index) => {
//             return [
//                 index + 1,
//                 getFormattedDate(new Date(item?.txn_date || new Date())),
//                 item?.head_name || "-",
//                 item?.head_type || "-",
//                 item?.pay_mode || "-",
//                 item?.txn_num || "-",
//                 item?.amount || 0,
//             ];
//         });

//         // Merge headers + data
//         const dataArray = [key_array, ...xl_data];

//         // Convert to CSV
//         const csv = Papa.unparse(dataArray);
//         const blob = new Blob([csv], { type: "text/csv" });
//         const url = URL.createObjectURL(blob);

//         // Trigger download
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = "ledger_entries.csv";
//         document.body.appendChild(a);
//         a.click();
//         document.body.removeChild(a);
//         URL.revokeObjectURL(url);
//     };
//     const renderToggle = (
//         <Tooltip title={"Download"}>
//             <div
//                 className="hover"
//                 style={{
//                     padding: "5px",
//                     borderRadius: "8px",
//                     border: "1px solid " + borderColors.gray,
//                     marginTop: "5px",
//                     cursor: "pointer",
//                 }}
//             >
//                 <HiDownload size={24} />
//             </div>
//         </Tooltip>
//     );

//     const sideNavCollapse = useSelector(
//         (state) => state.theme.layout.sideNavCollapse
//     );
//     const isSmallScreen = useMediaQuery("(max-width:1024px)");

//     const paginationRightOffset = sideNavCollapse
//         ? SIDE_NAV_COLLAPSED_WIDTH
//         : SIDE_NAV_WIDTH;
//     const paginationStyle = isSmallScreen
//         ? {
//             position: "fixed", // Make it stick to bottom
//             bottom: "0px",
//             left: "0px",
//             width: "100%",
//             backgroundColor: "#F9FAFC",
//             borderTop: "1px solid #e5e7eb", // optional border like large screens
//             padding: "12px 16px",
//         }
//         : {
//             position: "fixed",
//             bottom: "0px",
//             right: "0px",
//             width: `calc(100% - ${paginationRightOffset}px)`,
//             transition: "width 0.3s ease",
//             backgroundColor: "#F9FAFC",
//             borderTop: "1px solid #e5e7eb",
//             padding: "12px 16px",
//         };
//     return (
//         <>
//             {print_comp && (
//                 <LedgerEntryPageComp
//                     ref_p={ref_p}
//                     fee_arr={ledgerEntries}
//                 />
//             )}
//             <NavHeading heading="Ledger Entry" />
//             <div className="px-2 flex w-full justify-between items-center  border-b bg-white py-1">
//                 <span style={{ fontSize: "18px" }}>
//                     {`Records (${ledgerEntries?.length || 0})`}
//                     <span className="text-[15px]">{` | Income:`} <span style={{ fontWeight: "bold" }}>{(totals["Income"] || 0).toFixed(0)}</span>
//                         {` | Expense: `}<span style={{ fontWeight: "bold" }}>{(totals["Expense"] || 0).toFixed(0)}</span>
//                         {` | Assets: `}<span style={{ fontWeight: "bold" }}>{(totals["Assets"] || 0).toFixed(0)}</span>
//                         {` | Liability: `}<span style={{ fontWeight: "bold" }}>{(totals["Liability"] || totals["Laibilty"] || 0).toFixed(0)}</span></span>
//                 </span>

//                 <Dialog
//                     isOpen={dialogIsOpen}
//                     onClose={onDialogClose}
//                     onRequestClose={onDialogClose}
//                 >
//                     <h5 className="mb-4">Add Transaction Entry</h5>

//                     <div className="grid grid-cols-2 gap-4">
//                         <div className="flex flex-col">
//                             <label>TXN Type</label>
//                             <Select
//                                 size="sm"
//                                 placeholder="TXN Type"
//                                 options={[...new Map(payHeads.map(h => [h.head_type, { value: h.head_type, label: h.head_type }])).values()]}
//                                 value={payHeads.find(h => h.head_type === newEntry.head_id) ? {
//                                     value: newEntry.head_id,
//                                     label: payHeads.find(h => h.head_type === newEntry.head_id)?.head_type
//                                 } : null}
//                                 onChange={(val) => setNewEntry({ ...newEntry, head_id: val.value })}
//                             />
//                         </div>

//                         <div className="flex flex-col">
//                             <label>TXN Head</label>
//                             <Select
//                                 size="sm"
//                                 placeholder="TXN Head"
//                                 options={txnTypeOptions}
//                                 value={txnTypeOptions.find(t => t.value === newEntry.txn_type)}
//                                 onChange={(val) => setNewEntry({ ...newEntry, txn_type: val.value, head_name: val?.label })}
//                             />
//                         </div>

//                         <div className="flex flex-col">
//                             <label>Txn Date</label>
//                             <Input
//                                 size="sm"
//                                 type="date"
//                                 autoComplete="off"
//                                 placeholder="TXN Date"
//                                 onChange={(e) => {
//                                     const today = new Date().setHours(0, 0, 0, 0);
//                                     const selected_date = new Date(e.target.value);
//                                     console.log("selected_date", selected_date);
//                                     setNewEntry({ ...newEntry, txn_date: selected_date });
//                                 }}
//                             />
//                         </div>

//                         <div className="flex flex-col">
//                             <label>Amount</label>
//                             <input
//                                 type="number"
//                                 placeholder="Amount"
//                                 value={newEntry.amount}
//                                 onChange={(e) => setNewEntry({ ...newEntry, amount: e.target.value })}
//                                 style={styles.input}
//                             />
//                         </div>

//                         <div className="flex flex-col">
//                             <label>Payment Mode</label>
//                             <Select
//                                 size="sm"
//                                 placeholder="Payment Mode"
//                                 options={paymentModeOptions}
//                                 value={paymentModeOptions.find(p => p.value === newEntry.payment_mode)}
//                                 onChange={(val) => setNewEntry({ ...newEntry, payment_mode: val.value })}
//                             />
//                         </div>

//                         <div className="flex flex-col">
//                             <label>TXN Num.</label>
//                             <input
//                                 disabled={newEntry?.payment_mode == "Cash"}
//                                 type="text"
//                                 placeholder="TXN Num."
//                                 value={newEntry.description}
//                                 onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
//                                 style={styles.input}
//                             />
//                         </div>
//                         <Upload
//                             className="cursor-pointer"
//                             showList={false}
//                             uploadLimit={1}
//                             onChange={onFileUpload}
//                         >
//                             <Avatar size={80} src={avatarImg} icon={<HiOutlinePlus />} />
//                         </Upload>
//                     </div>

//                     <div className="text-right mt-6">
//                         <Button
//                             className="ltr:mr-2 rtl:ml-2"
//                             variant="plain"
//                             onClick={onDialogClose}
//                         >
//                             Cancel
//                         </Button>
//                         <Button
//                             variant="solid"
//                             onClick={handleAddEntry}
//                         >
//                             Add Entry
//                         </Button>
//                     </div>
//                 </Dialog>




//                 <Dialog
//                     isOpen={uploadDialog}
//                     onClose={onuploadDialogClose}
//                     onRequestClose={onuploadDialogClose}
//                 >
//                     <h5 className="mb-4">Upload Image</h5>

//                     <div className="grid grid-cols-2 gap-4">

//                         <Upload
//                             className="cursor-pointer"
//                             showList={false}
//                             uploadLimit={1}
//                             onChange={onFileUpload}
//                         >
//                             <Avatar size={80} src={avatarImg} icon={<HiOutlinePlus />} />
//                         </Upload>
//                     </div>

//                     <div className="text-right mt-6">
//                         <Button
//                             className="ltr:mr-2 rtl:ml-2"
//                             variant="plain"
//                             onClick={onuploadDialogClose}
//                         >
//                             Cancel
//                         </Button>
//                         <Button

//                             onClick={() => {
//                                 const params = {
//                                     id: update_id,
//                                     images: base64Images
//                                 }
//                                 ledger_update_image(params).then((res) => {
//                                     if (res) {
//                                         setAvatarImg(null)
//                                         OpenNotification("success", "Image Uploaded")
//                                         onuploadDialogClose()
//                                     }
//                                 }).catch((err) => {
//                                     console.error(err);
//                                 })

//                             }}
//                             variant="solid"
//                         >
//                             Upload Image
//                         </Button>
//                     </div>
//                 </Dialog>

//                 <Dialog
//                     isOpen={img_open}
//                     onClose={onimgDialogClose}
//                     onRequestClose={onimgDialogClose}
//                 >
//                     <h5 className="mb-4">Image</h5>
//                     <div className="grid grid-cols-2 gap-4">
//                         <img src={doc_img} alt="document" className="col-span-2 w-full h-auto rounded-xl" />
//                     </div>

//                 </Dialog>


//                 {/* <span onClick={openDialog} className="cursor-pointer mx-2">
//                     <Tooltip title={"Add"}>
//                         <HiOutlineFilter size={24} />
//                     </Tooltip>
//                 </span> */}
//                 <div className='flex items-center gap-2'>
//                     {matches && FilterDialogIsOpen && (
//                         <motion.div
//                             className="flex"
//                             animate={{
//                                 opacity: FilterDialogIsOpen ? 1 : 0
//                             }} // Animate right to left
//                             transition={{ duration: 0.3, ease: "easeInOut" }} // Smooth transition
//                             style={{
//                                 borderRadius: "8px",
//                                 visibility: FilterDialogIsOpen ? "visible" : "hidden",
//                             }}
//                         >
//                             <div
//                                 style={{
//                                     display: "flex",
//                                     justifyContent: "center",
//                                     alignItems: "center",
//                                     gap: 4,
//                                 }}
//                             >
//                                 {/* <DatePickerRange size="sm" placeholder="Select Date Range" /> */}
//                                 <Input
//                                     onChange={(e) => {
//                                         setFilter({
//                                             search_text: e.target.value
//                                         })
//                                     }}
//                                     size="sm"
//                                     placeholder="Search Here"
//                                     className={"w-[200px]"}
//                                 />

//                             </div>
//                         </motion.div>
//                     )}

//                     <div className="flex items-center gap-2">
//                         <div
//                             style={{
//                                 padding: "5px 5px 0px 5px",
//                                 borderRadius: "8px",
//                                 border: "1px solid #D1D5DB",
//                                 cursor: "pointer",
//                             }}
//                             onClick={matches ? openFilterDialog : handleModalOpen}
//                         >
//                             <Tooltip title={"Add"}>
//                                 <HiOutlineFilter size={24} />
//                             </Tooltip>
//                         </div>

//                         <div
//                             style={{
//                                 padding: "5px 5px 0px 5px",
//                                 borderRadius: "8px",
//                                 border: "1px solid #D1D5DB",
//                                 cursor: "pointer",
//                             }}
//                             onClick={openDialog}


//                         >
//                             <Tooltip title={"Add"}>
//                                 <IoAdd size={24} />
//                             </Tooltip>
//                         </div>
//                         <div>
//                             <Dropdown
//                                 disabled={!ledgerEntries?.length}
//                                 placement="middle-end-top"
//                                 renderTitle={renderToggle}
//                             >
//                                 <Dropdown.Item
//                                     onClick={() => {
//                                         downloadLedgerXLS(ledgerEntries)
//                                     }}
//                                     eventKey="a"
//                                 >
//                                     <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
//                                 </Dropdown.Item>

//                                 <Dropdown.Item eventKey="b">
//                                     <p
//                                         onClick={() => {
//                                             setprint_comp(true)
//                                             create_pdf()
//                                         }}
//                                         style={{ textAlign: "center", width: "100%" }}
//                                     >
//                                         PDF
//                                     </p>
//                                 </Dropdown.Item>
//                             </Dropdown>

//                         </div>

//                     </div>
//                 </div>
//             </div>


//             <table
//                 style={{
//                     width: "100%",
//                     borderCollapse: "collapse",
//                     fontFamily: "sans-serif",
//                 }}
//             >
//                 <colgroup>
//                     <col style={{ width: "5%" }} />
//                     <col style={{ width: "15%" }} />
//                     <col style={{ width: "20%" }} />
//                     <col style={{ width: "15%" }} />
//                     <col style={{ width: "15%" }} />
//                     <col style={{ width: "12%" }} />
//                     <col style={{ width: "12%" }} />
//                     <col style={{ width: "8%" }} />
//                 </colgroup>
//                 <thead
//                     style={{
//                         background: "#f9fafc",
//                         position: "sticky",
//                         top: 0,
//                         zIndex: 10,
//                     }}
//                 >
//                     <tr className={`${uiMatches ? "" : "text-[13px]"}`}>
//                         <th
//                             style={{ ...styles.th, textAlign: "left", paddingLeft: "20px" }}
//                         >
//                             #
//                         </th>
//                         <th style={{ ...styles.th, textAlign: "left" }}>Date</th>
//                         <th style={{ ...styles.th, textAlign: "left" }}>Particulars</th>

//                         <th style={{ ...styles.th, textAlign: "left" }}>Type</th>
//                         <th style={{ ...styles.th, textAlign: "left" }}>Mode</th>
//                         <th style={{ ...styles.th, textAlign: "left" }}>Narration</th>
//                         <th
//                             style={{ ...styles.th, textAlign: "right", paddingRight: "30px" }}
//                         >
//                             Amount
//                         </th>
//                         <th style={{ ...styles.th, textAlign: "center" }}></th>
//                     </tr>
//                 </thead>
//                 <colgroup>
//                     <col style={{ width: "5%" }} />
//                     <col style={{ width: "15%" }} />
//                     <col style={{ width: "20%" }} />
//                     <col style={{ width: "15%" }} />
//                     <col style={{ width: "15%" }} />
//                     <col style={{ width: "12%" }} />
//                     <col style={{ width: "12%" }} />
//                     <col style={{ width: "8%" }} />
//                 </colgroup>
//                 <tbody>
//                     {ledgerEntries?.map((item, index) => (
//                         <tr
//                             key={index}
//                             onClick={() => {
//                                 const img = ledger_file_name(db_name, item?.doc_pic)
//                                 setdoc_img(img)
//                                 openimgDialog()
//                             }}
//                             className={`border-b cursor-pointer duration-300 ease-in-out hover:bg-gray-100 ${uiMatches ? "" : "text-[13px]"
//                                 }`}
//                         >
//                             <td
//                                 style={{ ...styles.td, textAlign: "left", paddingLeft: "20px" }}
//                             >
//                                 {get_table_index(pageSize, page, index)}

//                             </td>

//                             {editIndex === index ? (
//                                 <>
//                                     <td style={styles.td}>
//                                         <input
//                                             type="date"
//                                             value={editEntry.txn_date}
//                                             onChange={(e) =>
//                                                 setEditEntry({ ...editEntry, txn_date: e.target.value })
//                                             }
//                                             style={styles.input}
//                                         />
//                                     </td>

//                                     <td style={styles.td}>
//                                         <Select
//                                             size="sm"
//                                             options={payHeads.map((h) => ({
//                                                 value: h.head_name,
//                                                 label: h.head_name,
//                                             }))}
//                                             value={{
//                                                 value: editEntry.head_name,
//                                                 label: editEntry.head_name,
//                                             }}
//                                             onChange={(val) =>
//                                                 setEditEntry({
//                                                     ...editEntry,
//                                                     head_name: val.label,
//                                                 })
//                                             }
//                                         />
//                                     </td>

//                                     <td
//                                         style={{
//                                             ...styles.td,
//                                             textAlign: "right",
//                                             paddingRight: "10px",
//                                         }}
//                                     >
//                                         <input
//                                             type="number"
//                                             value={editEntry.amount}
//                                             onChange={(e) =>
//                                                 setEditEntry({ ...editEntry, amount: e.target.value })
//                                             }
//                                             style={styles.input}
//                                         />
//                                     </td>

//                                     <td style={styles.td}>
//                                         <Select
//                                             size="sm"
//                                             options={edittxnTypeOptions}
//                                             value={edittxnTypeOptions.find(
//                                                 (t) => t.value === editEntry.txn_type
//                                             )}
//                                             onChange={(val) =>
//                                                 setEditEntry({ ...editEntry, txn_type: val.value })
//                                             }
//                                         />
//                                     </td>

//                                     <td style={styles.td}>
//                                         <Select
//                                             size="sm"
//                                             options={paymentModeOptions}
//                                             value={paymentModeOptions.find(
//                                                 (p) => p.value === editEntry.payment_mode
//                                             )}
//                                             onChange={(val) =>
//                                                 setEditEntry({ ...editEntry, payment_mode: val.value })
//                                             }
//                                         />
//                                     </td>

//                                     <td style={styles.td}>
//                                         <input
//                                             type="text"
//                                             value={editEntry.txn_num}
//                                             onChange={(e) =>
//                                                 setEditEntry({ ...editEntry, txn_num: e.target.value })
//                                             }
//                                             placeholder="Narration"
//                                             style={styles.input}
//                                         />
//                                     </td>

//                                     <td style={styles.td}>
//                                         <button onClick={handleSaveEdit} style={styles.saveBtn}>
//                                             Save
//                                         </button>
//                                         <button onClick={handleCancelEdit} style={styles.cancelBtn}>
//                                             Cancel
//                                         </button>
//                                     </td>
//                                 </>
//                             ) : (
//                                 <>
//                                     <td style={styles.td}>
//                                         {getFormattedDate(new Date(item?.txn_date || new Date()))}
//                                     </td>
//                                     <td style={styles.td}>{item.head_name}</td>

//                                     <td style={styles.td}>{item.head_type}</td>
//                                     <td style={styles.td}>{item.pay_mode}</td>
//                                     <td style={styles.td}>{item.txn_num}</td>
//                                     <td
//                                         style={{
//                                             ...styles.td,
//                                             textAlign: "right",
//                                             paddingRight: "30px",
//                                         }}
//                                     >
//                                         {item.amount}
//                                     </td>
//                                     <td
//                                         style={{
//                                             display: "flex",
//                                             justifyContent: "center",
//                                             padding: "10px",
//                                             verticalAlign: "middle",
//                                         }}
//                                     >

//                                         <MdDelete
//                                             size={20}
//                                             onClick={() => handleDeleteEntry(index)}
//                                             className="cursor-pointer"
//                                         />
//                                         {item?.doc_pic == '' && (
//                                             <td
//                                                 style={{
//                                                     display: "flex",
//                                                     padding: "10px",
//                                                     verticalAlign: "middle",
//                                                 }}
//                                             >
//                                                 <MdDriveFolderUpload
//                                                     size={20}
//                                                     onClick={() => {
//                                                         setupdate_id(item?.id)
//                                                         openuploadDialog()
//                                                     }}
//                                                     className="cursor-pointer"
//                                                 />
//                                             </td>
//                                         )}
//                                     </td>
//                                 </>
//                             )}
//                         </tr>
//                     ))}
//                 </tbody>

//             </table>
//             <div
//                 className="flex items-center justify-between flex-wrap py-2 pr-3 border-t bg-white"
//                 style={paginationStyle}
//             >
//                 <Pagination
//                     pageSize={pageSize}
//                     total={parseInt(total_count)}
//                     onChange={onPaginationChange}
//                 />
//                 <div style={{ minWidth: 120 }}>
//                     <Select
//                         menuPlacement="top"
//                         size="sm"
//                         isSearchable={false}
//                         defaultValue={page_options[0]}
//                         options={page_options}
//                         onChange={(selected) => onPageSelect(selected)}
//                     />
//                 </div>
//             </div>
//             {!matches &&
//                 (isModalOpen && (
//                     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//                         <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
//                             {/* Close Button */}


//                             <div className="flex justify-between items-center pb-2">
//                                 <h4 className="">Filters</h4>
//                                 <button
//                                     className="text-gray-600 hover:text-gray-800  "
//                                     onClick={handleModalClose}
//                                 >
//                                     <svg
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         fill="none"
//                                         viewBox="0 0 24 24"
//                                         strokeWidth={2}
//                                         stroke="currentColor"
//                                         className="w-6 h-6"
//                                     >
//                                         <path
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             d="M6 18L18 6M6 6l12 12"
//                                         />
//                                     </svg>
//                                 </button>
//                             </div>

//                             {/* Modal Content */}
//                             <div className="grid grid-cols-2 gap-4 p-2">

//                             </div>
//                         </div>
//                     </div>
//                 ))
//             }
//         </>
//     );
// };

// export default LedgerEntry;

// const styles = {
//     th: {
//         // padding: "10px",
//         height: "35px",
//         borderBottom: "1px solid #e2e8f0",
//         // backgroundColor: "#f1f5f9"
//     },
//     td: {
//         // padding: "10px",
//         height: "40px",
//         verticalAlign: "middle"
//     },
//     input: {
//         width: "100%",
//         padding: "6px",
//         borderRadius: "6px",
//         border: "1px solid #cbd5e0"
//     },
//     addBtn: {
//         padding: "6px 12px",
//         backgroundColor: "#2563eb",
//         color: "#fff",
//         border: "none",
//         borderRadius: "6px",
//         fontWeight: "bold"
//     },
//     saveBtn: {
//         padding: "6px 10px",
//         backgroundColor: "#10b981",
//         color: "#fff",
//         border: "none",
//         borderRadius: "4px",
//         marginRight: "6px"
//     },
//     cancelBtn: {
//         padding: "6px 10px",
//         backgroundColor: "#f97316",
//         color: "#fff",
//         border: "none",
//         borderRadius: "4px"
//     }
// };


import React, { useEffect, useState } from "react";
import { Button, Dialog, Input, Select, Tooltip } from "components/ui";
import { MdEdit, MdDelete } from "react-icons/md";
import NavHeading from "utilities/NavHeading";
import { delete_ledger_api, get_all_ledger_api, get_all_pay_head_api, ledger_create_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { getFormattedDate } from "constants/app.constant";
import { HiOutlineFilter } from "react-icons/hi";

const LedgerEntry = () => {
    const [ledgerEntries, setLedgerEntries] = useState([]);
    const [payHeads, setPayHeads] = useState([]);

    const [newEntry, setNewEntry] = useState({
        head_id: "",
        txn_type: "",
        amount: "",
        payment_mode: "",
        txn_date: "",
        description: "",
        head_name: "",
        txn_num: "",
        deprecation: ""
    });

    const [editIndex, setEditIndex] = useState(null);
    const [editEntry, setEditEntry] = useState({});



    const paymentModeOptions = [
        { value: "Cash", label: "Cash" },
        { value: "Online", label: "Online" },
        { value: "Bank", label: "Bank" },
        { value: "Other", label: "Other" }
    ];
    // const get_data = async () => {
    //     get_all_ledger_api().then((res) => {
    //         setLedgerEntries(res?.data?.data)
    //     }).catch((err) => {
    //         console.error(err);
    //     })
    // }

const get_data = async () => {
  get_all_ledger_api()
    .then((res) => {
      console.log(" Full ledger response:", res.data);

      const data =
        Array.isArray(res.data?.data?.rows)
          ? res.data.data.rows
          : [];

      setLedgerEntries(data);
    })
    .catch((err) => {
      console.error(" Error loading ledger entries:", err);
    });
};



    useEffect(() => {
        get_all_pay_head_api()
            .then((res) => {
                const heads = res?.data?.data || [];
                setPayHeads(heads);
            })
            .catch(console.error);
        get_data()
    }, []);



    const txn_type_option = payHeads.map((item) => {
        return { label: item?.head_type, value: item?.head_type }
    })
    const handleAddEntry = () => {

        const { head_id, txn_type, amount, payment_mode, head_name, description, txn_date } = newEntry;

        if (!head_id || !txn_type || !amount || !payment_mode) return window.alert("Fill all required fields!");
        // console.log("head_id", head_id);

        const payHead = payHeads.find(h => h.id == txn_type);


        const params = {
            head_id: txn_type,
            head_name: head_name,
            head_type: head_id,
            amount: amount,
            deprecation: payHead?.deprecation,
            pay_mode: payment_mode,
            txn_num: description,
            txn_date: txn_date
        }

        ledger_create_api(params).then((res) => {
            if (res) {
                setLedgerEntries([
                    ...ledgerEntries,
                    {
                        ...newEntry,
                        head_name: payHead?.head_name || "",
                        head_type: head_id,
                        pay_mode: payment_mode,
                        txn_num: description,
                        id: res?.data?.data?.id
                    }
                ]);
            }
        }).catch((err) => {
            console.error(err);

        })
    };

    const handleDeleteEntry = (index) => {
        const entry = ledgerEntries[index];

        if (!window.confirm(`Are you sure you want to delete this ledger entry?`)) {
            return; // Exit if user cancels
        }

        const param = {
            id: entry?.id
        };

        delete_ledger_api(param)
            .then((res) => {
                // Remove from local state after successful deletion
                const updated = ledgerEntries.filter((_, i) => i !== index);
                setLedgerEntries(updated);
                console.log("Entry deleted:", res);
            })
            .catch((err) => {
                console.error("Error deleting entry:", err);
            });
    };


    const handleEditEntry = (index) => {
        const entry = ledgerEntries[index];
        setEditEntry({
            head_id: entry.head_type,
            head_name: entry.head_name,
            txn_type: entry.head_id,
            amount: entry.amount,
            payment_mode: entry.pay_mode,
            description: entry.description || "",
            txn_num: entry.txn_num || "",
            deprecation: entry.deprecation || ""
        });
        setEditIndex(index);
    };


    const handleSaveEdit = () => {
        const updated = [...ledgerEntries];
        updated[editIndex] = editEntry;
        setLedgerEntries(updated);
        setEditIndex(null);
    };

    const handleCancelEdit = () => {
        setEditIndex(null);
    };

    const txnTypeOptions = payHeads.filter(item => item.head_type === newEntry.head_id).map((item) => {
        return { label: item?.head_name, value: item?.id }
    });
    const edittxnTypeOptions = payHeads.filter(item => item.head_type === editEntry.head_id).map((item) => {
        return { label: item?.head_name, value: item?.id }
    });
    // const [isOpen, setIsOpen] = useState(false)
    const [dialogIsOpen, setIsOpen] = useState(false)

    const openDialog = () => {
        setIsOpen(true)
    }

    const onDialogClose = (e) => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = (e) => {
        console.log('onDialogOk', e)
        setIsOpen(false)
    }
    return (
        <>
            <NavHeading heading="Ledger Entry" />
            <div className="pl-2 flex w-full justify-between items-center mb-2 border-b bg-white py-2">
                <span className="text-[20px]">
                    Records {"(" + ledgerEntries?.length + ")"}
                </span>
                {/* <div>
                    <tr style={{ backgroundColor: "#eef2f7" }}>
                        <td style={styles.td}></td>
                        <td style={styles.td}>
                            <Select
                                size="sm"
                                placeholder="Select Header"
                                options={[...new Map(payHeads.map(h => [h.head_type, { value: h.head_type, label: h.head_type }])).values()]}
                                value={payHeads.find(h => h.head_type === newEntry.head_id) ? {
                                    value: newEntry.head_id,
                                    label: payHeads.find(h => h.head_type === newEntry.head_id)?.head_type
                                } : null}
                                onChange={(val) => setNewEntry({ ...newEntry, head_id: val.value })}
                            />

                        </td>
                        <td style={styles.td}>
                            <Select
                                size="sm"
                                placeholder="Txn Type"
                                options={txnTypeOptions}
                                value={txnTypeOptions.find(t => t.value === newEntry.txn_type)}
                                onChange={(val) => setNewEntry({ ...newEntry, txn_type: val.value, head_name: val?.label })}
                            />
                        </td>
                        <td style={styles.td}>
                            <Input
                                size="sm"
                                type="date"
                                autoComplete="off"
                                placeholder={"TXN Date"}
                                // value={field.value}
                                onChange={(e) => {
                                    const today = new Date().setHours(0, 0, 0, 0);
                                    const selected_date = new Date(
                                        e.target.value
                                    )
                                    console.log("selected_date", selected_date);

                                    setNewEntry({ ...newEntry, txn_date: selected_date })
                                }}
                            />
                        </td>
                        <td style={styles.td}>
                            <input
                                type="number"
                                placeholder="Amount"
                                value={newEntry.amount}
                                onChange={(e) => setNewEntry({ ...newEntry, amount: e.target.value })}
                                style={styles.input}
                            />
                        </td>
                        <td style={styles.td}>
                            <Select
                                size="sm"

                                placeholder="Payment Mode"
                                options={paymentModeOptions}
                                value={paymentModeOptions.find(p => p.value === newEntry.payment_mode)}
                                onChange={(val) => setNewEntry({ ...newEntry, payment_mode: val.value })}
                            />
                        </td>
                        <td style={styles.td}>
                            <input
                                disabled={newEntry?.payment_mode == "Cash"}
                                type="text"
                                placeholder="TXN Num."
                                value={newEntry.description}
                                onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                                style={styles.input}
                            />
                        </td>
                        <td style={styles.td}>
                            <button onClick={handleAddEntry} style={styles.addBtn}>Add</button>
                        </td>
                    </tr>
                </div> */}
                <Dialog
                    isOpen={dialogIsOpen}
                    onClose={onDialogClose}
                    onRequestClose={onDialogClose}
                >
                    <h5 className="mb-4">Add Transaction Entry</h5>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col">
                            <label>Select Header</label>
                            <Select
                                size="sm"
                                placeholder="Select Header"
                                options={[...new Map(payHeads.map(h => [h.head_type, { value: h.head_type, label: h.head_type }])).values()]}
                                value={payHeads.find(h => h.head_type === newEntry.head_id) ? {
                                    value: newEntry.head_id,
                                    label: payHeads.find(h => h.head_type === newEntry.head_id)?.head_type
                                } : null}
                                onChange={(val) => setNewEntry({ ...newEntry, head_id: val.value })}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>Txn Type</label>
                            <Select
                                size="sm"
                                placeholder="Txn Type"
                                options={txnTypeOptions}
                                value={txnTypeOptions.find(t => t.value === newEntry.txn_type)}
                                onChange={(val) => setNewEntry({ ...newEntry, txn_type: val.value, head_name: val?.label })}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>Txn Date</label>
                            <Input
                                size="sm"
                                type="date"
                                autoComplete="off"
                                placeholder="TXN Date"
                                onChange={(e) => {
                                    const today = new Date().setHours(0, 0, 0, 0);
                                    const selected_date = new Date(e.target.value);
                                    console.log("selected_date", selected_date);
                                    setNewEntry({ ...newEntry, txn_date: selected_date });
                                }}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>Amount</label>
                            <input
                                type="number"
                                placeholder="Amount"
                                value={newEntry.amount}
                                onChange={(e) => setNewEntry({ ...newEntry, amount: e.target.value })}
                                style={styles.input}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>Payment Mode</label>
                            <Select
                                size="sm"
                                placeholder="Payment Mode"
                                options={paymentModeOptions}
                                value={paymentModeOptions.find(p => p.value === newEntry.payment_mode)}
                                onChange={(val) => setNewEntry({ ...newEntry, payment_mode: val.value })}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>TXN Num.</label>
                            <input
                                disabled={newEntry?.payment_mode == "Cash"}
                                type="text"
                                placeholder="TXN Num."
                                value={newEntry.description}
                                onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                                style={styles.input}
                            />
                        </div>
                    </div>

                    <div className="text-right mt-6">
                        <Button
                            className="ltr:mr-2 rtl:ml-2"
                            variant="plain"
                            onClick={onDialogClose}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="solid"
                            onClick={handleAddEntry}
                        >
                            Add Entry
                        </Button>
                    </div>
                </Dialog>

                <span onClick={openDialog} className="cursor-pointer mx-2">
                    <Tooltip title={"Add"}>
                        <HiOutlineFilter size={24} />
                    </Tooltip>
                </span>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "sans-serif" }}>
                <thead style={{ background: "#f9fafc", position: "sticky", top: 0, zIndex: 10 }}>
                    <tr>
                        <th style={styles.th}>#</th>
                        <th style={styles.th}>Txn Type</th>
                        <th style={styles.th}>Pay Head</th>
                        <th style={styles.th}>TXN Date</th>
                        <th style={styles.th}>Amount</th>
                        <th style={styles.th}>Payment Mode</th>
                        <th style={styles.th}>Narration</th>
                        <th style={styles.th}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {/* New Row Input - moved to top */}


                    {/* List of ledger entries */}
                    {ledgerEntries?.map((item, index) => (
                        <tr key={index} style={{ background: index % 2 === 0 ? "#fff" : "#f1f5f9" }}>
                            <td style={styles.td}>{index + 1}</td>

                            {editIndex === index ? (
                                <>
                                    <td style={styles.td}>
                                        <Select
                                            size="sm"
                                            onChange={(val) =>
                                                setEditEntry({
                                                    ...editEntry,
                                                    head_id: val.value,
                                                    head_name: val.label
                                                })
                                            }
                                            options={[...new Map(payHeads.map(h => [h.head_type, { value: h.head_type, label: h.head_type }])).values()]}
                                            value={[...new Map(payHeads.map(h => [h.head_type, { value: h.head_type, label: h.head_type }])).values()]?.filter((item) => item?.value == editEntry?.head_id)}
                                        />
                                    </td>

                                    <td style={styles.td}>
                                        <Select
                                            size="sm"
                                            options={edittxnTypeOptions}
                                            value={edittxnTypeOptions.find(t => t.value === editEntry.txn_type)}
                                            onChange={(val) =>
                                                setEditEntry({
                                                    ...editEntry,
                                                    txn_type: val.value
                                                })
                                            }
                                        />
                                    </td>

                                    <td style={styles.td}>
                                        <input
                                            type="number"
                                            value={editEntry.amount}
                                            onChange={(e) =>
                                                setEditEntry({ ...editEntry, amount: e.target.value })
                                            }
                                            style={styles.input}
                                        />
                                    </td>

                                    <td style={styles.td}>
                                        <Select
                                            size="sm"
                                            options={paymentModeOptions}
                                            value={paymentModeOptions.find(p => p.value === editEntry.payment_mode)}
                                            onChange={(val) =>
                                                setEditEntry({ ...editEntry, payment_mode: val.value })
                                            }
                                        />
                                    </td>

                                    <td style={styles.td}>
                                        <input
                                            type="text"
                                            value={editEntry.txn_num}
                                            onChange={(e) =>
                                                setEditEntry({ ...editEntry, txn_num: e.target.value })
                                            }
                                            placeholder="Txn Num."
                                            style={styles.input}
                                        />
                                    </td>

                                    {/* Optionally render 'deprecation' if needed */}
                                    {/* <td style={styles.td}>
    <input
      type="text"
      value={editEntry.deprecation}
      onChange={(e) =>
        setEditEntry({ ...editEntry, deprecation: e.target.value })
      }
      placeholder="Depreciation"
      style={styles.input}
    />
  </td> */}

                                    <td style={styles.td}>
                                        <button onClick={handleSaveEdit} style={styles.saveBtn}>Save</button>
                                        <button onClick={handleCancelEdit} style={styles.cancelBtn}>Cancel</button>
                                    </td>
                                </>

                            ) : (
                                <>
                                    <td style={styles.td}>{item.head_type}</td>
                                    <td style={styles.td}>{item.head_name}</td>
                                    {/* <td style={styles.td}>{getFormattedDate(new Date(item.txn_date))}</td> */}
                                    <td style={styles.td}>
                                        {getFormattedDate(new Date(item?.txn_date || new Date()))}
                                    </td>

                                    <td style={styles.td}>{item.amount}</td>
                                    <td style={styles.td}>{item.pay_mode}</td>
                                    <td style={styles.td}>{item.txn_num}</td>
                                    <td style={{ display: "flex", padding: "10px", verticalAlign: "middle" }}>
                                        {/* <MdEdit size={20} onClick={() => handleEditEntry(index)} className="cursor-pointer" /> */}
                                        <MdDelete size={20} onClick={() => handleDeleteEntry(index)} className="cursor-pointer" />
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>

            </table>
        </>
    );
};

export default LedgerEntry;

const styles = {
    th: {
        padding: "10px",
        borderBottom: "1px solid #e2e8f0",
        backgroundColor: "#f1f5f9"
    },
    td: {
        padding: "10px",
        verticalAlign: "middle"
    },
    input: {
        width: "100%",
        padding: "6px",
        borderRadius: "6px",
        border: "1px solid #cbd5e0"
    },
    addBtn: {
        padding: "6px 12px",
        backgroundColor: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        fontWeight: "bold"
    },
    saveBtn: {
        padding: "6px 10px",
        backgroundColor: "#10b981",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        marginRight: "6px"
    },
    cancelBtn: {
        padding: "6px 10px",
        backgroundColor: "#f97316",
        color: "#fff",
        border: "none",
        borderRadius: "4px"
    }
};