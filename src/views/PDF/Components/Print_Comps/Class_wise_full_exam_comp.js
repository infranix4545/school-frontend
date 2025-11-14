import React, { useEffect, useRef, useState } from 'react'
import img_logo from "assets/images/rlblogo.png"
import { useReactToPrint } from 'react-to-print';
import { AiFillPrinter } from 'react-icons/ai';
import Header from '../../Header';
import Title from '../../Title';
import Footer from '../../Footer';
import '../../pdf_print.css';
import Content from '../../Content';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { get_class_wise_fees_api, get_balance_fee_api, class_wise_full_exam_report_api, get_exam_api, get_class_exams_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
import PDF_filter from '../../PDF_filter';
import { Button, DatePicker, InputGroup, Select } from 'components/ui';
import { FormatDateToDDMMYYYY } from 'utilities/Formate_date';
import { useSelector } from 'react-redux';
import { get_date_ist } from 'utilities/Getdate';

const Class_wise_full_exam_report_comp = ({ ref_p, class_name, section_name, marks_arr,exam_name }) => {

    return (
        <>
            <div className='w-full hidden'>
                <div ref={ref_p} style={{ width: "100%", backgroundColor: "#fff", minHeight: "100vh", position: "relative" }}>
                    <div className='print_container' style={{ width: "100%" }}>
                        <Header img_ml={'5px'} div_pl={'90px'} />
                        <table className="print-component" style={{ width: "100%" }}>
                            <thead>
                                <tr>
                                    <th>
                                        <div>
                                            <Title
                                                subtitle={
                                                    <div className='w-full flex justify-center items-center relative'>
                                                        <div className='absolute left-4'>Records ({marks_arr?.td?.length})</div>
                                                        {class_name + " / " + section_name + " - " + exam_name}
                                                    </div>
                                                }
                                                title={'Exam reports'} />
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
                                                            {
                                                                marks_arr?.th?.length > 0 &&
                                                                marks_arr?.th?.map((el) => {
                                                                    return (
                                                                        <th style={el == 'Name' ? { textAlign: "start", paddingLeft: "10px" } : { textAlign: "end", paddingRight: "10px" }}>{el}</th>
                                                                    )
                                                                })
                                                            }
                                                        </tr>
                                                    </thead>
                                                    <tbody className='border-b'>
                                                        {
                                                            marks_arr?.td?.length > 0 &&
                                                            marks_arr?.td?.map((el, index) => {
                                                                return (
                                                                    <tr style={{ color: "#000" }}>
                                                                        <td
                                                                            style={{ textAlign: "end", paddingRight: "10px" }}>
                                                                            {index + 1}
                                                                        </td>
                                                                        {
                                                                            el.map((li, id) => {
                                                                                return (
                                                                                    <td
                                                                                        style={id == 2 ? { textAlign: "start", paddingLeft: "10px" } : { textAlign: "end", paddingRight: "10px" }}>
                                                                                        {li}
                                                                                    </td>
                                                                                )
                                                                            })
                                                                        }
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
                    </div>

                </div >
            </div>
        </>
    )
}

export default Class_wise_full_exam_report_comp

