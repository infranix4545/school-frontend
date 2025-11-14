// import React, { useEffect, useRef, useState } from 'react'
// import { Input, Button, Checkbox, FormItem, FormContainer, Select, Avatar, Upload, Radio, Table, Dialog } from 'components/ui'
// import { HiOutlinePlus, HiMinus, HiCheckCircle, HiOutlineUser, HiOutlinePlusCircle, HiOutlineUserCircle, HiPencil, HiOutlinePencil, HiOutlinePhone, HiOutlineMail, HiOutlineMap, HiOutlineUserGroup, HiOutlineDocumentText, HiPhone, HiEye } from 'react-icons/hi'
// import { Field, Form, Formik } from 'formik'
// import { AdaptableCard } from "components/shared";
// import RLBLogo from "assets/images/rlblogo.png";
// import useMediaQuery from '@mui/material/useMediaQuery';
// import { BiMap } from "react-icons/bi"

// import PhoneIcon from "assets/images/phoen_icon.png"
// import doodle from "assets/ui/doodle.png"

// import { RiGroup2Fill } from "react-icons/ri"
// import { FaPhoneSquareAlt } from "react-icons/fa"
// import { useReactToPrint } from 'react-to-print';
// import { AiFillEdit, AiFillPrinter, AiOutlinePrinter } from 'react-icons/ai';
// import { BASE_URL, IMG_PREFIX, STU_IMG_PREFIX } from 'constants/api.constant';
// import { useNavigate } from 'react-router-dom';
// import { get_m_boards_api, get_school_db_api, get_school_json_api } from 'services/SchoolService';
// import { useSelector } from 'react-redux';
// import CryptoJS from 'crypto-js';
// import { getFormattedDate, getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';
// import { IoMdArrowRoundBack } from 'react-icons/io';
// import { get_gender } from 'utilities/Get_gender';
// import { get_st_img_name } from 'utilities/getst_img_name';
// import Content from 'views/PDF/Content';
// import { MdOpenInNew } from "react-icons/md";
// const S_Profile = (props) => {

//     const { user } = useSelector((state) => state?.auth);
//     const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
//     const db_name = parsed_user_data.db_name;
//     const ref_p = useRef(null);
//     const navigate = useNavigate();
//     const { values, state } = props;
//     const matches = useMediaQuery('(min-width:1220px)');
//     const { Tr, Th, Td, THead, TBody } = Table;
//     const [selectedImg, setSelectedImg] = useState('')
//     const [viewOpen, setViewOpen] = useState(false);
//     // console.log(values);

//     const onViewOpen = (item) => {
//         setSelectedImg(item);
//         setViewOpen(true);
//     }

//     const onDialogClose = () => {
//         setViewOpen(false)
//         setSelectedImg({})
//     }

//     const [edit_flag, setedit_flag] = useState(false);

//     const generatepdf = useReactToPrint({
//         content: () => ref_p.current,
//         documentTitle: "",
//         onAfterPrint: () => {
//             setedit_flag(false)
//         }
//     });

//     const create_pdf = () => {
//         generatepdf()
//     }
//     const data = getKeyData("sd");
//     const parseData = data
//     const [school_json, setschool_json] = useState(parseData?.id ? parseData : '')

//     const get_school_json = () => {
//         get_school_json_api(db_name).then((res) => {
//             setschool_json(res.data);
//         }).catch((err) => {
//             console.log(err);
//         })
//     };
//     const get_school_db = () => {
//         if (!parseData?.id)
//             get_school_db_api()
//                 .then((res) => {
//                     setschool_json(res?.data?.result[0])
//                 })
//                 .catch((err) => {
//                     console.log(err);
//                 });
//     };
//     const board_data = localStorage.getItem("m_boards");
//     const parse_board_data = JSON.parse(board_data)
//     const [board_options, setboard_options] = useState(parse_board_data?.length > 0 ? parse_board_data : []);

//     const get_boards = () => {
//         if (parse_board_data?.length == 0)
//             get_m_boards_api().then((res) => {
//                 setboard_options(
//                     res.data.map((el) => {
//                         return {
//                             label: el.board_name,
//                             value: el.id
//                         }
//                     })
//                 )
//                 const m_board = res.data.map((el) => {
//                     return {
//                         label: el.board_name,
//                         value: el.id
//                     }
//                 }
//                 )
//                 localStorage.setItem("m_boards", JSON.stringify(m_board));
//             }).catch((err) => {
//                 console.log(err);
//             })
//     };

//     useEffect(() => {
//         // get_school_json();
//         get_boards();
//         get_school_db()
//     }, []);


//     return (
//         <>
//             <div style={{
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//                 // marginTop: "-20px",
//                 padding: "4px 8px",
//                 fontWeight: "600"
//             }}>
//                 <div className='ml-1'>
//                     <IoMdArrowRoundBack style={{ cursor: "pointer" }} size={24}
//                         onClick={() => {
//                             navigate('/student-list')
//                         }}
//                     />
//                 </div>
//                 <div className='flex items-center'>
//                     <p
//                         style={{
//                             display: "flex",
//                             alignItems: "center",
//                             fontWeight: "600",
//                             width: "60px"
//                         }}
//                         className='cursor-pointer hover:underline'
//                         onClick={() => {
//                             navigate("/student-registration", {
//                                 state: {
//                                     ...values,
//                                     ...state,
//                                     reg_no: state.id
//                                 }
//                             })
//                         }
//                         }
//                     >
//                         Edit
//                         &nbsp;
//                         <AiFillEdit />
//                     </p>

//                     <p
//                         style={{
//                             display: "flex",
//                             alignItems: "center",
//                             fontWeight: "600",
//                             width: "60px"
//                         }}
//                         className='cursor-pointer hover:underline'
//                         onClick={() => {
//                             setedit_flag(true)
//                             setTimeout(() => {
//                                 create_pdf();
//                             }, 200);
//                         }
//                         }
//                     >
//                         Print
//                         &nbsp;
//                         <AiFillPrinter />
//                     </p>
//                 </div>
//             </div>
//             <div style={{ padding: "0px 15px" }} ref={ref_p}>
//                 <Content>
//                     <AdaptableCard id="preview" align="center" >
//                         <div style={{
//                             backgroundImage: `url(${doodle})`,
//                             backgroundRepeat: "repeat",
//                             backgroundSize: "670px 100px",
//                             // backgroundColor:"#f5f5f5"
//                         }}>
//                             <div className="grid grid-flow-row-dense grid-cols-4 gap-4 mb-2" style={{ width: "100%", paddingTop: "10px" }}>
//                                 <div className={'col-span-3'}>
//                                     <div className="grid grid-flow-row-dense grid-cols-6" style={{ paddingTop: matches ? "10px" : "" }}>
//                                         <div style={{ paddingLeft: "15px" }}>
//                                             <Avatar src={BASE_URL + IMG_PREFIX + db_name + "/" + school_json?.logo_name} size={100} className="bg-white" />
//                                         </div>
//                                         <div className={"col-span-5"} style={{
//                                             // backgroundColor:"red",
//                                             textAlign: matches ? "left" : "center",
//                                             paddingLeft: matches ? "40px" : "",
//                                             paddingTop: "12px"
//                                         }}>
//                                             <h2>{school_json?.name}</h2>
//                                             <p>
//                                                 {school_json?.address}<br />
//                                                 Affiliated to {school_json?.boardname}
//                                             </p>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <div className={'col-span-1'}>
//                                     <div style={{ width: "100%", display: "flex", justifyContent: "end", paddingRight: "30px" }} >
//                                         <div style={{ textAlign: "left" }}>
//                                             <div><Avatar size={110} className="bg-red"
//                                                 src={get_st_img_name(values?.profile_pic, db_name)}
//                                                 icon={<HiOutlineUser />} /></div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                             <div style={{
//                                 display: "flex",
//                                 justifyContent: "space-between",
//                                 width: "100%",
//                                 fontWeight: "700",
//                                 padding: "0px 30px"
//                             }}>
//                                 <span style={{ fontWeight: "400" }}>
//                                     <b>Reg #:&nbsp;</b> {values.st_id + (values.scholar_no && values.scholar_no > 0 ? "(" + values.scholar_no + ")" : values.form_no && values.form_no > 0 ? "(" + values.form_no + ")" : '')}
//                                 </span>
//                                 <span>{'CLASS - ' + values?.class_name + "(" + values?.section_name + ")"}</span>
//                                 <span className="flex items-center">
//                                     DOA: &nbsp;<span className="mr-1" style={{ fontWeight: "400" }}>
//                                         {getFormattedDate(new Date(values.doa))}
//                                     </span>
//                                 </span>
//                             </div>
//                             <hr className="mt-2" style={{ border: "1px solid grey", borderStyle: "dashed" }} />
//                         </div>
//                         <div className="mt-3" style={{ padding: matches ? "0px 15px" : "" }}>
//                             <fieldset className='mb-4' style={{ border: "1px solid #D8D8D8", position: "relative" }}>
//                                 <legend>
//                                     <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", boxSizing: "border-box" }}>
//                                         <div style={{ display: "flex", alignItems: "center" }}>
//                                             <HiOutlineUserCircle size={40} /><hr style={{ color: "#D8D8D8", width: "10px" }} /><span style={{ fontSize: "20px", color: "black", fontWeight: "500" }}>Candidate Personal Details</span>
//                                         </div>
//                                     </div>
//                                 </legend>
//                                 <div className='grid grid-flow-row-dense grid-cols-6 mb-2 ml-4 mr-4 mt-2'>
//                                     <div className={'mb-2 ' + (matches ? 'col-span-2 mb-2' : 'col-span-6')} style={{ display: "flex" }}>
//                                         <div style={{ paddingRight: "10px", width: "100%" }}>
//                                             <div className='flex gap-4'>
//                                                 <div style={{ display: "flex", minWidth: "115px", justifyContent: "space-between" }}>
//                                                     <b>Student Name</b>&nbsp;<b>:</b>
//                                                 </div>
//                                                 <div style={{ display: "flex", justifyContent: "start" }}>
//                                                     {values.name}
//                                                 </div>
//                                             </div>
//                                             <div className='flex gap-4'>
//                                                 <div style={{ display: "flex", minWidth: "115px", justifyContent: "space-between" }}>
//                                                     <b>DOB</b>&nbsp;<b>:</b>
//                                                 </div>
//                                                 <div style={{ display: "flex", justifyContent: "start" }}>
//                                                     {getFormattedDate(new Date(values.dob))}
//                                                 </div>
//                                             </div>
//                                             <div className='flex gap-4'>
//                                                 <div style={{ display: "flex", minWidth: "115px", justifyContent: "space-between" }}>
//                                                     <b>Gender</b>&nbsp;<b>:</b>
//                                                 </div>
//                                                 <div style={{ display: "flex", justifyContent: "start" }}>
//                                                     {get_gender(values.gender)}
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                     <div className={'mb-2 ' + (matches ? 'col-span-2' : 'col-span-6')} style={{ display: "flex" }}>

//                                         <div style={{ paddingRight: "10px" }}>
//                                             <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                 <b>Blood Group</b>&nbsp;<b>:</b>
//                                             </div>
//                                             <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                 <b>Religion</b>&nbsp;<b>:</b>
//                                             </div>
//                                             <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                 <b>Nationality</b>&nbsp;<b>:</b>
//                                             </div>
//                                         </div>
//                                         <div >
//                                             <div style={{ display: "flex", justifyContent: "start" }}>
//                                                 {values.blood_group ? values.blood_group : '-'}
//                                             </div>
//                                             <div style={{ display: "flex", justifyContent: "start" }}>
//                                                 {values.religion + (values.category ? "(" + values.category + ")" : '')}
//                                             </div>
//                                             <div style={{ display: "flex", justifyContent: "start" }}>
//                                                 {values.nationality ? values.nationality : "-"}
//                                             </div>
//                                         </div>
//                                     </div>
//                                     <div className={'mb-2 ' + (matches ? 'col-span-2' : 'col-span-6')} style={{ display: "flex" }}>

//                                         <div style={{ paddingRight: "10px" }}>
//                                             <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                 <b>Aadhaar No.</b>&nbsp;<b>:</b>
//                                             </div>
//                                             <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                 <b>Prev. School</b>&nbsp;<b>:</b>
//                                             </div>
//                                         </div>
//                                         <div >
//                                             <div style={{ display: "flex", justifyContent: "start" }}>
//                                                 {values.adhaar}
//                                             </div>
//                                             <div style={{ display: "flex", justifyContent: "start" }}>
//                                                 {values.prev_school ? values.prev_school + "(" + values.prev_class + ")" : "-"}
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </fieldset>
//                             <fieldset className="mb-4" style={{ border: "1px solid #D8D8D8", position: "relative" }}>
//                                 <legend>
//                                     <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: "3px", width: "100%", boxSizing: "border-box" }}>
//                                         <div style={{ display: "flex", alignItems: "center" }}>
//                                             <RiGroup2Fill size={40} /><hr style={{ color: "#D8D8D8", width: "10px" }} /><span style={{ fontSize: "20px", color: "black", fontWeight: "500" }}>Parent Information</span>
//                                         </div>
//                                     </div>
//                                 </legend>
//                                 <div className='grid grid-flow-row-dense grid-cols-2 ml-4 mr-4 mt-2 mb-4'>
//                                     <div className={matches ? "col-span-1" : 'col-span-2 mb-2'} style={{ display: "flex" }}>
//                                         <div style={{ paddingRight: "10px" }}>
//                                             <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                 <b>Father Name</b>&nbsp;<b>:</b>
//                                             </div>
//                                             <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                 <b>Prof./Qual</b>&nbsp;<b>:</b>
//                                             </div>
//                                             <div style={{ justifyContent: "space-between" }}>
//                                             </div>
//                                         </div>
//                                         <div >
//                                             <div style={{ display: "flex", justifyContent: "start" }}>
//                                                 {values.father_name}
//                                             </div>
//                                             <div style={{ display: "flex", justifyContent: "start" }}>
//                                                 {(values.father_proff ? values.father_proff : '-') + ((values.father_qual && values.father_qual != "-") ? "/" + values.father_qual : "")}
//                                             </div>
//                                             <div style={{ display: "flex", justifyContent: "start", alignItems: "center", flexWrap: "wrap" }}>
//                                                 {values.father_phone > 0 ? <div style={{ display: "flex", justifyContent: "start", alignItems: "center" }}>
//                                                     <HiOutlinePhone color="black" />&nbsp;{values.father_phone} &nbsp;</div> : ""}
//                                                 {values.father_email ? <div style={{ display: "flex", justifyContent: "start", alignItems: "center" }}>
//                                                     <HiOutlineMail color="black" />&nbsp;{values.father_email}</div> : ""
//                                                 }
//                                             </div>
//                                         </div>
//                                     </div>
//                                     <div className={matches ? "col-span-1 mb-4" : 'col-span-2 mb-2'} style={{ display: "flex" }}>
//                                         <div style={{ paddingRight: "10px" }}>
//                                             <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                 <b>Mother Name</b>&nbsp;<b>:</b>
//                                             </div>
//                                             <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                 <b>Prof./Qual</b>&nbsp;<b>:</b>
//                                             </div>
//                                             <div style={{ display: "flex", justifyContent: "space-between" }}>

//                                             </div>
//                                         </div>
//                                         <div >
//                                             <div style={{ display: "flex", justifyContent: "start" }}>
//                                                 {values.mother_name}
//                                             </div>
//                                             <div style={{ display: "flex", justifyContent: "start" }}>
//                                                 {(values.mother_proff ? values.mother_proff : "-") +
//                                                     ((values.mother_qual && values.mother_qual != "-") ? "/" + values.mother_qual : '')}
//                                             </div>
//                                             <div style={{ display: "flex", justifyContent: "start", alignItems: "center", flexWrap: "wrap" }}>
//                                                 {values.mother_phone > 0 &&
//                                                     <div style={{ display: "flex", justifyContent: "start", alignItems: "center" }}><HiOutlinePhone color="black" />&nbsp;{values.mother_phone} &nbsp;</div>}
//                                                 {values.mother_email && <div style={{ display: "flex", justifyContent: "start", alignItems: "center" }}>
//                                                     <HiOutlineMail color="black" />&nbsp;{values.mother_email}</div>
//                                                 }
//                                             </div>
//                                         </div>
//                                     </div>
//                                     {/* <div className={matches ? "col-span-2 mb-2" : 'col-span-2 mb-2'} style={{ display: "flex" }}>
//                                         <div style={{ paddingRight: "10px" }}>
//                                             <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                 <b>Guardian</b>&nbsp;<b>:</b>
//                                             </div>
//                                             <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                 <b>Relation with</b>&nbsp;<b>:</b>
//                                             </div>
//                                             <div style={{ display: "flex", justifyContent: "space-between" }}>
//                                             </div>
//                                         </div>
//                                         <div >
//                                             <div style={{ display: "flex", justifyContent: "start" }}>
//                                                 {values.guardian_name ? values.guardian_name : '-'}
//                                             </div>
//                                             <div style={{ display: "flex", justifyContent: "start" }}>
//                                                 {values.guardian_relation ? values.guardian_relation : "-"}
//                                             </div>
//                                             <div style={{ display: "flex", justifyContent: "start", alignItems: "center", flexWrap: "wrap" }}>
//                                                 {values.guardian_phone > 0 &&
//                                                     <div style={{ display: "flex", justifyContent: "start", alignItems: "center" }}><HiOutlinePhone color="black" />&nbsp;
//                                                         {values.guardian_phone} &nbsp;</div>}
//                                                 {values.guardian_email &&
//                                                     <div style={{ display: "flex", justifyContent: "start", alignItems: "center" }}><HiOutlineMail color="black" />
//                                                         &nbsp;{values.guardian_email}</div>
//                                                 }
//                                             </div>
//                                         </div>
//                                     </div> */}
//                                     {(values.guardian_name || values.guardian_email) && (
//                                         <div className={matches ? "col-span-2 mb-2" : 'col-span-2 mb-2'} style={{ display: "flex" }}>
//                                             <div style={{ paddingRight: "10px" }}>
//                                                 <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                     <b>Guardian</b>&nbsp;<b>:</b>
//                                                 </div>
//                                                 <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
//                                                     <b>Relation with</b>&nbsp;<b>:</b>
//                                                 </div>
//                                                 <div style={{ display: "flex", justifyContent: "space-between" }}></div>
//                                             </div>
//                                             <div>
//                                                 <div style={{ display: "flex", justifyContent: "start" }}>
//                                                     {values.guardian_name || '-'}
//                                                 </div>
//                                                 <div style={{ display: "flex", justifyContent: "start" }}>
//                                                     {values.guardian_relation || "-"}
//                                                 </div>
//                                                 <div style={{ display: "flex", justifyContent: "start", alignItems: "center", flexWrap: "wrap" }}>
//                                                     {values.guardian_phone > 0 &&
//                                                         <div style={{ display: "flex", justifyContent: "start", alignItems: "center" }}>
//                                                             <HiOutlinePhone color="black" />&nbsp;
//                                                             {values.guardian_phone}&nbsp;
//                                                         </div>
//                                                     }
//                                                     {values.guardian_email &&
//                                                         <div style={{ display: "flex", justifyContent: "start", alignItems: "center" }}>
//                                                             <HiOutlineMail color="black" />&nbsp;{values.guardian_email}
//                                                         </div>
//                                                     }
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     )}

//                                 </div>
//                             </fieldset >
//                             <fieldset className='mb-4' style={{ border: "1px solid #D8D8D8", position: "relative" }}>
//                                 <legend>
//                                     <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: "3px", width: "100%", boxSizing: "border-box" }}>
//                                         <div style={{ display: "flex", alignItems: "center" }}>
//                                             <HiPhone size={35} style={{ borderRadius: "50%", border: "3.9px solid grey" }} /><hr style={{ color: "#D8D8D8", width: "10px" }} /><span style={{ fontSize: "20px", color: "black", fontWeight: "500" }}>Contact Details</span>
//                                         </div>
//                                     </div>
//                                 </legend>
//                                 <div className='grid grid-flow-row-dense grid-cols-2 gap-4 mb-2 ml-4 mr-4 mt-2'>
//                                     <div className={matches ? 'col-span-1 mb-2' : 'col-span-2 mb-2'} style={{ textAlign: "left" }}>
//                                         <b>Correspondance Address:</b><br />
//                                         {values.local_address}<br />
//                                         <span style={{ display: "flex", alignItems: "center" }}><BiMap /> &nbsp; {values.local_city + "," + values.local_state}</span>
//                                     </div>
//                                     <div className={matches ? 'col-span-1' : 'col-span-2'} style={{ textAlign: "left" }}>
//                                         <b>Permanent Address:</b><br />
//                                         {values.permanent_address}<br />
//                                         <span style={{ display: "flex", alignItems: "center" }}><BiMap />&nbsp; {values.permanent_city + "," + values.permanent_state}</span>
//                                     </div>
//                                 </div>
//                             </fieldset>
//                             {
//                                 values.documents && (values.documents.length > 0) &&
//                                 <fieldset className='mb-4' style={{ border: "1px solid #D8D8D8", position: "relative" }}>
//                                     <legend>
//                                         <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: "3px", width: "100%", boxSizing: "border-box" }}>
//                                             <div style={{ display: "flex", alignItems: "center" }}>
//                                                 <HiOutlineDocumentText size={35} style={{ borderRadius: "50%", border: "3.9px solid grey" }} /><hr style={{ color: "#D8D8D8", width: "10px" }} /><span style={{ fontSize: "20px", color: "black", fontWeight: "500" }}>Document Details</span>
//                                             </div>
//                                         </div>
//                                     </legend>
//                                     <div className='w-full flex items-center flex-wrap pb-3 pr-3 pl-2'>
//                                         {
//                                             values.documents?.map((item, index) => {
//                                                 const label = item.type == 1 ?
//                                                     'Aadhaar' : item.type == 2 ?
//                                                         'PAN' : item.type == 3 ?
//                                                             "Transfer certificate" : item.type == 4 ?
//                                                                 'Character Certificate' : item.type == 5 ?
//                                                                     'Caste Certificate' : item.type == 6 ?
//                                                                         'Birth Certificate' :
//                                                                         '';
//                                                 return (<>
//                                                     <div className='flex flex-col ml-3 mt-3'>
//                                                         <b className='text-start mb-1'>{label}</b>
//                                                         <div className="group relative">
//                                                             <Avatar className="" size={120} src={item.src} icon={<HiCheckCircle />} />
//                                                             <div className="absolute inset-2 bg-gray-900/[.7] group-hover:flex hidden text-xl items-center justify-center">
//                                                                 <span
//                                                                     onClick={() => onViewOpen({ ...item, label: label })}
//                                                                     className="text-gray-100 hover:text-gray-300 cursor-pointer p-1.5"
//                                                                 >
//                                                                     <HiEye />
//                                                                 </span>
//                                                             </div>
//                                                         </div>
//                                                     </div>
//                                                 </>
//                                                 )
//                                             })}
//                                     </div>
//                                     <Dialog
//                                         isOpen={viewOpen}
//                                         onClose={onDialogClose}
//                                         onRequestClose={onDialogClose}
//                                         width={650}
//                                     >
//                                         <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center',marginBottom:"4px" }}>
//                                             <h5 className="mx-2">{selectedImg.label}</h5>
//                                             {selectedImg?.src && (
//                                                 <button
//                                                     onClick={() => window.open(selectedImg.src, '_blank')}
//                                                     style={{
//                                                         // backgroundColor: '#f3f4f6',
//                                                         // padding: '4px 10px',
//                                                         borderRadius: '4px',
//                                                         cursor: 'pointer',
//                                                         // fontSize: '12px',
//                                                     }}
//                                                 >
//                                                     <MdOpenInNew size={20} />
//                                                 </button>
//                                             )}
//                                         </div>

//                                         <img
//                                             className="w-full"
//                                             style={{ height: '530px', objectFit: 'contain' }}
//                                             src={selectedImg.src}
//                                             alt={selectedImg.label}
//                                         />
//                                     </Dialog>

//                                 </fieldset>
//                             }
//                         </div>
//                         <div style={{ height: "60px" }}></div>
//                     </AdaptableCard >
//                 </Content>
//             </div >
//         </>
//     )
// }

// export default S_Profile;


import React, { useEffect, useRef, useState } from "react";
import {
  Input,
  Button,
  Checkbox,
  FormItem,
  FormContainer,
  Select,
  Avatar,
  Upload,
  Radio,
  Table,
  Dialog,
} from "components/ui";
import {
  HiOutlinePlus,
  HiMinus,
  HiCheckCircle,
  HiOutlineUser,
  HiOutlinePlusCircle,
  HiOutlineUserCircle,
  HiPencil,
  HiOutlinePencil,
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineMap,
  HiOutlineUserGroup,
  HiOutlineDocumentText,
  HiPhone,
  HiEye,
} from "react-icons/hi";
import { Field, Form, Formik } from "formik";
import { AdaptableCard } from "components/shared";
import RLBLogo from "assets/images/rlblogo.png";
import useMediaQuery from "@mui/material/useMediaQuery";
import { BiMap } from "react-icons/bi";

import PhoneIcon from "assets/images/phoen_icon.png";
import doodle from "assets/ui/doodle.png";

import { RiGroup2Fill } from "react-icons/ri";
import { FaPhoneSquareAlt } from "react-icons/fa";
import { useReactToPrint } from "react-to-print";
import { AiFillEdit, AiFillPrinter, AiOutlinePrinter } from "react-icons/ai";
import { BASE_URL, IMG_PREFIX, STU_IMG_PREFIX } from "constants/api.constant";
import { useNavigate } from "react-router-dom";
import {
  get_m_boards_api,
  get_school_db_api,
  get_school_json_api,
  get_student_table_details_api,
} from "services/SchoolService";
import { useSelector } from "react-redux";
import CryptoJS from "crypto-js";
import {
  getFormattedDate,
  getKeyData,
  SCHOOL_DATA_ENCRYPTION_KEY,
} from "constants/app.constant";
import { IoMdArrowRoundBack } from "react-icons/io";
import { get_gender } from "utilities/Get_gender";
import { get_st_img_name } from "utilities/getst_img_name";
import Content from "views/PDF/Content";
import { MdOpenInNew } from "react-icons/md";
const S_Profile = (props) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;
  const ref_p = useRef(null);
  const navigate = useNavigate();
  const { values, state } = props;
  const matches = useMediaQuery("(min-width:1220px)");
  const { Tr, Th, Td, THead, TBody } = Table;
  const [selectedImg, setSelectedImg] = useState("");
  const [viewOpen, setViewOpen] = useState(false);
  // console.log(values);

  const onViewOpen = (item) => {
    setSelectedImg(item);
    setViewOpen(true);
  };

  const onDialogClose = () => {
    setViewOpen(false);
    setSelectedImg({});
  };

  const [edit_flag, setedit_flag] = useState(false);

  const generatepdf = useReactToPrint({
    content: () => ref_p.current,
    documentTitle: "",
    onAfterPrint: () => {
      setedit_flag(false);
    },
  });

  const create_pdf = () => {
    generatepdf();
  };
  const data = getKeyData("sd");
  const parseData = data;
  const [school_json, setschool_json] = useState(
    parseData?.id ? parseData : ""
  );

  const get_school_json = () => {
    get_school_json_api(db_name)
      .then((res) => {
        setschool_json(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const get_school_db = () => {
    if (!parseData?.id)
      get_school_db_api()
        .then((res) => {
          setschool_json(res?.data?.result[0]);
        })
        .catch((err) => {
          console.log(err);
        });
  };
  const board_data = localStorage.getItem("m_boards");
  const parse_board_data = JSON.parse(board_data);
  const [board_options, setboard_options] = useState(
    parse_board_data?.length > 0 ? parse_board_data : []
  );

  const get_boards = () => {
    if (parse_board_data?.length == 0)
      get_m_boards_api()
        .then((res) => {
          setboard_options(
            res.data.map((el) => {
              return {
                label: el.board_name,
                value: el.id,
              };
            })
          );
          const m_board = res.data.map((el) => {
            return {
              label: el.board_name,
              value: el.id,
            };
          });
          localStorage.setItem("m_boards", JSON.stringify(m_board));
        })
        .catch((err) => {
          console.log(err);
        });
  };

  useEffect(() => {
    // get_school_json();
    get_boards();
    get_school_db();
  }, []);

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          // marginTop: "-20px",
          padding: "4px 8px",
          fontWeight: "600",
        }}
      >
        <div className="ml-1">
          <IoMdArrowRoundBack
            style={{ cursor: "pointer" }}
            size={24}
            // On back button click
            onClick={() => {
              navigate("/student-list", { state: { fromProfileBack: true } });
            }}

          />
        </div>
        <div className="flex items-center">
          <p
            style={{
              display: "flex",
              alignItems: "center",
              fontWeight: "600",
              width: "60px",
            }}
            className="cursor-pointer hover:underline"
            onClick={() => {
              // console.log({
              //   ...values,
              //   ...state,
              //   reg_no: state.id,
              // });
              get_student_table_details_api({
                reg_no: state?.id,
              })
                .then((res) => {
                  navigate("/student-registration", {
                    state: {
                      ...res.data[0],
                      reg_no: res.data[0]?.id,
                      first_time: false,
                      // student_type_2:
                      //   res?.data[0]?.student_type_2,
                      student_type_2:
                        state?.promotion_table?.student_type_2,
                    },
                  });
                })
                .catch((err) => {
                  console.log(err);
                });
              // navigate("/student-registration", {
              //   state: {
              //     ...values,
              //     ...state,
              //     reg_no: state.id,
              //   },
              // });
            }}
          >
            Edit &nbsp;
            <AiFillEdit />
          </p>

          <p
            style={{
              display: "flex",
              alignItems: "center",
              fontWeight: "600",
              width: "60px",
            }}
            className="cursor-pointer hover:underline"
            onClick={() => {
              setedit_flag(true);
              setTimeout(() => {
                create_pdf();
              }, 200);
            }}
          >
            Print &nbsp;
            <AiFillPrinter />
          </p>
        </div>
      </div>
      <div style={{ padding: "0px 15px" }} ref={ref_p}>
        <Content>
          <AdaptableCard id="preview" align="center">
            <div
              style={{
                backgroundImage: `url(${doodle})`,
                backgroundRepeat: "repeat",
                backgroundSize: "670px 100px",
                // backgroundColor:"#f5f5f5"
              }}
            >
              <div
                className="grid grid-flow-row-dense grid-cols-5 mb-2"
                style={{ width: "100%", paddingTop: "10px" }}
              >
                <div className={"col-span-4"}>
                  <div
                    className="grid grid-flow-row-dense grid-cols-6"
                    style={{ paddingTop: matches ? "10px" : "" }}
                  >
                    <div style={{ paddingLeft: "15px" }}>
                      <Avatar
                        src={
                          BASE_URL +
                          IMG_PREFIX +
                          db_name +
                          "/" +
                          school_json?.logo_name
                        }
                        size={100}
                        className="bg-white"
                      />
                    </div>
                    <div
                      className={"col-span-5"}
                      style={{
                        // backgroundColor:"red",
                        textAlign: matches ? "left" : "center",
                        paddingLeft: matches ? "40px" : "",
                        paddingTop: "12px",
                      }}
                    >
                      <h2
                        className={`${matches ? "text-[30px]" : "text-[26px]"}`}
                      >
                        {school_json?.name}
                      </h2>
                      <p>
                        {school_json?.address}
                        <br />
                        Affiliated to {school_json?.boardname}
                      </p>
                    </div>
                  </div>
                </div>
                <div className={"col-span-1"}>
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "end",
                      paddingRight: "30px",
                    }}
                  >
                    <div style={{ textAlign: "left" }}>
                      <div>
                        <Avatar
                          size={110}
                          className="bg-red"
                          src={get_st_img_name(values?.profile_pic, db_name)}
                          icon={<HiOutlineUser />}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  width: "100%",
                  fontWeight: "700",
                  padding: "0px 30px",
                }}
              >
                <span style={{ fontWeight: "400" }}>
                  <b>Reg #:&nbsp;</b>{" "}
                  {values.st_id +
                    (values.scholar_no && values.scholar_no > 0
                      ? "(" + values.scholar_no + ")"
                      : values.form_no && values.form_no > 0
                        ? "(" + values.form_no + ")"
                        : "")}
                </span>
                <span>
                  {"CLASS - " +
                    values?.class_name +
                    "(" +
                    values?.section_name +
                    ")"}
                </span>
                <span className="flex items-center">
                  DOA: &nbsp;
                  <span className="mr-1" style={{ fontWeight: "400" }}>
                    {getFormattedDate(new Date(values.doa))}
                  </span>
                </span>
              </div>
              <hr
                className="mt-2"
                style={{ border: "1px solid grey", borderStyle: "dashed" }}
              />
            </div>
            <div
              className="mt-3"
              style={{ padding: matches ? "0px 15px" : "" }}
            >
              <fieldset
                className="mb-4"
                style={{ border: "1px solid #D8D8D8", position: "relative" }}
              >
                <legend>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      boxSizing: "border-box",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <HiOutlineUserCircle size={40} />
                      <hr style={{ color: "#D8D8D8", width: "10px" }} />
                      <span
                        style={{
                          fontSize: "20px",
                          color: "black",
                          fontWeight: "500",
                        }}
                      >
                        Candidate Personal Details
                      </span>
                    </div>
                  </div>
                </legend>
                <div className="grid grid-flow-row-dense grid-cols-6 mb-2 ml-4 mr-4 mt-2">
                  <div
                    className={
                      "mb-2 " + (matches ? "col-span-2 mb-2" : "col-span-6")
                    }
                    style={{ display: "flex" }}
                  >
                    <div style={{ paddingRight: "10px", width: "100%" }}>
                      <div className="flex gap-4">
                        <div
                          style={{
                            display: "flex",
                            minWidth: "115px",
                            justifyContent: "space-between",
                          }}
                        >
                          <b>Student Name</b>&nbsp;<b>:</b>
                        </div>
                        <div
                          style={{ display: "flex", justifyContent: "start" }}
                        >
                          {values.name}
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div
                          style={{
                            display: "flex",
                            minWidth: "115px",
                            justifyContent: "space-between",
                          }}
                        >
                          <b>DOB</b>&nbsp;<b>:</b>
                        </div>
                        <div
                          style={{ display: "flex", justifyContent: "start" }}
                        >
                          {getFormattedDate(new Date(values.dob))}
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div
                          style={{
                            display: "flex",
                            minWidth: "115px",
                            justifyContent: "space-between",
                          }}
                        >
                          <b>Gender</b>&nbsp;<b>:</b>
                        </div>
                        <div
                          style={{ display: "flex", justifyContent: "start" }}
                        >
                          {get_gender(values.gender)}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className={
                      "mb-2 " + (matches ? "col-span-2" : "col-span-6")
                    }
                    style={{ display: "flex" }}
                  >
                    <div style={{ paddingRight: "10px" }}>
                      <div
                        style={{
                          display: "flex",
                          width: "115px",
                          justifyContent: "space-between",
                        }}
                      >
                        <b>Blood Group</b>&nbsp;<b>:</b>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          width: "115px",
                          justifyContent: "space-between",
                        }}
                      >
                        <b>Religion</b>&nbsp;<b>:</b>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          width: "115px",
                          justifyContent: "space-between",
                        }}
                      >
                        <b>Nationality</b>&nbsp;<b>:</b>
                      </div>
                    </div>
                    <div>
                      <div style={{ display: "flex", justifyContent: "start" }}>
                        {values.blood_group ? values.blood_group : "-"}
                      </div>
                      <div style={{ display: "flex", justifyContent: "start" }}>
                        {values.religion +
                          (values.category ? "(" + values.category + ")" : "")}
                      </div>
                      <div style={{ display: "flex", justifyContent: "start" }}>
                        {values.nationality ? values.nationality : "-"}
                      </div>
                    </div>
                  </div>
                  <div
                    className={
                      "mb-2 " + (matches ? "col-span-2" : "col-span-6")
                    }
                    style={{ display: "flex" }}
                  >
                    <div style={{ paddingRight: "10px" }}>
                      <div
                        style={{
                          display: "flex",
                          width: "115px",
                          justifyContent: "space-between",
                        }}
                      >
                        <b>Aadhaar No.</b>&nbsp;<b>:</b>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          width: "115px",
                          justifyContent: "space-between",
                        }}
                      >
                        <b>Prev. School</b>&nbsp;<b>:</b>
                      </div>
                    </div>
                    <div>
                      <div style={{ display: "flex", justifyContent: "start" }}>
                        {values.adhaar}
                      </div>
                      <div style={{ display: "flex", justifyContent: "start" }}>
                        {values.prev_school
                          ? values.prev_school + (values.prev_class ? ` (${values.prev_class})` : "")
                          : "-"}

                      </div>
                    </div>
                  </div>
                </div>
              </fieldset>
              <fieldset
                className="mb-4"
                style={{ border: "1px solid #D8D8D8", position: "relative" }}
              >
                <legend>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingLeft: "3px",
                      width: "100%",
                      boxSizing: "border-box",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <RiGroup2Fill size={40} />
                      <hr style={{ color: "#D8D8D8", width: "10px" }} />
                      <span
                        style={{
                          fontSize: "20px",
                          color: "black",
                          fontWeight: "500",
                        }}
                      >
                        Parent Information
                      </span>
                    </div>
                  </div>
                </legend>
                <div className="grid grid-flow-row-dense grid-cols-2 ml-4 mr-4 mt-2 mb-4">
                  <div
                    className={matches ? "col-span-1" : "col-span-2 mb-2"}
                    style={{ display: "flex" }}
                  >
                    {/* Left labels */}
                    <div style={{ paddingRight: "10px" }}>
                      <div
                        style={{
                          display: "flex",
                          width: "115px",
                          justifyContent: "space-between",
                        }}
                      >
                        <b>Father Name</b>&nbsp;<b>:</b>
                      </div>

                      {/* Show only if prof/qual valid */}
                      {(values.father_proff && values.father_proff !== "-") ||
                        (values.father_qual && values.father_qual !== "-") ? (
                        <div
                          style={{
                            display: "flex",
                            width: "115px",
                            justifyContent: "space-between",
                          }}
                        >
                          <b>Prof./Qual</b>&nbsp;<b>:</b>
                        </div>
                      ) : null}
                    </div>

                    {/* Right values */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "start" }}>
                        {values.father_name}
                      </div>

                      {/* Show only if prof/qual valid */}
                      {(values.father_proff && values.father_proff !== "-") ||
                        (values.father_qual && values.father_qual !== "-") ? (
                        <div style={{ display: "flex", justifyContent: "start" }}>
                          {values.father_proff || ""}
                          {values.father_qual && values.father_qual !== "-"
                            ? ` / ${values.father_qual}`
                            : ""}
                        </div>
                      ) : null}

                      <div
                        style={{
                          display: "flex",
                          justifyContent: "start",
                          alignItems: "center",
                          flexWrap: "wrap",
                        }}
                      >
                        {values.father_phone > 0 && (
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "start",
                              alignItems: "center",
                            }}
                          >
                            <HiOutlinePhone color="black" />
                            &nbsp;{values.father_phone}&nbsp;
                          </div>
                        )}
                        {values.father_email && (
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "start",
                              alignItems: "center",
                            }}
                          >
                            <HiOutlineMail color="black" />
                            &nbsp;{values.father_email}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={matches ? "col-span-1 mb-4" : "col-span-2 mb-2"}
                    style={{ display: "flex" }}
                  >
                    {/* Left labels */}
                    <div style={{ paddingRight: "10px" }}>
                      <div
                        style={{
                          display: "flex",
                          width: "115px",
                          justifyContent: "space-between",
                        }}
                      >
                        <b>Mother Name</b>&nbsp;<b>:</b>
                      </div>

                      {/* Show Prof./Qual only if valid */}
                      {(values.mother_proff && values.mother_proff !== "-") ||
                        (values.mother_qual && values.mother_qual !== "-") ? (
                        <div
                          style={{
                            display: "flex",
                            width: "115px",
                            justifyContent: "space-between",
                          }}
                        >
                          <b>Prof./Qual</b>&nbsp;<b>:</b>
                        </div>
                      ) : null}
                    </div>

                    {/* Right values */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "start" }}>
                        {values.mother_name}
                      </div>

                      {/* Show Prof./Qual value only if valid */}
                      {(values.mother_proff && values.mother_proff !== "-") ||
                        (values.mother_qual && values.mother_qual !== "-") ? (
                        <div style={{ display: "flex", justifyContent: "start" }}>
                          {values.mother_proff || ""}
                          {values.mother_qual && values.mother_qual !== "-"
                            ? ` / ${values.mother_qual}`
                            : ""}
                        </div>
                      ) : null}

                      <div
                        style={{
                          display: "flex",
                          justifyContent: "start",
                          alignItems: "center",
                          flexWrap: "wrap",
                        }}
                      >
                        {values.mother_phone > 0 && (
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "start",
                              alignItems: "center",
                            }}
                          >
                            <HiOutlinePhone color="black" />
                            &nbsp;{values.mother_phone}&nbsp;
                          </div>
                        )}
                        {values.mother_email && (
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "start",
                              alignItems: "center",
                            }}
                          >
                            <HiOutlineMail color="black" />
                            &nbsp;{values.mother_email}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* <div className={matches ? "col-span-2 mb-2" : 'col-span-2 mb-2'} style={{ display: "flex" }}>
                                        <div style={{ paddingRight: "10px" }}>
                                            <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
                                                <b>Guardian</b>&nbsp;<b>:</b>
                                            </div>
                                            <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
                                                <b>Relation with</b>&nbsp;<b>:</b>
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                                            </div>
                                        </div>
                                        <div >
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {values.guardian_name ? values.guardian_name : '-'}
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {values.guardian_relation ? values.guardian_relation : "-"}
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "start", alignItems: "center", flexWrap: "wrap" }}>
                                                {values.guardian_phone > 0 &&
                                                    <div style={{ display: "flex", justifyContent: "start", alignItems: "center" }}><HiOutlinePhone color="black" />&nbsp;
                                                        {values.guardian_phone} &nbsp;</div>}
                                                {values.guardian_email &&
                                                    <div style={{ display: "flex", justifyContent: "start", alignItems: "center" }}><HiOutlineMail color="black" />
                                                        &nbsp;{values.guardian_email}</div>
                                                }
                                            </div>
                                        </div>
                                    </div> */}
                  {(values.guardian_name || values.guardian_email) && (
                    <div
                      className={
                        matches ? "col-span-2 mb-2" : "col-span-2 mb-2"
                      }
                      style={{ display: "flex" }}
                    >
                      <div style={{ paddingRight: "10px" }}>
                        <div
                          style={{
                            display: "flex",
                            width: "115px",
                            justifyContent: "space-between",
                          }}
                        >
                          <b>Guardian</b>&nbsp;<b>:</b>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            width: "115px",
                            justifyContent: "space-between",
                          }}
                        >
                          <b>Relation with</b>&nbsp;<b>:</b>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        ></div>
                      </div>
                      <div>
                        <div
                          style={{ display: "flex", justifyContent: "start" }}
                        >
                          {values.guardian_name || "-"}
                        </div>
                        <div
                          style={{ display: "flex", justifyContent: "start" }}
                        >
                          {values.guardian_relation || "-"}
                        </div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "start",
                            alignItems: "center",
                            flexWrap: "wrap",
                          }}
                        >
                          {values.guardian_phone > 0 && (
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "start",
                                alignItems: "center",
                              }}
                            >
                              <HiOutlinePhone color="black" />
                              &nbsp;
                              {values.guardian_phone}&nbsp;
                            </div>
                          )}
                          {values.guardian_email && (
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "start",
                                alignItems: "center",
                              }}
                            >
                              <HiOutlineMail color="black" />
                              &nbsp;{values.guardian_email}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </fieldset>
              <fieldset
                className="mb-4"
                style={{ border: "1px solid #D8D8D8", position: "relative" }}
              >
                <legend>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingLeft: "3px",
                      width: "100%",
                      boxSizing: "border-box",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <HiPhone
                        size={35}
                        style={{
                          borderRadius: "50%",
                          border: "3.9px solid grey",
                        }}
                      />
                      <hr style={{ color: "#D8D8D8", width: "10px" }} />
                      <span
                        style={{
                          fontSize: "20px",
                          color: "black",
                          fontWeight: "500",
                        }}
                      >
                        Contact Details
                      </span>
                    </div>
                  </div>
                </legend>
                <div className="grid grid-flow-row-dense grid-cols-2 gap-4 mb-2 ml-4 mr-4 mt-2">
                  <div
                    className={matches ? "col-span-1 mb-2" : "col-span-2 mb-2"}
                    style={{ textAlign: "left" }}
                  >
                    <b>Correspondance Address:</b>
                    <br />
                    {values.local_address}
                    <br />
                    <span style={{ display: "flex", alignItems: "center" }}>
                      <BiMap /> &nbsp;{" "}
                      {values.local_city + "," + values.local_state}
                    </span>
                  </div>
                  <div
                    className={matches ? "col-span-1" : "col-span-2"}
                    style={{ textAlign: "left" }}
                  >
                    <b>Permanent Address:</b>
                    <br />
                    {values.permanent_address}
                    <br />
                    <span style={{ display: "flex", alignItems: "center" }}>
                      <BiMap />
                      &nbsp;{" "}
                      {values.permanent_city + "," + values.permanent_state}
                    </span>
                  </div>
                </div>
              </fieldset>
              {values.documents && values.documents.length > 0 && (
                <fieldset
                  className="mb-4"
                  style={{ border: "1px solid #D8D8D8", position: "relative" }}
                >
                  <legend>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingLeft: "3px",
                        width: "100%",
                        boxSizing: "border-box",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <HiOutlineDocumentText
                          size={35}
                          style={{
                            borderRadius: "50%",
                            border: "3.9px solid grey",
                          }}
                        />
                        <hr style={{ color: "#D8D8D8", width: "10px" }} />
                        <span
                          style={{
                            fontSize: "20px",
                            color: "black",
                            fontWeight: "500",
                          }}
                        >
                          Document Details
                        </span>
                      </div>
                    </div>
                  </legend>
                  <div className="w-full flex items-center flex-wrap pb-3 pr-3 pl-2">
                    {values.documents?.map((item, index) => {
                      const label =
                        item.type == 1
                          ? "Aadhaar"
                          : item.type == 2
                            ? "PAN"
                            : item.type == 3
                              ? "Transfer certificate"
                              : item.type == 4
                                ? "Character Certificate"
                                : item.type == 5
                                  ? "Caste Certificate"
                                  : item.type == 6
                                    ? "Birth Certificate"
                                    : "";
                      return (
                        <>
                          <div className="flex flex-col ml-3 mt-3">
                            <b className="text-start mb-1">{label}</b>
                            <div className="group relative">
                              <Avatar
                                className=""
                                size={120}
                                src={item.src}
                                icon={<HiCheckCircle />}
                              />
                              <div className="absolute inset-2 bg-gray-900/[.7] group-hover:flex hidden text-xl items-center justify-center">
                                <span
                                  onClick={() =>
                                    onViewOpen({ ...item, label: label })
                                  }
                                  className="text-gray-100 hover:text-gray-300 cursor-pointer p-1.5"
                                >
                                  <HiEye />
                                </span>
                              </div>
                            </div>
                          </div>
                        </>
                      );
                    })}
                  </div>
                  <Dialog
                    isOpen={viewOpen}
                    onClose={onDialogClose}
                    onRequestClose={onDialogClose}
                    width={650}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        marginBottom: "4px",
                      }}
                    >
                      <h5 className="mx-2">{selectedImg.label}</h5>
                      {selectedImg?.src && (
                        <button
                          onClick={() => window.open(selectedImg.src, "_blank")}
                          style={{
                            // backgroundColor: '#f3f4f6',
                            // padding: '4px 10px',
                            borderRadius: "4px",
                            cursor: "pointer",
                            // fontSize: '12px',
                          }}
                        >
                          <MdOpenInNew size={20} />
                        </button>
                      )}
                    </div>

                    <img
                      className="w-full"
                      style={{ height: "530px", objectFit: "contain" }}
                      src={selectedImg.src}
                      alt={selectedImg.label}
                    />
                  </Dialog>
                </fieldset>
              )}
            </div>
            <div style={{ height: "60px" }}></div>
          </AdaptableCard>
        </Content>
      </div>
    </>
  );
};

export default S_Profile;
