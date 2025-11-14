import React, { useState, useEffect } from 'react'

import { Button, Dropdown, Input, InputGroup, Tooltip } from 'components/ui'
import { HiCheck, HiOutlineDotsVertical, HiOutlineEye, HiOutlineEyeOff, HiOutlinePencilAlt, HiOutlinePlus, HiOutlineSearch, HiOutlineTrash, HiX } from 'react-icons/hi'
import { GrSend } from 'react-icons/gr'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { useTranslation } from 'react-i18next'
import DocumentDialog from './DocumentDialog'
import { delete_assignments_api, get_assigments_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import { subtract_days } from 'utilities/Inc_dec_days'
const AssignmentTable_1 = ({ openDialog, assignment_arr, setassignment_arr, setupd_data, get_assignments, filterData, setfilterData }) => {
    const lngselector = useSelector((state) => state.theme.locale)
    const navigate = useNavigate()
    const { t } = useTranslation()
    const [finallang, setFinallang] = useState(null);
    const base_lang = useSelector((state) => state?.base?.common?.base_lang);

    const locale = useSelector((state) => state.theme.locale)

    useEffect(() => {
        const interval = setTimeout(() => {
            var data = localStorage.getItem('admin');
            var localdata = JSON.parse(data);
            var conlang = JSON.parse(localdata.invice);
            var initialFinallang = conlang.languges.Languges;

            setFinallang(initialFinallang);
        }, [300])

        return (() => {
            clearTimeout(interval)
        })


    }, [locale]); // Only runs once on component mount



    const GET_SUFFIX = (item) => {
        const name = item.split(".")[0];
        const name_arr = name.split("_");
        const name_arr_length = name_arr.length;
        const suffix = name_arr[name_arr_length - 3] + "_" + name_arr[name_arr_length - 2] + "_" + name_arr[name_arr_length - 1];
        return suffix;
    }

    const delete_assignment = (item) => {
        delete_assignments_api(item).then((result) => {
            OpenNotification('success', 'Assignment deleted successfully!');
            get_assignments();
        }).catch((err) => {
            console.log(err);
        })
    }


    return (
        <>
            <div className='flex flex-col bg-white py-2 px-3 border rounded-md' >
                <div className=' mx-2  flex justify-between'>
                    <div>  </div>
                    <div>
                        <InputGroup className="mb-2">
                            <Input placeholder="search here" className="h-[30px]" onChange={(e) => {
                                setfilterData({
                                    ...filterData,
                                    text: e.target.value.toLowerCase()
                                })
                            }} />
                            <Button className="h-[30px]" icon={<HiOutlineSearch className="text-base " />} />

                            <Button className="h-[30px]"
                                onClick={() => {
                                    openDialog();
                                    setupd_data([]);
                                }}
                                icon={
                                    <Tooltip title="Add Assignment" placement='left'>
                                        <HiOutlinePlus className="text-base " />
                                    </Tooltip>
                                } />
                        </InputGroup>
                    </div>
                </div>

                <div className="table-wrp block h-[500px] overflow-auto mx-2">
                    <table className="w-full border">
                        <thead className="  border sticky -top-1 " style={{ backgroundColor: "#f9fafb", zIndex: "10" }} >
                            <tr >

                                <th scope="col" className="pl-3 text-[13px] font-semibold  px-2 py-[5px] text-left">
                                    {"ASSIGNMENT"}
                                    {/* {t("Table.Company_Reg")} */}
                                </th>
                                <th scope="col" className="text-[13px] font-semibold  px-2 py-[5px] text-left">
                                    {"ASSIGNED DATE"}
                                    {/* {t("Table.Company_Name")} */}
                                </th>
                                <th scope="col" className="text-[13px] font-semibold  px-2 py-[5px] text-left">
                                    {"ASSIGNED BY"}
                                    {/* {t("Table.Company_Name")} */}
                                </th>
                                <th scope="col" className="text-[13px] font-semibold  px-2 py-[5px] text-left">
                                    {"SUBMISSION DATE"}
                                    {/* {t("Table.Company_Name")} */}
                                </th>
                                <th scope="col" className="text-[13px] font-semibold  px-2 py-[5px] text-left">
                                    {"ACTION"}
                                </th>


                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 ">
                            {
                                assignment_arr.length > 0 &&
                                assignment_arr.map((li, index) => {
                                    const class_data = li.m_class;
                                    const section_data = li.class_sections_table;
                                    const staff_data = li.staff;
                                    return (
                                        <tr key={index} className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100">
                                            <td className="pl-3 font-normal text-[13px]  px-2 py-[6px] text-left">
                                                <DocumentDialog title={li.title} />
                                            </td>
                                            <td className="font-normal text-[13px] px-2 py-[6px] text-left">
                                                <DocumentDialog title={class_data?.class_name + "/" + section_data?.section} />
                                            </td>
                                            <td className="font-normal text-[13px] px-2 py-[6px] text-left">
                                                <DocumentDialog title={li?.assigned_date} />
                                            </td>
                                            <td className="font-normal text-[13px] px-2 py-[6px] text-left">
                                                <DocumentDialog title={staff_data?.name} />
                                            </td>
                                            <td className="pl-3 text-[13px] font-normal  px-2 py-[6px] text-left">
                                                <DocumentDialog title={li.submission_date.slice(0, 10)} />
                                            </td>
                                            <td className=" font-normal  px-2 py-[6px] text-left">
                                                <Tooltip title={"Edit"}>
                                                    <span
                                                        className={`cursor-pointer  hover:text-blue-500 border p-[1px]`}

                                                    >
                                                        <HiOutlinePencilAlt className='text-lg'
                                                            onClick={() => {
                                                                openDialog();
                                                                setupd_data([])
                                                                setTimeout(() => {
                                                                    setupd_data([{
                                                                        id: li.id,
                                                                        class_id: JSON.stringify(li.class_id),
                                                                        section_id: li.section_id,
                                                                        subject_id: li.subject_id,
                                                                        title: li.title,
                                                                        assigned_by: staff_data?.id,
                                                                        assigned_date: subtract_days(li.assigned_date, 1),
                                                                        submission_date: subtract_days(li.submission_date, 1),
                                                                        documents: li.documents,
                                                                        suffix: GET_SUFFIX(li.documents.split(',')[0])
                                                                    }]);
                                                                }, 5);
                                                            }}
                                                        />
                                                    </span>


                                                </Tooltip>
                                                <Tooltip title={"Delete"}>
                                                    <span
                                                        className={`ml-1 cursor-pointer  hover:text-red-500 border p-[1px]`}

                                                    >

                                                        <HiOutlineTrash className='text-lg'
                                                            onClick={() => {
                                                                Openconfirm_dialog('Delete Assignment', 'Do you want to delete the assignment?', () => {
                                                                    delete_assignment({ ...li, documents: li.documents || null })
                                                                })
                                                            }}
                                                        />
                                                    </span>
                                                </Tooltip>



                                            </td>


                                        </tr>
                                    )
                                })
                            }

                        </tbody>
                    </table>
                </div >


            </div>


        </>

    )
}

export default AssignmentTable_1