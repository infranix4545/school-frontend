import React, { useEffect, useRef, useState } from 'react'
import img_logo from "assets/images/rlblogo.png"
import { useReactToPrint } from 'react-to-print';
import { AiFillPrinter } from 'react-icons/ai';
import Header from './PDF/Header';
import Title from './PDF/Title';
import Footer from './PDF/Footer';
import './pdf_print.css';
import Content from './PDF/Content';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { get_class_wise_fees_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
import PDF_filter from './PDF/PDF_filter';
import { Button, DatePicker } from 'components/ui';
import { FormatDateToDDMMYYYY } from 'utilities/Formate_date';

const Group_PDF = ({ subNav }) => {
    const ref_p = useRef(null);
    const [fee_arr, setfee_arr] = useState([]);
    const [start_date, setstart_date] = useState(new Date())
    const [end_date, setend_date] = useState(new Date())

    const get_class_wise_fees = (onDialogClose) => {
        get_class_wise_fees_api({
            start_date, end_date
        }).then((res) => {
            if (res.data.status == 1) {
                const new_result = res.data.result.reduce((acc, item) => {
                    const class_id = item.promotion_table.class_id;

                    if (!acc[class_id]) {
                        acc[class_id] = {
                            class_id: class_id,
                            fee_data: [],
                            total_amount: 0
                        };
                    }

                    const fee_data_item = {
                        paid_amt: item.paid_amt,
                        name: item.promotion_table.student.name,
                        father_name: item.promotion_table.student.father_name,
                        section_id: item.promotion_table.section_id,
                        reg_no: item.reg_no,
                        id: item.id
                    };

                    acc[class_id].fee_data.push(fee_data_item);
                    if (item.paid_amt) {
                        acc[class_id].total_amount += item.paid_amt;
                    }
                    return acc;
                }, {});

                const formatted_result = Object.values(new_result);
                console.log({ formatted_result });
                setfee_arr(formatted_result);
                create_pdf();
                onDialogClose();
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

    const totalPages = useRef(null);
    const createDPF = async () => {
        const pdf = new jsPDF('p', 'pt', 'letter');
        const content = ref_p.current;
        const margins = {
            top: 60,
            bottom: 60,
            left: 40,
            width: 522,
        };

        // Calculate total number of pages (manually or based on content)
        // For simplicity, we'll assume 3 pages
        totalPages.current = 3;

        for (let i = 0; i < totalPages.current; i++) {
            if (i > 0) {
                pdf.addPage();
            }

            // Add page number
            pdf.setFontSize(12);
            pdf.text(
                `Page ${i + 1} of ${totalPages.current}`,
                margins.left,
                pdf.internal.pageSize.height - 40
            );

            // Convert HTML content to an image using html2canvas
            const canvas = await html2canvas(content
                //     , {
                //     width: margins.width,
                //     x: margins.left,
                //     y: margins.top,
                // }
            );

            // Add the image to the PDF
            const imgData = canvas.toDataURL('image/png');
            pdf.addImage(canvas, 'PNG', margins.left, margins.top);

            if (i < totalPages.current - 1) {
                pdf.addPage();
            }
        }

        // Save or open the PDF
        pdf.save('your_document.pdf');
    }



    return (
        <>
            <PDF_filter func={get_class_wise_fees} subNav={subNav} >
                <h5 className="mb-4">Filter</h5>
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 4 }}>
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
                                    <Content>
                                        <div id="content_div" className='w-full py-2 px-2'>
                                            {
                                                fee_arr.length > 0 &&
                                                fee_arr.map((el, index) => {
                                                    return (
                                                        <div className={'w-full ' + (index > 0 ? 'mt-4' : '')}>
                                                            <div className='w-full flex justify-between items-center px-3' style={{ color: "#000" }}>
                                                                <span style={{ fontSize: "16px", fontWeight: "600" }}>
                                                                    <span style={{ fontSize: "12px" }}>CLASS</span>: {el.class_id}
                                                                </span>
                                                                <span style={{ fontSize: "14px", fontWeight: "600" }}>
                                                                    {el.total_amount}
                                                                </span>
                                                            </div>
                                                            <table style={{ width: "100%" }}>
                                                                <thead>
                                                                    <tr style={{ color: "#000", borderTop: "1px dashed  #000", borderBottom: "1px dashed #000" }}>
                                                                        <th className='pl-3' style={{ textAlign: "start" }}>RegNo</th>
                                                                        <th style={{ textAlign: "center" }}>Name</th>
                                                                        <th style={{ textAlign: "center" }}>Father</th>
                                                                        <th style={{ textAlign: "center" }}>Class</th>
                                                                        <th className='pr-3' style={{ textAlign: "end" }}>Amount</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody className='border-b'>
                                                                    {
                                                                        el.fee_data.length > 0 &&
                                                                        el.fee_data.map((li) => {
                                                                            return (
                                                                                <tr style={{ color: "#000" }}>
                                                                                    <td className='pl-3' style={{ textAlign: "start" }}>{'ST-' + li.reg_no}</td>
                                                                                    <td style={{ textAlign: "center" }}>{li.name}</td>
                                                                                    <td style={{ textAlign: "center" }}>{li.father_name}</td>
                                                                                    <td style={{ textAlign: "center" }}>{el.class_id + "/" + li.section_id}</td>
                                                                                    <td className='pr-3' style={{ textAlign: "end" }}>{li.paid_amt}</td>
                                                                                </tr>
                                                                            )
                                                                        })
                                                                    }


                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    )
                                                })
                                            }
                                            <div className='w-full flex justify-end items-center px-3 mt-2 pb-2 border-b' style={{ color: "#000" }}>
                                                <span style={{ fontSize: "16px", fontWeight: "600" }}>
                                                    TOTAL :
                                                </span>
                                                &nbsp;
                                                <span style={{ fontSize: "16px", fontWeight: "600" }}>
                                                    {(fee_arr.length > 0) && fee_arr.reduce((x, y) => x + y.total_amount, 0)}
                                                </span>
                                            </div>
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

export default Group_PDF