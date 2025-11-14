import React, { useEffect, useRef, useState } from 'react'
import Header from '../../Header';
import Title from '../../Title';
import Footer from '../../Footer';
import '../../pdf_print.css';
import Content from '../../Content';
import { FormatDateToDDMMYYYY } from 'utilities/Formate_date';
import Get_rounded_num from 'utilities/GetRoundedNum';
import { get_arr_sum, get_multi_arr_sum } from 'utilities/Get_arr_sum';
import { get_st_img_name } from 'utilities/getst_img_name';
import { HiOutlineUser } from 'react-icons/hi';
import { Avatar, Card } from 'components/ui';

const   Exam_marks_report_comp = ({ marks_arr, class_name, section_name, ref_p, db_name }) => {

    return (
        <>
            <div className='w-full hidden'>
                <div ref={ref_p} style={{ width: "100%", backgroundColor: "#fff", minHeight: "100vh", position: "relative" }}>
                    <Header />
                    <table className="print-component" style={{ width: "100%" }}>

                        <thead>
                            <tr>
                                <th>
                                    <div>
                                        <Title title={'Student Marks Summary'}
                                            subtitle={class_name + " / " + section_name}
                                        />
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <Content>
                                        <div id="content_div" className='w-full py-2 px-2'>
                                          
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

export default Exam_marks_report_comp