import React, { useEffect, useRef, useState } from 'react'
import img_logo from "assets/images/rlblogo.png"
import { useReactToPrint } from 'react-to-print';
import { AiFillPrinter } from 'react-icons/ai';
import Header from '../Header';
import Title from '../Title';
import Footer from '../Footer';
import '../pdf_print.css';
import Content from '../Content';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { get_st_class_test_report_api, get_subject_names_api, get_subjects_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
import PDF_filter from '../PDF_filter';
import { Button, DatePicker, InputGroup, Select } from 'components/ui';
import { FormatDateToDDMMYYYY } from 'utilities/Formate_date';
import { useSelector } from 'react-redux';
import { add_days } from 'utilities/Inc_dec_days';

const Class_test_report = ({ subNav }) => {
    const ref_p = useRef(null);
    const [marks_arr, setmarks_arr] = useState([]);
    const [start_date, setstart_date] = useState(new Date())
    const [end_date, setend_date] = useState(new Date());
    const [class_id, setclass_id] = useState(0);
    const [section_id, setsection_id] = useState(0);
    const [section_list, setsection_list] = useState([]);
    const [subject_options, setsubject_options] = useState([]);
    const [subject_arr, setsubject_arr] = useState([])

    useEffect(() => {
        if (class_id > 0) {
            // console.log();
            const section_data = class_data.filter((item) => {
                return item.id == class_id;
            }).map((item) => {
                return item.class_sections_tables.map((item) => {
                    return {
                        label: item.section,
                        value: item.id
                    }
                });
            })[0]
            console.log(section_data);
            setsection_list(section_data)
        }
    }, [class_id])

    const class_data = useSelector((state) => state.base.class_data.classes)
    // console.log(class_data);

    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id
        }
    });


    const get_st_class_test_report = (onDialogClose) => {
        get_st_class_test_report_api({
            start_date: add_days(start_date, 1), end_date: add_days(end_date, 1), class_id, section_id,
            subject_arr: (subject_arr.length > 0) && subject_arr.map((el) => {
                return el.value
            })
        }).then((res) => {
            // console.log(res.data.result);
            if (res.data.status == 1) {
                if (res.data.result.length > 0) {
                    setmarks_arr(res.data.result);
                    create_pdf();
                    onDialogClose();
                } else {
                    OpenNotification('danger', 'No data found')
                }
            }
            else {
                OpenNotification('danger', 'Some error occurred!')
            }
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occurred!')
        })
    }



    const generatepdf = useReactToPrint({
        documentTitle: "",
        // pageStyle: `.divider { background-color:red }`,
        // onAfterPrint: () => {
        //     setprint_flag(false);
        // },
        content: () => ref_p.current,
    });

    const create_pdf = () => {
        // setprint_flag(true);
        setTimeout(() => {
            generatepdf();
        }, 200);
    };

    const get_subjects = (id) => {
        // alert(id)
        get_subject_names_api({
            classes: [JSON.stringify(id)]
        }).then((res) => {
            // dispatch(setSubjects(res.data.rows));
            // console.log(res.data.rows);
            setsubject_options(res.data.map((el) => {
                return {
                    label: el.subject,
                    value: el.id
                }
            }));
        }).catch((err) => {
            console.log(err);
        })
    }


    return (
        <>
            <PDF_filter func={get_st_class_test_report} subNav={subNav} >
                <h5 className="mb-4">Class test </h5>
                <div style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 4 }}>
                    <InputGroup className="w-[49%]">
                        <Select
                            placeholder="Class.."
                            className="w-[61%]"
                            options={class_options}
                            value={class_id > 0 ? class_options.filter((el) => { return el.value == class_id })[0] : ""}
                            onChange={(e) => {
                                setclass_id(e.value);
                                setsection_id(0);
                                get_subjects(e.value);
                            }}
                        />
                        <Select
                            placeholder="Sec.."
                            className="w-[38.5%]"
                            options={section_list}
                            value={section_id > 0 ? section_list.filter((el) => { return el.value == section_id })[0] : ""}
                            onChange={(e) => {
                                setsection_id(e.value);
                            }} />
                    </InputGroup>
                    <Select
                        options={subject_options}
                        value={subject_arr}
                        isMulti
                        onChange={(e) => {
                            setsubject_arr(e);
                        }}
                        placeholder="Subject" className="w-[49%]" isDisabled={!(class_id > 0)} />
                </div>
                <div className='mt-4' style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 4 }}>
                    <DatePicker value={start_date} clearable={false} onChange={(e) => {
                        console.log(e);
                        setstart_date(e)
                    }} />
                    <DatePicker value={end_date} clearable={false} onChange={(e) => {
                        console.log(e);
                        setend_date(e)
                    }} />
                </div>
            </PDF_filter>
            <div className='w-full hidden'>
                <div ref={ref_p} style={{ width: "100%", backgroundColor: "#fff", minHeight: "100vh", position: "relative" }}>

                    <Header />
                    <table className="print-component" style={{ width: "100%" }}>
                        <thead>
                            <tr>
                                <th>
                                    <div>
                                        <Title title={'Class-wise Fee Collection'}
                                            subtitle={'On dated ' + (FormatDateToDDMMYYYY(start_date)) + ' to ' + (FormatDateToDDMMYYYY(end_date))} />
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <Content orientation='portrait'>
                                        <div className='w-full'>
                                            <table style={{ width: "100%" }}>
                                                <thead>
                                                    <tr style={{ color: "#000", borderTop: "1px dashed  #000", borderBottom: "1px dashed #000" }}>
                                                        <th style={{ textAlign: "end", paddingRight: "20px" }}>{'RegNo'}</th>
                                                        <th style={{ textAlign: "start" }}>{'Name'}</th>
                                                        <th style={{ textAlign: "center" }}>{'Date'}</th>
                                                        <th style={{ textAlign: "center" }}>{'Marks'}</th>

                                                    </tr>
                                                </thead>
                                                <tbody className='border-b'>
                                                    {
                                                        marks_arr?.length > 0 &&
                                                        marks_arr.map((el) => {
                                                            return (
                                                                <tr style={{ color: "#000" }}>
                                                                    <td style={{ textAlign: "end", paddingRight: "20px" }}>{el.id}</td>
                                                                    <td style={{ textAlign: "start" }}>{el.name}</td>
                                                                    <td style={{ textAlign: "center" }}>{el.date_of_exam}</td>
                                                                    <td style={{ textAlign: "center" }}>{el.obtained_marks}</td>
                                                                </tr>
                                                            )
                                                        })
                                                    }
                                                </tbody>
                                            </table>
                                        </div>
                                    </Content>
                                </td>
                            </tr>
                        </tbody>
                        <tfoot className="table-footer" style={{ border: "none" }}>
                            <tr style={{ border: "none" }}>
                                <td style={{ border: "none" }}>
                                    <Footer />
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div >
            </div>
        </>
    )
}

export default Class_test_report