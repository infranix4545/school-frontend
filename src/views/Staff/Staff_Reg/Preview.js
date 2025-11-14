import React, { useEffect, useRef, useState } from 'react'
import { Input, Button, Checkbox, FormItem, FormContainer, Select, Avatar, Upload, Radio, Table, Dialog } from 'components/ui'
import { HiOutlinePlus, HiMinus, HiCheckCircle, HiOutlineUser, HiOutlinePlusCircle, HiOutlineUserCircle, HiPencil, HiOutlinePencil, HiOutlinePhone, HiOutlineMail, HiOutlineMap, HiOutlineUserGroup, HiOutlineDocumentText, HiPhone, HiEye, HiCreditCard } from 'react-icons/hi'
import { Field, Form, Formik } from 'formik'
import { AdaptableCard } from "components/shared";
import RLBLogo from "assets/images/rlblogo.png";
import useMediaQuery from '@mui/material/useMediaQuery';
import { BiMailSend, BiMap, BiPhone } from "react-icons/bi"

import PhoneIcon from "assets/images/phoen_icon.png"
import doodle from "assets/ui/doodle.png"

import { RiGroup2Fill } from "react-icons/ri"
import { FaPhoneSquareAlt } from "react-icons/fa"
import { useReactToPrint } from 'react-to-print';
import { AiFillPrinter, AiOutlinePrinter } from 'react-icons/ai';
import { BASE_URL, IMG_PREFIX, STAFF_DOC_IMG_PREFIX, STU_IMG_PREFIX } from 'constants/api.constant';
import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import { useSelector } from 'react-redux'
import CryptoJS from 'crypto-js';
import { get_m_boards_api, get_school_db_api, get_school_json_api } from 'services/SchoolService';
import Content from 'views/PDF/Content';
import { get_gender } from 'utilities/Get_gender';

const Preview = (props) => {
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const db_name = parsed_user_data?.db_name;
    const ref_p = useRef(null);
    const { touched, errors, values, setstep } = props;
    const matches = useMediaQuery('(min-width:1220px)');
    const { Tr, Th, Td, THead, TBody } = Table;
    const [selectedImg, setSelectedImg] = useState('')
    const [viewOpen, setViewOpen] = useState(false);

    const onViewOpen = (item) => {
        setSelectedImg(item);
        setViewOpen(true);
    }

    const onDialogClose = () => {
        setViewOpen(false)
        setSelectedImg({})
    }

    const [edit_flag, setedit_flag] = useState(false);

    const generatepdf = useReactToPrint({
        content: () => ref_p.current,
        documentTitle: "",
        onAfterPrint: () => {
            setedit_flag(false)
        }
    });

    const create_pdf = () => {
        generatepdf()
    }

    const changeStep = (val) => {
        values.step = val;
        setstep(val);
    }

    const teaching_department_options = [
        {
            label: 'Homeroom teacher',
            value: 1
        },
        {
            label: 'Sports Coach',
            value: 2
        },
        {
            label: 'Head of department',
            value: 3
        },
    ]

    const non_teaching_department_options = [
        {
            label: 'Driver',
            value: 4
        },
        {
            label: 'Conductor',
            value: 5
        },
        {
            label: 'Security',
            value: 6
        }
    ];

    const department_name = values.staff_type == 1 ? (teaching_department_options.filter((el) => { return el.value == values.department })[0]) : (non_teaching_department_options.filter((el) => { return el.value == values.department })[0]);

    // const [school_json, setschool_json] = useState('')
    const data = getKeyData("sd");
    const parseData = data;
    const [school_json, setschool_json] = useState(
        parseData?.id ? parseData : ""
    );

    const get_school_json = () => {
        get_school_json_api(db_name).then((res) => {
            setschool_json(res.data);
        }).catch((err) => {
            console.log(err);
        })
    };
    const get_school_db = () => {
        if (!parseData?.id)
            get_school_db_api()
                .then((res) => {
                    // console.log("res====>", res?.data?.result[0]);
                    setschool_json(res?.data?.result[0])
                })
                .catch((err) => {
                    console.log(err);
                });
    };
    const [board_options, setboard_options] = useState([]);

    const get_boards = () => {
        get_m_boards_api().then((res) => {
            setboard_options(
                res.data.map((el) => {
                    return {
                        label: el.board_name,
                        value: el.id
                    }
                })
            )
        }).catch((err) => {
            console.log(err);
        })
    };

    useEffect(() => {
        // get_school_json();
        get_school_db()
        get_boards();
    }, []);

    const board_name = board_options.length > 0 && board_options.filter((el) => {
        return el.value == school_json?.board;
    })[0];

    return (
        <div className="w-full relative">
            <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "end",
                // marginTop: "-20px",
                padding: "4px 8px",
                fontWeight: "600",
                position: "absolute",
                top: "-70px",
                right: "0px"
            }}>
                <p
                    style={{
                        display: "flex",
                        alignItems: "center",
                        fontWeight: "600",
                        width: "60px"
                    }}
                    className='cursor-pointer hover:underline'
                    onClick={() => {
                        setedit_flag(true)
                        setTimeout(() => {
                            create_pdf();
                        }, 200);
                    }
                    }
                >
                    Print
                    &nbsp;
                    <AiFillPrinter />
                </p>

            </div>
            <Content>
                <div ref={ref_p}>
                    <AdaptableCard id="preview" align="center" >
                        <div style={{
                            backgroundImage: `url(${doodle})`,
                            backgroundRepeat: "repeat",
                            backgroundSize: "670px 100px",
                            // backgroundColor:"#f5f5f5"
                        }}>
                            <div className="grid grid-flow-row-dense grid-cols-4 gap-4 mb-2" style={{ width: "100%", paddingTop: "10px" }}>
                                <div className={'col-span-3'}>
                                    <div className="grid grid-flow-row-dense grid-cols-6" style={{ paddingTop: matches ? "10px" : "" }}>
                                        <div style={{ paddingLeft: "15px" }}>
                                            <Avatar src={BASE_URL + IMG_PREFIX + db_name + "/" + school_json?.logo_name} size={100} className="bg-white" />
                                        </div>
                                        <div className={"col-span-5"} style={{
                                            // backgroundColor:"red",
                                            textAlign: matches ? "left" : "center",
                                            paddingLeft: matches ? "40px" : "",
                                            paddingTop: "12px"
                                        }}>
                                            <h2>{school_json?.name}</h2>
                                            <p>
                                                {school_json?.address}<br />
                                                Affiliated to {school_json?.boardname}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className={'col-span-1'}>
                                    <div style={{ width: "100%", display: "flex", justifyContent: "end", paddingRight: "30px" }} >
                                        <div style={{ textAlign: "left" }}>
                                            <div><Avatar size={110} className="bg-red"
                                                src={BASE_URL + IMG_PREFIX + db_name + '/' + STAFF_DOC_IMG_PREFIX + "St" + values.id + "/"
                                                    + (values.profile_pic || 'dummy.png')} icon={<HiOutlineUser />} /></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div style={{
                                display: "flex",
                                justifyContent: "space-between",
                                width: "100%",
                                fontWeight: "700",
                                padding: "0px 30px"
                            }}>
                                <span>{department_name?.label}</span>
                                <span className="flex items-center">
                                    Date of joining: &nbsp;<span className="mr-1" style={{ fontWeight: "400" }}>
                                        {new Date(values.doj).toDateString().slice(4, 15)}
                                    </span>
                                </span>
                                <span style={{ fontWeight: "400" }}>
                                    <b>Reg #:&nbsp;</b>
                                    {values.id}
                                </span>
                            </div>
                            <hr className="mt-2" style={{ border: "1px solid grey", borderStyle: "dashed" }} />
                        </div>
                        <div className="mt-3" style={{ padding: matches ? "0px 15px" : "" }}>
                            <fieldset className='mb-4' style={{ border: "1px solid #D8D8D8", position: "relative" }}>
                                <legend>
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", boxSizing: "border-box" }}>
                                        <div style={{ display: "flex", alignItems: "center" }}>
                                            <HiOutlineUserCircle size={40} /><hr style={{ color: "#D8D8D8", width: "10px" }} /><span style={{ fontSize: "20px", color: "black", fontWeight: "500" }}>Candidate Personal Details</span>
                                        </div>
                                    </div>
                                </legend>
                                {!edit_flag && <div onClick={() => changeStep(0)} style={{ display: "flex", alignItems: "center", cursor: "pointer", position: "absolute", top: "-31px", backgroundColor: "#fff", right: "-15px", zIndex: "1" }}>
                                    <span style={{ fontSize: "16px" }}>Edit</span>&nbsp;<HiOutlinePencil size={17} />
                                </div>}
                                <div className='grid grid-flow-row-dense grid-cols-6 mb-2 ml-4 mr-4 mt-2'>
                                    <div className={'mb-2 ' + (matches ? 'col-span-2 mb-2' : 'col-span-6')} style={{ display: "flex" }}>
                                        <div style={{ paddingRight: "10px" }}>
                                            <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
                                                <b>Staff Name</b>&nbsp;<b>:</b>
                                            </div>
                                            <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
                                                <b>DOB</b>&nbsp;<b>:</b>
                                            </div>
                                            <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
                                                <b>Gender</b>&nbsp;<b>:</b>
                                            </div>
                                        </div>
                                        <div>
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {values.name}
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {new Date(values.dob).toDateString().slice(4, 15)}
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {get_gender(values.gender)}
                                            </div>
                                        </div>
                                    </div>
                                    <div className={'mb-2 ' + (matches ? 'col-span-2' : 'col-span-6')} style={{ display: "flex" }}>

                                        <div style={{ paddingRight: "10px" }}>
                                            <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
                                                <b>Blood Group</b>&nbsp;<b>:</b>
                                            </div>
                                            <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
                                                <b>Religion</b>&nbsp;<b>:</b>
                                            </div>
                                            <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
                                                <b>Nationality</b>&nbsp;<b>:</b>
                                            </div>
                                        </div>
                                        <div >
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {values.blood_group || '-'}
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {values.religion + (values.category ? "(" + values.category + ")" : "")}
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {values.nationality || "-"}
                                            </div>
                                        </div>
                                    </div>
                                    <div className={'mb-2 ' + (matches ? 'col-span-2' : 'col-span-6')} style={{ display: "flex" }}>

                                        <div style={{ paddingRight: "10px" }}>
                                            <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
                                                <b>Aadhaar No.</b>&nbsp;<b>:</b>
                                            </div>
                                            <div style={{ display: "flex", width: "115px", justifyContent: "space-between" }}>
                                                <b>PAN</b>&nbsp;<b>:</b>
                                            </div>
                                        </div>
                                        <div >
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {values.adhaar}
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {values.pan || '-'}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </fieldset>
                            <fieldset className='mb-4' style={{ border: "1px solid #D8D8D8", position: "relative" }}>
                                <legend>
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: "3px", width: "100%", boxSizing: "border-box" }}>
                                        <div style={{ display: "flex", alignItems: "center" }}>
                                            <HiPhone size={35} style={{ borderRadius: "50%", border: "3.9px solid grey" }} /><hr style={{ color: "#D8D8D8", width: "10px" }} /><span style={{ fontSize: "20px", color: "black", fontWeight: "500" }}>Contact Details</span>
                                        </div>
                                    </div>
                                </legend>
                                {!edit_flag && <div onClick={() => changeStep(1)} style={{ display: "flex", alignItems: "center", cursor: "pointer", position: "absolute", top: "-31px", backgroundColor: "#fff", right: "-15px", zIndex: "1" }}>
                                    <span style={{ fontSize: "16px" }}>Edit</span>&nbsp;<HiOutlinePencil size={17} />
                                </div>}
                                <div className='grid grid-flow-row-dense grid-cols-2 gap-4 mb-2 ml-4 mr-4 mt-2'>
                                    <div className={matches ? 'col-span-1 mb-2' : 'col-span-2 mb-2'} style={{ textAlign: "left" }}>
                                        <b>Correspondence Address:</b><br />
                                        {values.local_address}<br />
                                        <span style={{ display: "flex", alignItems: "center" }}>
                                            <BiMap /> &nbsp; {values.local_city + "," + values.local_state}</span>
                                        <div className='flex items-center gap-2' style={{ flexWrap: "wrap" }}>
                                            <span style={{ display: "flex", alignItems: "center" }}>
                                                <HiOutlinePhone />&nbsp; {values.local_phone}
                                            </span>
                                            <span style={{ display: "flex", alignItems: "center" }}>
                                                <HiOutlineMail />&nbsp; {values.local_email}
                                            </span>
                                        </div>
                                    </div>
                                    <div className={matches ? 'col-span-1' : 'col-span-2'} style={{ textAlign: "left" }}>
                                        <b>Permanent Address:</b><br />
                                        {values.permanent_address}<br />
                                        <span style={{ display: "flex", alignItems: "center" }}>
                                            <BiMap />&nbsp; {values.permanent_city + "," + values.permanent_state}</span>
                                        <div className='flex items-center gap-2' style={{ flexWrap: "wrap" }}>
                                            <span style={{ display: "flex", alignItems: "center" }}>
                                                <HiOutlinePhone />&nbsp; {values.permanent_phone}
                                            </span>
                                            <span style={{ display: "flex", alignItems: "center" }}>
                                                <HiOutlineMail />&nbsp; {values.permanent_email}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </fieldset>
                            <fieldset className='mb-4' style={{ border: "1px solid #D8D8D8", position: "relative" }}>
                                <legend>
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: "3px", width: "100%", boxSizing: "border-box" }}>
                                        <div style={{ display: "flex", alignItems: "center" }}>
                                            <HiCreditCard size={35} style={{ borderRadius: "50%", border: "3.9px solid grey" }} /><hr style={{ color: "#D8D8D8", width: "10px" }} /><span style={{ fontSize: "20px", color: "black", fontWeight: "500" }}>Bank Details</span>
                                        </div>
                                    </div>
                                </legend>
                                <div className='grid grid-flow-row-dense grid-cols-2 gap-4 mb-2 ml-4 mr-4 mt-2'>
                                    <div className={'mb-2 ' + (matches ? 'col-span-1' : 'col-span-2')} style={{ display: "flex" }}>

                                        <div style={{ paddingRight: "10px" }}>
                                            <div style={{ display: "flex", width: "155px", justifyContent: "space-between" }}>
                                                <b>Beneficiary's Name</b>&nbsp;<b>:</b>
                                            </div>
                                            <div style={{ display: "flex", width: "155px", justifyContent: "space-between" }}>
                                                <b>Account No.</b>&nbsp;<b>:</b>
                                            </div>
                                            <div style={{ display: "flex", width: "155px", justifyContent: "space-between" }}>
                                                <b>IFSC Code</b>&nbsp;<b>:</b>
                                            </div>
                                        </div>
                                        <div >
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {values.beneficiary_name || '-'}
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {values.acc_num}
                                            </div>
                                            <div style={{ display: "flex", justifyContent: "start" }}>
                                                {values.ifsc_code}
                                            </div>
                                        </div>
                                    </div>
                                    <div className={'mb-2 grid-cols-2' + (matches ? 'col-span-1' : 'col-span-2')} style={{ display: "flex" }}>

                                        <div className='flex flex-col ml-3' style={{ marginTop: "-15px" }}>
                                            <b className='text-start mb-1'>{'Pass book'}</b>
                                            <div className="group relative">
                                                <Avatar className="" size={80} src={values.pass_book_img} icon={<HiCheckCircle />} />
                                                <div className="absolute inset-2 bg-gray-900/[.7] group-hover:flex hidden text-xl items-center justify-center">
                                                    <span
                                                        onClick={() => onViewOpen({ src: values.pass_book_img, label: 'Pass book' })}
                                                        className="text-gray-100 hover:text-gray-300 cursor-pointer p-1.5"
                                                    >
                                                        <HiEye />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        {
                                            values?.cancelled_cheque &&
                                            <div className='flex flex-col ml-3' style={{ marginTop: "-15px" }}>
                                                <b className='text-start mb-1'>{'Cancelled Cheque'}</b>
                                                <div className="group relative">
                                                    <Avatar className="" size={80} src={values.cancelled_cheque} icon={<HiCheckCircle />} />
                                                    <div className="absolute inset-2 bg-gray-900/[.7] group-hover:flex hidden text-xl items-center justify-center">
                                                        <span
                                                            onClick={() => onViewOpen({ src: values.cancelled_cheque, label: 'Pass book' })}
                                                            className="text-gray-100 hover:text-gray-300 cursor-pointer p-1.5"
                                                        >
                                                            <HiEye />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        }
                                    </div>

                                </div>
                            </fieldset>
                            <fieldset className='mb-4' style={{ border: "1px solid #D8D8D8", position: "relative" }}>
                                <legend>
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: "3px", width: "100%", boxSizing: "border-box" }}>
                                        <div style={{ display: "flex", alignItems: "center" }}>
                                            <HiOutlineDocumentText size={35} style={{ borderRadius: "50%", border: "3.9px solid grey" }} /><hr style={{ color: "#D8D8D8", width: "10px" }} /><span style={{ fontSize: "20px", color: "black", fontWeight: "500" }}>Document Details</span>
                                        </div>
                                    </div>
                                </legend>
                                {!edit_flag && <div onClick={() => changeStep(2)} style={{ display: "flex", alignItems: "center", cursor: "pointer", position: "absolute", top: "-31px", backgroundColor: "#fff", right: "-15px", zIndex: "1" }}>
                                    <span style={{ fontSize: "16px" }}>Edit</span>&nbsp;<HiOutlinePencil size={17} />
                                </div>}
                                <div className='w-full flex items-center flex-wrap pb-3 pr-3 pl-2'>
                                    {values.documents.map((item, index) => {
                                        const label = item.type == 1 ?
                                            'Aadhaar' : item.type == 2 ?
                                                'PAN' : item.type == 3 ?
                                                    "Transfer certificate" : item.type == 4 ?
                                                        'Character Certificate' : item.type == 5 ?
                                                            'Caste Certificate' : item.type == 6 ?
                                                                'Birth Certificate' :
                                                                '';
                                        return (<>
                                            <div className='flex flex-col ml-3 mt-3'>
                                                <b className='text-start mb-1'>{label}</b>
                                                <div className="group relative">
                                                    <Avatar className="" size={120} src={item.src} icon={<HiCheckCircle />} />
                                                    <div className="absolute inset-2 bg-gray-900/[.7] group-hover:flex hidden text-xl items-center justify-center">
                                                        <span
                                                            onClick={() => onViewOpen({ ...item, label: label })}
                                                            className="text-gray-100 hover:text-gray-300 cursor-pointer p-1.5"
                                                        >
                                                            <HiEye />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                        )
                                    })}
                                </div>
                                <Dialog
                                    isOpen={viewOpen}
                                    onClose={onDialogClose}
                                    onRequestClose={onDialogClose}
                                >
                                    <h5 className="mb-4">{selectedImg.label}</h5>
                                    <img className="w-full" style={{ maxHeight: "470px" }} src={selectedImg.src} alt={selectedImg.label} />
                                </Dialog>
                                {/*{
                                values.documents.map((item, index) => {
                                    const label = item.type == 1 ? 'Aadhaar' : item.type == 2 ? 'PAN' : item.type == 3 ? "" : '';
                                    return (
                                        <>
                                            <div className='grid grid-flow-row-dense grid-cols-3 gap-4 mb-2 ml-4 mr-4 mt-2'>
                                                <div className={matches ? 'col-span-2' : 'col-span-3'} style={{ textAlign: "left" }}>
                                                    <b>{item.label}:</b><br />
                                                    45756768678967978987
                                                </div>
                                                <div className={matches ? 'col-span-1' : 'col-span-3'} style={{ display: "flex", justifyContent: "space-between" }}>
                                                    <Avatar size={80} src={item.src} icon={<HiCheckCircle />} />
                                                </div>
                                            </div>
                                            {index != (values.documents.length - 1) && <hr style={{ width: "95%" }} />}
                                        </>
                                    )
                                })
                            }*/}
                                {/*<div className='grid grid-flow-row-dense grid-cols-3 gap-4 mb-2 ml-4 mr-4 mt-2'>
                                <div className={matches ? 'col-span-2' : 'col-span-3'} style={{ textAlign: "left" }}>
                                    <b>PAN:</b><br />
                                    UP6754G3Y674
                                </div>
                                <div className={matches ? 'col-span-1' : 'col-span-3'} style={{ display: "flex", justifyContent: "space-between" }}>
                                    <Avatar size={80} icon={<HiCheckCircle />} />
                                </div>
                        </div>*/}
                            </fieldset>

                        </div >
                        <div style={{ height: "60px" }}></div>
                    </AdaptableCard >
                </div >
            </Content>
        </div>
    )
}

export default Preview;