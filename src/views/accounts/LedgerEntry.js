//

import React, { useEffect, useRef, useState } from "react";
import { MdOpenInNew } from "react-icons/md";

import imageCompression from "browser-image-compression";
import {
    Avatar,
    Button,
    Dialog,
    Dropdown,
    Input,
    Pagination,
    Select,
    Tooltip,
    Upload,
} from "components/ui";
import { MdEdit, MdDelete } from "react-icons/md";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import NavHeading from "utilities/NavHeading";
import {
    delete_ledger_api,
    get_all_ledger_api,
    get_all_pay_head_api,
    ledger_create_api,
    ledger_update_image,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import {
    check_permission,
    get_table_index,
    getFormattedDate,
    getPermissionsByPath,
    page_options,
} from "constants/app.constant";
import { HiDownload, HiOutlineFilter } from "react-icons/hi";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import { IoAdd } from "react-icons/io5";
import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
import { HiOutlinePlus } from "react-icons/hi";
import { useLocation } from "react-router-dom";
import { ledger_file_name } from "utilities/getst_img_name";
import { useSelector } from "react-redux";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import { MdDriveFolderUpload } from "react-icons/md";
import { useReactToPrint } from "react-to-print";
import LedgerEntryPageComp from "views/PDF/Components/Print_Comps/LedgerEntryPageComp";
import Papa from "papaparse";
import DownloadDDL from "utilities/DownloadDDL";
import { borderColors } from "utilities/color";
import { SIDE_NAV_COLLAPSED_WIDTH, SIDE_NAV_WIDTH } from "constants/theme.constant";
import moment from "moment";
const LedgerEntry = () => {
    const [ledgerEntries, setLedgerEntries] = useState([]);
    const [payHeads, setPayHeads] = useState([]);

    const [filter, setFilter] = useState({
        search_text: "",
        start_date_range: "",
        end_date_range: "",
        txn_type: "",
    });

    console.log("fksdjsdj", ledgerEntries)

    const [newEntry, setNewEntry] = useState({
        head_id: "",
        txn_type: "",
        amount: "",
        payment_mode: "",
        txn_date: "",
        description: "",
        head_name: "",
        txn_num: "",
        deprecation: "",
    });

    const [editIndex, setEditIndex] = useState(null);
    const [editEntry, setEditEntry] = useState({});
    const [totals, setTotals] = useState({});
    const [tableLoading, setTableLoading] = useState(false);

    const paymentModeOptions = [
        { value: "Cash", label: "Cash" },
        { value: "Online", label: "Online" },
        { value: "Bank", label: "Bank" },
        { value: "Other", label: "Other" },
    ];

    const calculateTotals = (entries) => {
        return entries.reduce((acc, entry) => {
            const type = entry.head_type?.trim(); // normalize
            const amount = parseFloat(entry.amount) || 0;
            if (!acc[type]) acc[type] = 0;
            acc[type] += amount;
            return acc;
        }, {});
    };

    // pagination state
    const [page, setpage] = useState(1);
    const [total_count, setcount] = useState(0);
    const [pageSize, setPageSize] = useState(50);
    const [offset, setoffset] = useState(0);
    const prevPageSizeRef = useRef(pageSize);

    useEffect(() => {
        get_data();
    }, [page, offset]);

    useEffect(() => {
        if (prevPageSizeRef.current !== pageSize) {
            setpage(1);
            setoffset(0);
            get_data();
            prevPageSizeRef.current = pageSize;
        }
    }, [pageSize]);
    // Auto call API when date range or txn type changes
    useEffect(() => {
        if (
            (filter.start_date_range && filter.end_date_range) ||
            filter.txn_type
        ) {
            get_data();
        }
    }, [filter.start_date_range, filter.end_date_range, filter.txn_type]);

    const onPageSelect = ({ value }) => {
        if (value !== pageSize) {
            setPageSize(value);
        }
    };

    const onPaginationChange = (pageNum) => {
        setpage(pageNum);
        setoffset((pageNum - 1) * pageSize);
    };


    const get_data = async (print) => {
        // helper to format date to ISO string
        const formatDateToISO = (date, isEnd = false) => {
            if (!date) return null;
            const d = new Date(date);
            if (isEnd) {
                // make end date cover full day
                d.setHours(23, 59, 59, 999);
            } else {
                // start date at midnight
                d.setHours(0, 0, 0, 0);
            }
            return d.toISOString();
        };

        // build date_range array (ISO format)
        const dateRange =
            [
                formatDateToISO(filter.start_date_range),
                formatDateToISO(filter.end_date_range, true),
            ]


        // const txnTypeArray = filter.txn_type ? [filter.txn_type] : [];

        const param = {
            limit: print ? total_count : pageSize,
            offset: print ? 0 : offset,
            query: "", // keep search local only
            filters: {
                date_range: dateRange,
                txn_type: filter.txn_type
            },
            start_date: filter.start_date_range,
            end_date: filter.end_date_range
        };


        try {
            setTableLoading(true);
            const res = await get_all_ledger_api(param);
            const rows = res?.data?.data?.rows || [];
            const count = res?.data?.data?.count || 0;
            setLedgerEntries(rows);
            setcount(count);
            const sums = calculateTotals(rows);
            setTotals(sums);
        } catch (err) {
            console.error("Ledger Fetch Error:", err);
            setLedgerEntries([]);
            setcount(0);
        } finally {
            setTableLoading(false);
        }
    };



    useEffect(() => {
        get_all_pay_head_api()
            .then((res) => {
                const heads = res?.data?.data || [];
                setPayHeads(heads);
            })
            .catch(console.error);
    }, []);


    const txn_type_option = payHeads.map((item) => {
        return { label: item?.head_type, value: item?.head_type };
    });

    const handleAddEntry = () => {
        const { head_id, txn_type, amount, payment_mode, head_name, description, txn_date } = newEntry;
        if (!head_id || !txn_type || !amount || !payment_mode) return window.alert("Fill all required fields!");

        const payHead = payHeads.find((h) => h.id == txn_type);

        const params = {
            head_id: txn_type,
            head_name: head_name,
            head_type: head_id,
            amount: amount,
            depreciation: payHead?.deprecation,
            pay_mode: payment_mode,
            txn_num: description,
            txn_date: txn_date,
            images: base64Images,
        };

        ledger_create_api(params)
            .then((res) => {
                if (res) {
                    setLedgerEntries([
                        {
                            ...newEntry,
                            head_name: payHead?.head_name || "",
                            head_type: head_id,
                            pay_mode: payment_mode,
                            txn_num: description,
                            id: res?.data?.data?.id,
                        },
                        ...ledgerEntries,
                    ]);
                    setNewEntry({
                        head_id: "",
                        txn_type: "",
                        amount: "",
                        payment_mode: "",
                        txn_date: "",
                        description: "",
                        head_name: "",
                        txn_num: "",
                        deprecation: "",
                    });
                    setAvatarImg(null);
                    setBase64Images([]); // reset
                    OpenNotification("success", "Data Created");
                }
            })
            .catch((err) => {
                console.error(err);
            });
    };

    const handleDeleteEntry = (index) => {
        const entry = ledgerEntries[index];
        if (!window.confirm(`Are you sure you want to delete this ledger entry?`)) return;
        const param = { id: entry?.id };
        delete_ledger_api(param)
            .then((res) => {
                const updated = ledgerEntries.filter((_, i) => i !== index);
                setLedgerEntries(updated);
                OpenNotification("success", "Deleted");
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
            deprecation: entry.deprecation || "",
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

    const txnTypeOptions = payHeads
        .filter((item) => item.head_type === newEntry.head_id)
        .map((item) => {
            return { label: item?.head_name, value: item?.id };
        });
    const edittxnTypeOptions = payHeads
        .filter((item) => item.head_type === editEntry.head_id)
        .map((item) => {
            return { label: item?.head_name, value: item?.id };
        });

    const [dialogIsOpen, setIsOpen] = useState(false);
    const openDialog = () => setIsOpen(true);
    const onDialogClose = () => setIsOpen(false);

    const uiMatches = useMediaQuery("(min-width:1152px)");
    const [isModalOpen, setModalOpen] = useState(false);
    const matches = useMediaQuery("(min-width:1240px)");
    const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);

    const handleModalOpen = () => setModalOpen(true);
    const handleModalClose = () => setModalOpen(false);

    // Avatar and base64 state
    const [avatarImg, setAvatarImg] = useState(null);
    const [base64Images, setBase64Images] = useState([]);
    const [dateFilter, setDateFilter] = useState("");



    const onFileUpload = async (files) => {
        if (files.length > 0) {
            const file = files[0];

            try {
                // Compress the file before preview + base64 conversion
                const compressedFile = await imageCompression(file, {
                    maxSizeMB: 0.3,          // compress to ~300KB target
                    maxWidthOrHeight: 1280,  // resize large images
                    useWebWorker: true,      // do it in background
                });

                // Show instant preview
                setAvatarImg(URL.createObjectURL(compressedFile));

                const reader = new FileReader();
                reader.onloadend = () => {
                    const base64String = reader.result;
                    // replace existing images with only the latest compressed one
                    setBase64Images([
                        {
                            img_name: compressedFile.name,
                            img_src: base64String,
                        },
                    ]);
                };
                reader.readAsDataURL(compressedFile);
            } catch (error) {
                console.error("Image compression failed:", error);
            }
        }
    };

    const { pathname } = useLocation();
    const permissions = getPermissionsByPath(pathname);
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user
        ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8))
        : {};
    const db_name = parsed_user_data.db_name;

    // upload dialog states
    const [uploadDialog, setuploadDialog] = useState(false);
    const openuploadDialog = () => setuploadDialog(true);
    const onuploadDialogClose = () => {
        setuploadDialog(false);
        // reset temporary upload preview state on close
        setAvatarImg(null);
        setBase64Images([]);
        setupdate_id(null);
    };

    const [update_id, setupdate_id] = useState(null);
    const [img_open, setimg_open] = useState(false);
    const [doc_img, setdoc_img] = useState("");
    const openimgDialog = () => setimg_open(true);
    const onimgDialogClose = () => setimg_open(false);
    const [txnType, setTxnType] = useState(null);
    const ref_p = useRef(null);
    const [print_comp, setprint_comp] = useState(false);
    const generatepdf = useReactToPrint({
        documentTitle: "",
        content: () => ref_p.current,
    });
    const create_pdf = () => {
        setTimeout(() => {
            generatepdf();
        }, 200);
    };

    const downloadLedgerXLS = (ledgerEntries) => {
        const key_array = ["#", "Date", "Particulars", "Type", "Mode", "Narration", "Amount"];
        const xl_data = ledgerEntries.map((item, index) => {
            return [
                index + 1,
                getFormattedDate(new Date(item?.txn_date || new Date())),
                item?.head_name || "-",
                item?.head_type || "-",
                item?.pay_mode || "-",
                item?.txn_num || "-",
                item?.amount || 0,
            ];
        });
        const dataArray = [key_array, ...xl_data];
        const csv = Papa.unparse(dataArray);
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "ledger_entries.csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const renderToggle = (
        <Tooltip title={"Download"}>
            <div
                className="hover"
                style={{
                    padding: "5px",
                    borderRadius: "8px",
                    border: "1px solid " + borderColors.gray,
                    marginTop: "5px",
                    cursor: "pointer",
                }}
            >
                <HiDownload size={24} />
            </div>
        </Tooltip>
    );

    const sideNavCollapse = useSelector((state) => state.theme.layout.sideNavCollapse);
    const isSmallScreen = useMediaQuery("(max-width:1024px)");

    const paginationRightOffset = sideNavCollapse ? SIDE_NAV_COLLAPSED_WIDTH : SIDE_NAV_WIDTH;
    const paginationStyle = isSmallScreen
        ? {
            position: "fixed",
            bottom: "0px",
            left: "0px",
            width: "100%",
            backgroundColor: "#F9FAFC",
            borderTop: "1px solid #e5e7eb",
            padding: "12px 16px",
        }
        : {
            position: "fixed",
            bottom: "0px",
            right: "0px",
            width: `calc(100% - ${paginationRightOffset}px)`,
            transition: "width 0.3s ease",
            backgroundColor: "#F9FAFC",
            borderTop: "1px solid #e5e7eb",
            padding: "12px 16px",
        };

    // When user clicks upload icon: set update id and show current image (if exists)
    const handleOpenUploadForRow = (e, rowItem) => {
        e.stopPropagation(); // prevent row click (image viewer) from firing
        setupdate_id(rowItem?.id || null);
        // if record has doc_pic, convert to absolute url using ledger_file_name helper
        const currentImg = rowItem?.doc_pic ? ledger_file_name(db_name, rowItem.doc_pic) : null;
        setAvatarImg(currentImg);
        // reset base64Images — user will upload/replace
        setBase64Images([]);
        openuploadDialog();
    };

    // Stop propagation on delete click so row click doesn't open image viewer
    const handleDeleteClick = (e, index) => {
        e.stopPropagation();
        handleDeleteEntry(index);
    };


    // When upload button in dialog is clicked: call API with { id, images: base64Images }
    const handleUploadSubmit = async () => {
        if (!update_id) return OpenNotification("error", "Missing record id");
        if (!base64Images || base64Images.length === 0) {
            return OpenNotification("error", "Please select an image to upload");
        }

        const params = {
            id: update_id,
            images: base64Images,
        };

        try {
            const res = await ledger_update_image(params);
            OpenNotification("success", "Image Uploaded");

            // Re-fetch to get the latest image from backend
            // await get_all_ledger_api();

            // Optional — also update locally for instant visual update
            const newDocName =
                res?.data?.data?.doc_pic ||
                (res?.data?.data?.images && res.data.data.images[0]?.img_name) ||
                null;

            setLedgerEntries((prev) =>
                prev.map((it) => {
                    if (it.id === update_id) {
                        const updatedPic =
                            newDocName || it.doc_pic || base64Images[0]?.img_name || it.doc_pic;

                        return {
                            ...it,
                            doc_pic: updatedPic,
                            cacheKey: Date.now(), // cache-buster
                        };
                    }
                    return it;
                })
            );


            // Reset states
            setAvatarImg(null);
            setBase64Images([]);
            setupdate_id(null);
            onuploadDialogClose();
        } catch (err) {
            console.error("Upload error:", err);
            OpenNotification("error", "Upload failed");
        }
    };

    const filter_data = (ledger_arr, qry) => {
        if (qry) {
            return ledger_arr?.filter((item) => item?.head_name?.toLocaleLowerCase()?.includes(qry?.toLocaleLowerCase()))
        } else {
            return ledger_arr
        }
    }
    const filteredPayHeads = txnType
        ? payHeads.filter((h) => h.head_type === txnType)
        : payHeads;

    // const filteredEntries = txnType
    //     ? ledgerEntries.filter((item) => item.head_type === txnType)
    //     : ledgerEntries;
    const filteredEntries = ledgerEntries.filter((item) => {
        const matchesTxnType = txnType ? item.head_type === txnType : true;
        const matchesDate = dateFilter
            ? moment(item.txn_date).format("YYYY-MM-DD") === dateFilter
            : true;
        return matchesTxnType && matchesDate;
    });


    const openInNewTabDriverDocs = (avatarImg) => {
        if (!avatarImg) {
            alert("No image available to open!");
            return;
        }
        const imageUrl = `${avatarImg}?${new Date().getTime()}`;
        window.open(imageUrl, "_blank", "noopener,noreferrer");
    };

    return (
        <>
            {print_comp && <LedgerEntryPageComp ref_p={ref_p} fee_arr={ledgerEntries} />}
            <NavHeading heading="Ledger Entry" />
            <div className="px-2 flex w-full justify-between items-center  border-b bg-white py-1">
                <span style={{ fontSize: "18px" }}>
                    {`Records (${ledgerEntries?.length || 0})`}
                    <span className="text-[15px]">
                        {` | Income:`} <span style={{ fontWeight: "bold" }}>{Get_rounded_num_inr(totals["Income"] || 0)}</span>
                        {` | Expense: `} <span style={{ fontWeight: "bold" }}>{Get_rounded_num_inr(totals["Expense"] || 0)}</span>
                        {` | Assets: `} <span style={{ fontWeight: "bold" }}>{Get_rounded_num_inr(totals["Assets"] || 0)}</span>
                        {` | Liability: `} <span style={{ fontWeight: "bold" }}>{Get_rounded_num_inr(totals["Liability"] || totals["Laibilty"] || 0)}</span>
                    </span>
                </span>

                {/* -- Add Dialog (unchanged) */}
                <Dialog isOpen={dialogIsOpen} onClose={onDialogClose} onRequestClose={onDialogClose}>
                    <h5 className="mb-4">Add Transaction Entry</h5>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col">
                            <label>TXN Type</label>
                            <Select
                                size="sm"
                                placeholder="TXN Type"
                                options={[
                                    { label: "Income", value: "Income" },
                                    { label: "Expense", value: "Expense" },
                                    { label: "Assets", value: "Assets" },
                                    { label: "Liability", value: "Liability" },
                                ]}
                                value={
                                    payHeads.find((h) => h.head_type === newEntry.head_id)
                                        ? { value: newEntry.head_id, label: payHeads.find((h) => h.head_type === newEntry.head_id)?.head_type }
                                        : null
                                }
                                onChange={(val) => setNewEntry({ ...newEntry, head_id: val.value })}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>TXN Head</label>
                            <Select
                                size="sm"
                                placeholder="TXN Head"
                                options={txnTypeOptions}
                                value={txnTypeOptions.find((t) => t.value === newEntry.txn_type)}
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
                                    const selected_date = new Date(e.target.value);
                                    setNewEntry({ ...newEntry, txn_date: selected_date });
                                }}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>Amount</label>
                            <input type="number" placeholder="Amount" value={newEntry.amount} onChange={(e) => setNewEntry({ ...newEntry, amount: e.target.value })} style={styles.input} />
                        </div>

                        <div className="flex flex-col">
                            <label>Payment Mode</label>
                            <Select
                                size="sm"
                                placeholder="Payment Mode"
                                options={paymentModeOptions}
                                value={paymentModeOptions.find((p) => p.value === newEntry.payment_mode)}
                                onChange={(val) => setNewEntry({ ...newEntry, payment_mode: val.value })}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>TXN Num.</label>
                            <input disabled={newEntry?.payment_mode == "Cash"} type="text" placeholder="TXN Num." value={newEntry.description} onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })} style={styles.input} />
                        </div>

                        <Upload className="cursor-pointer" showList={false} uploadLimit={1} onChange={onFileUpload}>
                            <Avatar size={80} src={avatarImg} icon={<HiOutlinePlus />} />
                        </Upload>
                    </div>

                    <div className="text-right mt-6">
                        <Button className="ltr:mr-2 rtl:ml-2" variant="plain" onClick={onDialogClose}>
                            Cancel
                        </Button>
                        <Button variant="solid" onClick={handleAddEntry}>
                            Add Entry
                        </Button>
                    </div>
                </Dialog>

                {/* -- Upload Dialog (revised) */}
                <Dialog width={720} isOpen={uploadDialog} onClose={onuploadDialogClose} onRequestClose={onuploadDialogClose}>
                    <div className="flex items-center justify-between mb-4">
                        <h5 className="text-lg font-medium">Upload Image</h5>
                        <div className=" text-[18px] cursor-pointer  hover:scale-110 relative right-6" onClick={() => openInNewTabDriverDocs(avatarImg)}><MdOpenInNew />
                        </div>
                        {/* <Button
                            variant="outline"
                            onClick={() => openInNewTabDriverDocs(doc)} // or your existing handler
                            disabled={!avatarImg} // disable if no image yet
                        >
                            here
                        </Button> */}
                    </div>
                    {/* <div className="grid grid-cols-2 gap-4 bg-black"> */}
                    <Upload className="cursor-pointer" showList={false} uploadLimit={1} onChange={onFileUpload}>
                        <Avatar size={120} src={avatarImg} style={{ width: 670, height: 300, }} icon={<HiOutlinePlus />} />
                    </Upload>
                    {/* </div> */}

                    <div className="text-right mt-6">

                        <Upload className="ltr:mr-3 rtl:ml-2" showList={false} uploadLimit={1} onChange={onFileUpload}>
                            ReUpload
                        </Upload>


                        <Button
                            onClick={handleUploadSubmit}
                            variant="solid"
                            disabled={!base64Images || base64Images.length === 0}>
                            Upload Image
                        </Button>
                    </div>
                </Dialog>

                {/* -- Image viewer dialog */}
                <Dialog isOpen={img_open} onClose={onimgDialogClose} onRequestClose={onimgDialogClose}>
                    <h5 className="mb-4">Image</h5>
                    <div className="grid grid-cols-2 gap-4">
                        <img
                            src={`${doc_img}?t=${Date.now()}`}
                            alt="document"
                            className="col-span-2 w-full h-auto rounded-xl"
                        />
                    </div>
                </Dialog>

                <div className="flex items-center gap-2">

                    {/* --- DATE RANGE FILTERS --- */}
                    <div className="flex items-center gap-2">
                        <Input
                            type="date"
                            value={filter.start_date_range}
                            onChange={(e) => setFilter((p) => ({ ...p, start_date_range: e.target.value }))}
                            className="w-[130px]"
                        />
                        {/* <span>to</span> */}
                        <Input
                            type="date"
                            value={filter.end_date_range}
                            onChange={(e) => setFilter((p) => ({ ...p, end_date_range: e.target.value }))}
                            className="w-[130px]"
                        />



                    </div>


                    {/* {matches && FilterDialogIsOpen && ( */}
                    <motion.div
                        className="flex"
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        style={{ borderRadius: "8px", visibility: "visible" }}
                    >
                        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 4 }}>
                            <Input
                                onChange={(e) => {
                                    setFilter({ search_text: e.target.value });
                                }}
                                size="sm"
                                placeholder="Search Here"
                                className={"w-[150px]"}
                            />
                        </div>
                    </motion.div>


                    <div className="flex items-center gap-2">


                        <Dropdown disabled={!ledgerEntries?.length} placement="middle-end-top" renderTitle={renderToggle}>
                            <Dropdown.Item onClick={() => downloadLedgerXLS(ledgerEntries)} eventKey="a">
                                <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
                            </Dropdown.Item>

                            <Dropdown.Item eventKey="b">
                                <p
                                    onClick={() => {
                                        setprint_comp(true);
                                        create_pdf();
                                    }}
                                    style={{ textAlign: "center", width: "100%" }}
                                >
                                    PDF
                                </p>
                            </Dropdown.Item>
                        </Dropdown>
                        <div
                            style={{ padding: "5px 5px 0px 5px", borderRadius: "8px", border: "1px solid #D1D5DB", cursor: "pointer" }}
                            onClick={openDialog}
                        >
                            <Tooltip title={"Add"}>
                                <IoAdd size={24} />
                            </Tooltip>
                        </div>

                        <div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col flex-1 mt-2" style={{ height: "calc(100vh - 220px)" }}>
                {/* Scrollable table area */}
                <div className="relative flex-1 overflow-auto">
                    {tableLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-70 z-10">
                            <div
                                style={{
                                    border: "4px solid #e5e7eb",
                                    borderTop: "4px solid #4F46E5",
                                    borderRadius: "50%",
                                    width: "36px",
                                    height: "36px",
                                    animation: "spin 1s linear infinite",
                                }}
                            ></div>
                        </div>
                    )}
                    <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "sans-serif" }}>
                        <colgroup>
                            <col style={{ width: "5%" }} />
                            <col style={{ width: "15%" }} />
                            <col style={{ width: "20%" }} />
                            <col style={{ width: "15%" }} />
                            <col style={{ width: "15%" }} />
                            <col style={{ width: "12%" }} />
                            <col style={{ width: "12%" }} />
                            <col style={{ width: "8%" }} />
                        </colgroup>

                        <thead style={{ background: "#f9fafc", position: "sticky", top: 0, zIndex: 10 }}>
                            <tr className={`${uiMatches ? "" : "text-[13px]"}`}>
                                <th style={{ ...styles.th, textAlign: "left", paddingLeft: "20px" }}>#</th>
                                <th style={{ ...styles.th, textAlign: "left" }}>Date</th>
                                <th style={{ ...styles.th, textAlign: "left" }}>Particulars</th>
                                <th style={{ ...styles.th, textAlign: "left" }}>Type</th>
                                <th style={{ ...styles.th, textAlign: "left" }}>Mode</th>
                                <th style={{ ...styles.th, textAlign: "left" }}>Narration</th>
                                <th style={{ ...styles.th, textAlign: "right", paddingRight: "30px" }}>Amount</th>
                                <th style={{ ...styles.th, textAlign: "center" }}></th>
                            </tr>
                        </thead>

                        <tbody style={{ fontSize: "15px" }}>
                            {filter_data(filteredEntries, filter?.search_text)?.map((item, index) => (
                                <tr
                                    key={index}
                                    onClick={() => {
                                        const img = item?.doc_pic ? ledger_file_name(db_name, item?.doc_pic) : null;
                                        if (img) {
                                            setdoc_img(img);
                                            openimgDialog();
                                        }
                                    }}
                                    className={`border-b cursor-pointer duration-300 ease-in-out hover:bg-gray-100 ${uiMatches ? "" : "text-[13px]"}`}
                                >
                                    <td style={{ ...styles.td, textAlign: "left", paddingLeft: "20px" }}>
                                        {get_table_index(pageSize, page, index)}

                                    </td>

                                    {editIndex === index ? (
                                        <>
                                            <td style={styles.td}>
                                                <input type="date" value={editEntry.txn_date} onChange={(e) => setEditEntry({ ...editEntry, txn_date: e.target.value })} style={styles.input} />
                                            </td>
                                            <td style={styles.td}>
                                                <Select
                                                    size="sm"
                                                    options={payHeads.map((h) => ({ value: h.head_name, label: h.head_name }))}
                                                    value={{ value: editEntry.head_name, label: editEntry.head_name }}
                                                    onChange={(val) => setEditEntry({ ...editEntry, head_name: val.label })}
                                                />
                                            </td>
                                            <td style={{ ...styles.td, textAlign: "right", paddingRight: "10px" }}>
                                                <input type="number" value={editEntry.amount} onChange={(e) => setEditEntry({ ...editEntry, amount: e.target.value })} style={styles.input} />
                                            </td>
                                            <td style={styles.td}>
                                                <Select size="sm" options={edittxnTypeOptions} value={edittxnTypeOptions.find((t) => t.value === editEntry.txn_type)} onChange={(val) => setEditEntry({ ...editEntry, txn_type: val.value })} />
                                            </td>
                                            <td style={styles.td}>
                                                <Select size="sm" options={paymentModeOptions} value={paymentModeOptions.find((p) => p.value === editEntry.payment_mode)} onChange={(val) => setEditEntry({ ...editEntry, payment_mode: val.value })} />
                                            </td>
                                            <td style={styles.td}>
                                                <input type="text" value={editEntry.txn_num} onChange={(e) => setEditEntry({ ...editEntry, txn_num: e.target.value })} placeholder="Narration" style={styles.input} />
                                            </td>
                                            <td style={styles.td}>
                                                <button onClick={handleSaveEdit} style={styles.saveBtn}>Save</button>
                                                <button onClick={handleCancelEdit} style={styles.cancelBtn}>Cancel</button>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td style={styles.td}>{getFormattedDate(new Date(item?.txn_date || new Date()))}</td>
                                            <td style={styles.td}>{item.head_name}</td>
                                            <td style={styles.td}>{item.head_type}</td>
                                            <td style={styles.td}>{item.pay_mode}</td>
                                            <td style={styles.td}>{item.txn_num}</td>
                                            <td style={{ ...styles.td, textAlign: "right", paddingRight: "30px" }}>{Get_rounded_num_inr(item.amount)}</td>
                                            <td style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", padding: "10px" }}>
                                                <MdDelete size={20} onClick={(e) => handleDeleteClick(e, index)} className="cursor-pointer" title="Delete" />
                                                <MdDriveFolderUpload size={20} onClick={(e) => handleOpenUploadForRow(e, item)} className="cursor-pointer" title={item?.doc_pic ? "Replace uploaded file" : "Upload file"} />
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div
                    className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white gap-3"
                    style={paginationStyle}
                >
                    {/* Pagination (left side) */}
                    <Pagination
                        pageSize={pageSize}
                        total={parseInt(total_count)}
                        onChange={onPaginationChange}
                    />

                    {/* Right side (TXN Type + Page Size) */}
                    <div className="flex items-center gap-3">

                        <div style={{ minWidth: 150 }}>
                            <Select
                                menuPlacement="top"
                                size="sm"
                                isSearchable={false}
                                placeholder="TXN Type"
                                options={[
                                    { label: "Income", value: "Income" },
                                    { label: "Expense", value: "Expense" },
                                    { label: "Assets", value: "Assets" },
                                    { label: "Laibilty", value: "Laibilty" },
                                ]}
                                value={filter.txn_type ? { value: filter.txn_type, label: filter.txn_type } : null}
                                onChange={(val) =>
                                    setFilter((prev) => ({
                                        ...prev,
                                        txn_type: val ? val.value : "",
                                    }))
                                }
                            />
                        </div>

                        {/* Page Size Dropdown */}
                        <div style={{ minWidth: 120 }}>
                            <Select
                                menuPlacement="top"
                                size="sm"
                                isSearchable={false}
                                defaultValue={page_options[0]}
                                options={page_options}
                                onChange={(selected) => onPageSelect(selected)}
                            />
                        </div>
                    </div>
                </div>

            </div>

            {!matches &&
                isModalOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                        <div className="bg-white rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
                            <div className="flex justify-between items-center pb-2">
                                <h4 className="">Filters</h4>
                                <button className="text-gray-600 hover:text-gray-800" onClick={handleModalClose}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            <div className="grid grid-cols-2 gap-4 p-2"></div>
                        </div>
                    </div>
                )}

        </>
    );
};

export default LedgerEntry;

const styles = {
    th: {
        height: "35px",
        borderBottom: "1px solid #e2e8f0",
    },
    td: {
        height: "40px",
        verticalAlign: "middle",
    },
    input: {
        width: "100%",
        padding: "6px",
        borderRadius: "6px",
        border: "1px solid #cbd5e0",
    },
    addBtn: {
        padding: "6px 12px",
        backgroundColor: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        fontWeight: "bold",
    },
    saveBtn: {
        padding: "6px 10px",
        backgroundColor: "#10b981",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        marginRight: "6px",
    },
    cancelBtn: {
        padding: "6px 10px",
        backgroundColor: "#f97316",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
    },


};
