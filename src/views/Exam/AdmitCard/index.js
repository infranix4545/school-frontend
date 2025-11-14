import { useMediaQuery } from "@mui/material";
import { Avatar, Dialog, Input, Select, Spinner, Tooltip } from "components/ui";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { get_exam_api, get_student_table_list } from "services/SchoolService";
import NavHeading from "utilities/NavHeading";
import { motion } from "framer-motion";
import { HiOutlineFilter, HiOutlinePrinter } from "react-icons/hi";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY, getKeyData } from "constants/app.constant";
import { BASE_URL, IMG_PREFIX } from "constants/api.constant";
import { useReactToPrint } from "react-to-print";
import AdmitCardPrint from "./AdmitCardPrint";
import { get_st_img_name } from "utilities/getst_img_name";
import { ImSpinner9 } from "react-icons/im";
export const AdmitCard = ({ item, selectedExam }) => {
    const { user } = useSelector((state) => state?.auth);

    const parsed_user_data = user
        ? JSON.parse(
            CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
                CryptoJS.enc.Utf8
            )
        )
        : {};
    const db_name = parsed_user_data.db_name;
    const school_details = getKeyData("sd");
    const current_session = parsed_user_data.session_year;

    return (
        <div className="w-full">
            <div
                style={{
                    border: "1px solid #000",
                    fontSize: 13,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxSizing: "border-box",
                    fontWeight: "bold",
                }}
            >
                <div
                    className="text-black bg-[#E5E4E2]"
                    style={{ fontSize: 12, textAlign: "left", marginBottom: 2, marginLeft: 1, marginRight: 1, fontWeight: "400", backgroundColor: "#f1f1f1", padding: "2px 4px" }}
                >
                    <span>Affiliation #2130706</span>
                    <span style={{ float: "right" }}>Code: {school_details?.branch_code}</span>
                </div>
                <div className="flex items-center">
                    {/* Logo */}
                    <div className="mt-2 ml-2">
                        <Avatar
                            // src={
                            //     BASE_URL +
                            //     IMG_PREFIX +
                            //     db_name +
                            //     "/" +
                            //     school_details?.logo_name
                            // }
                            src="https://demoapps.in/shafi/Shafi_logo678925.png"
                            size={50}
                            className="bg-white"
                        />
                    </div>

                    {/* School Details (centered) */}
                    <div className="flex flex-col justify-center items-center text-black flex-1">
                        <div
                            style={{
                                fontWeight: "bold",
                                fontSize: 18,
                                lineHeight: "19px",
                                marginTop: "3px",
                            }}
                        >
                            {school_details?.name}{", Bisalpur"}
                        </div>
                        <div
                            style={{
                                fontWeight: "bold",
                                fontSize: 14,
                                textDecoration: "underline",
                                textDecorationThickness: "1px",
                                lineHeight: "20px",
                            }}
                        >
                            Admit Card
                        </div>
                        <div
                            style={{
                                fontSize: 13,
                                textDecoration: "underline",
                                textDecorationThickness: "1px",
                                lineHeight: "18px",
                            }}
                        >
                            {selectedExam} ({current_session})
                        </div>
                    </div>
                </div>

                <hr className="mt-1 mb-1" />

                <div className=" text-[13px] px-1 ml-1 font-normal text-black">
                    <table className="mt-1 w-full text-left border-collapse">
                        <tbody>
                            <tr>
                                <td colSpan={2} className="align-top">
                                    <table className="w-full text-sm">
                                        <tbody>
                                            <tr>
                                                <td className="font-bold w-12">Reg/SR</td>
                                                <td className="w-4">:</td>
                                                <td>{item?.st_id}/{item?.scholar_no}</td>
                                            </tr>

                                            <tr>
                                                <td className="font-bold">Name</td>
                                                <td>:</td>
                                                <td>{item?.name}</td>
                                            </tr>

                                            <tr>
                                                <td className="font-bold">Father</td>
                                                <td>:</td>
                                                <td>{item?.father_name}</td>
                                            </tr>

                                            <tr>
                                                <td className="font-bold">Class</td>
                                                <td>:</td>
                                                <td>
                                                    {item?.promotion_table?.class_name}/{item?.promotion_table?.section_name}
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </td>

                                {/* Right side: image */}
                                <td className="text-right align-top pr-2">
                                    <img
                                        src={get_st_img_name(item?.profile_pic, db_name)}                                        
                                        alt="student"
                                        style={{ width: "50px", height: "50px", borderRadius: "6px" }}
                                        className="bg-white border float-right"

                                    />
                                </td>
                            </tr>
                        </tbody>

                        {/* <div className="flex justify-between items-start  p-1">
                            
                            <div className="space-y-1 text-sm">
                                <div>
                                    <span className="font-bold w-20 inline-block">Reg/SR:</span>
                                    {item?.st_id}/{item?.scholar_no}
                                </div>
                                <div>
                                    <span className="font-bold w-20 inline-block">Name:</span>
                                    {item?.name}
                                </div>
                                <div>
                                    <span className="font-bold w-20 inline-block">Father:</span>
                                    {item?.father_name}
                                </div>
                                <div>
                                    <span className="font-bold w-20 inline-block">Class:</span>
                                    {item?.promotion_table?.class_name}/{item?.promotion_table?.section_name}
                                </div>
                            </div>

                            
                            <div className="ml-4">
                                <Avatar
                                    src={get_st_img_name(item?.profile_pic, db_name)}
                                    size={60}
                                    className="bg-white border rounded-full"
                                />
                            </div>
                        </div> */}

                    </table>
                </div>

                <div
                    className="text-black px-1 ml-1"
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontWeight: "bold",
                        fontSize: 12,
                        marginTop: 10,
                        marginBottom: 2
                    }}
                >
                    <span>Class Teacher</span>
                    <span>
                        <span style={{ fontSize: 12, marginRight: "20px" }}>Principal</span>
                    </span>
                </div>
            </div>
        </div>
    );
}

const AdmitCardSheet = () => {

    const [class_id, setclass_id] = useState("");

    const class_data = useSelector((state) => state.base.class_data.classes);
    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id,
        };
    });

    const [classes, setclasses] = useState(
        class_options?.map((item) => item?.value)
    );
    const [exam_options, setexam_options] = useState([])
    const get_exam_list = async () => {
        const res = await get_exam_api({ weightage_flag: false })
        const data = res.data.map((li) => {
            return {
                label: li.exam_name,
                value: li.id,
            };
        })?.sort((a, b) => a.label.localeCompare(b.label))
        setselectedExam(data[0])
        setexam_options(data)
    }
    const [student_list, setstudent_list] = useState([])
    const get_student_list = async (class_id) => {
        const result = await get_student_table_list({ "query": "", "class_text": class_id, "section_text": "" })
        setstudent_list(result?.data?.rows)
    }
    useEffect(() => {
        if (classes.length > 0) {
            setclass_id((prevClassId) =>
                prevClassId === classes[0] ? prevClassId : classes[0]
            );
        }
        get_exam_list()
        get_student_list(classes[0])
    }, [classes]);

    const paging_classes = class_options.filter((el) => {
        return classes?.includes(el.value);
    });
    const uiMatches = useMediaQuery("(min-width:1152px)");

    const [FilterDialogIsOpen, setFilterIsOpen] = useState(true);


    const [selectedExam, setselectedExam] = useState({})
    const ref_print = useRef(null);
    const [print_comp, setprint_comp] = useState(false);
    const generatepdf = useReactToPrint({
        documentTitle: "",
        content: () => ref_print.current,
    });
    const [loader, setloader] = useState(false)
    const create_pdf = () => {
        setloader(true)
        setTimeout(() => {
            setloader(false)
            generatepdf();
        }, 200);

    };
    const [search_text, setsearch_text] = useState('')
    const filter_data = (arr, text) => {
        if (text) {
            return arr.filter((item) =>
                item?.name?.toLowerCase()?.includes(text?.toLowerCase())
            );
        } else {
            return arr;
        }
    };

    return (
        <div>
            <Dialog
                // contentClassName="p-0 overflow-hidden  bg-transparent shadow-none"
                closable={false}
                isOpen={loader}
                style={{
                    content: {
                        marginTop: 250,
                        marginLeft: "50%"
                    },
                }}
                contentClassName="pb-0 px-0 bg-transparent shadow-none"
                onClose={() => { }}
                onRequestClose={() => { }}
            >
                {/* <div className="items-center justify-center mt-[20%]"> */}
                <Spinner size={"3.2rem"} indicator={ImSpinner9} />
                {/* </div> */}
            </Dialog>
            {print_comp &&
                <AdmitCardPrint ref_p={ref_print} selectedExam={selectedExam} student_list={filter_data(student_list, search_text)} />
            }
            <NavHeading heading={"Admit Card"} />
            <div className="px-2 flex w-full  justify-between border-b bg-white py-1">

                <span className="flex items-center" style={{ fontSize: "18px" }}>
                    Records ({student_list?.length || 0})
                </span>

                <div className='flex items-center gap-2 '>
                    <motion.div
                        className="flex flex-wrap items-center gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: FilterDialogIsOpen ? 1 : 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        style={{
                            borderRadius: "8px",
                            visibility: FilterDialogIsOpen ? "visible" : "hidden",
                        }}
                    >

                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                gap: 4,
                            }}
                        >
                            <Select
                                size="sm"
                                placeholder="Please Select"
                                className="w-[55%]"
                                value={
                                    selectedExam?.value
                                        ? exam_options.find(opt => opt.value == selectedExam?.value)
                                        : null
                                }
                                options={exam_options?.sort((a, b) => a.label.localeCompare(b.label))}

                                onChange={(selectedOption) => {
                                    setselectedExam(selectedOption)
                                    // setNewRow({ ...newRow, head_type: selectedOption?.value || "" });
                                }}
                            />



                            <Input
                                type="text"
                                placeholder="Search Here"
                                style={{
                                    width: "40%",
                                }}
                                size="sm"
                                onChange={(e) => setsearch_text(e.target.value)
                                }
                            />

                        </div>
                    </motion.div>


                    <div
                        style={{
                            padding: "5px 5px 0px 5px",
                            borderRadius: "8px",
                            border: "1px solid #D1D5DB",
                            cursor: "pointer",
                        }}
                        onClick={() => {
                            setprint_comp(true)
                            create_pdf()
                        }}

                    >
                        <Tooltip title={"Print"}>
                            <HiOutlinePrinter size={24} />
                        </Tooltip>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-3 gap-4 p-4 print:p-0 overflow-y-auto" style={{ height: "calc(100dvh - 166px)" }}>
                {filter_data(student_list, search_text)?.map((item, index) => (
                    <AdmitCard selectedExam={selectedExam?.label} item={item} key={index} />
                ))}

            </div>
            <div
                style={{ position: "fixed", bottom: "0px" }}
                className="w-full flex items-center bg-gray-100 gap-2  border-t p-2 overflow-x-auto"
            >
                {paging_classes.length > 0 &&
                    paging_classes.map((li) => {
                        const isSelected = li.value === class_id;

                        const baseStyle = {
                            padding: "8px",
                            cursor: "pointer",
                            whiteSpace: "nowrap",
                            borderRadius: "6px",
                            transition: "all 0.15s ease-in-out",
                            fontSize: uiMatches ? "14px" : "12px",
                            ...(isSelected
                                ? {
                                    backgroundColor: "#F3F5FF",
                                    color: "#5046E3",
                                    fontWeight: "600",
                                    border: "1px splid black",

                                }
                                : {
                                    color: "#000000",
                                }),
                        };

                        return (
                            <div
                                key={li.value}
                                style={baseStyle}
                                onClick={() => {
                                    setclass_id(li.value)
                                    const section_data = class_data
                                        .filter((item) => item?.id == li.value) // Check if item.id is in the classes array
                                        .flatMap((item) => {
                                            return item.class_sections_tables.map((section) => {
                                                return {
                                                    label: section.section,
                                                    value: section.id,
                                                };
                                            });
                                        }).sort((a, b) => a.label.localeCompare(b.label))
                                    // get_data('', section_data[0]?.value, li.value)
                                    get_student_list(li?.value)
                                }}
                            >
                                {li.label}
                            </div>
                        );
                    })}
            </div>
        </div>

    );
};
export default AdmitCardSheet;
