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
import { get_class_wise_fees_api, get_balance_fee_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
import PDF_filter from '../PDF_filter';
import { Button, DatePicker } from 'components/ui';
import { FormatDateToDDMMYYYY } from 'utilities/Formate_date';

const Balance_fee_report = ({ subNav }) => {
    const ref_p = useRef(null);
    const [fee_arr, setfee_arr] = useState([]);
    const [start_date, setstart_date] = useState(new Date())
    const [end_date, setend_date] = useState(new Date())

    const get_balance_fee = (onDialogClose) => {
        get_balance_fee_api({
            start_date, end_date
        }).then((res) => {
            if (res.data.status == 1) {
                if (res.data.result.length > 0) {
                    setfee_arr(res.data.result);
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
    };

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

    return (
        <>
            <PDF_filter func={get_balance_fee} subNav={subNav} >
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
                    <Header img_ml={'5px'} div_pl={'90px'} />
                    <table className="print-component" style={{ width: "100%" }}>
                        <thead>
                            <tr>
                                <th>
                                    <div>
                                        <Title title={'Daily fee collection'} border_b_null={true} />
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <Content>
                                        <div className='w-full'>
                                            <table style={{ width: "100%" }}>
                                                <thead>
                                                    <tr style={{ color: "#000", borderTop: "1px dashed  #000", borderBottom: "1px dashed #000" }}>
                                                        <th className='pl-3' style={{ textAlign: "start" }}>#</th>
                                                        <th className='pl-3' style={{ textAlign: "start" }}>RCT No.</th>
                                                        <th className='pl-3' style={{ textAlign: "center" }}>Date</th>
                                                        <th className='pl-3' style={{ textAlign: "start" }}>RegNo</th>
                                                        <th style={{ textAlign: "center" }}>Name</th>
                                                        <th style={{ textAlign: "center" }}>Father</th>
                                                        <th style={{ textAlign: "center" }}>Class</th>
                                                        <th className='pr-3' style={{ textAlign: "end" }}>Balance</th>
                                                    </tr>
                                                </thead>
                                                <tbody className='border-b'>
                                                    {
                                                        fee_arr.length > 0 &&
                                                        fee_arr.map((li, index) => {
                                                            const st = li.student;
                                                            const pst = li.paid_student_installment;

                                                            return (
                                                                <tr style={{ color: "#000" }}>
                                                                    <td className='pl-3' style={{ textAlign: "start" }}>{index + 1}</td>
                                                                    <td className='pl-3' style={{ textAlign: "start" }}>{"RST" + pst.last_receipt_no}</td>
                                                                    <td className='pl-3' style={{ textAlign: "center" }}>{FormatDateToDDMMYYYY(new Date(pst.last_paid))}</td>
                                                                    <td className='pl-3' style={{ textAlign: "start" }}>{'ST-' + li.s_reg_no}</td>
                                                                    <td style={{ textAlign: "center" }}>{st.name}</td>
                                                                    <td style={{ textAlign: "center" }}>{st.father_name}</td>
                                                                    <td style={{ textAlign: "center" }}>{li.class_id + "/" + li.section_id}</td>
                                                                    <td className='pr-3' style={{ textAlign: "end" }}>{pst?.fee_balance}</td>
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

export default Balance_fee_report