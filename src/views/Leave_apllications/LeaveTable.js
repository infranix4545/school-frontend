import React, { useState, useEffect } from 'react'

import { Dropdown, Tooltip } from 'components/ui'
import { HiCheck, HiOutlineDotsVertical, HiOutlineEye, HiOutlineEyeOff, HiOutlinePencilAlt, HiOutlineTrash, HiX } from 'react-icons/hi'
import { GrSend } from 'react-icons/gr'

import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { useTranslation } from 'react-i18next'
import LeaveReqDialog from './LeaveReqDialog'
import { ImCheckmark } from 'react-icons/im'
import { MdCancel } from 'react-icons/md'
const LeaveTable = ({ allCompany, DelCompanys, VeryCompanys, }) => {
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
    return (
        <div className="table-wrp block max-h-[76vh] overflow-x-auto border m-2">
            <table className="w-full">
                <thead className="  border sticky -top-1 " style={{ backgroundColor: "#f9fafb", zIndex: "10" }} >
                    <tr >

                        <th scope="col" className="pl-3 text-[13px] font-semibold  px-2 py-2 text-left">
                            {"NAME"}
                        </th>
                        <th scope="col" className="text-[13px] font-semibold  px-2 py-2 text-left">
                            {"REQUEST"}
                        </th>
                        <th scope="col" className="text-[13px] font-semibold  px-2 py-2 text-left">
                            {"DURATION"}
                        </th>

                        <th scope="col" className="text-[13px] font-semibold  px-2 py-2 text-left">
                            {"DATE"}
                        </th>

                        <th scope="col" className="text-[13px] font-semibold  px-2 py-2 text-left">
                            {"STATUS"}
                        </th>
                        <th scope="col" className="text-[13px] font-semibold  px-2 py-2 text-left">
                            {"ACTION" }
                        </th>


                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">

                    <tr className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100">

                   
                        <td className=" font-medium  px-2 py-2 text-left">
                          <div className='flex items-center'>

                               <span><LeaveReqDialog title={"Atul"} /></span>     
                                    <Tooltip title={"Reject"}>
                                        <span
                                            className={`cursor-pointer  hover:text-red-500 border p-[1px]`}

                                        >
                                            <MdCancel className='text-lg' />
                                        </span>
                                    </Tooltip>
                          </div>


                        </td>


                    </tr>
                    {/* <tr className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100">

                        <td className=" font-medium text-gray-900 px-2 py-2 text-left">
                            {"Harsh"}
                        </td>
                        <td className="  text-gray-900 px-2 py-2 text-left font-semibold">
                            {"Fever"}
                        </td>
                        <td className="  font-medium text-gray-900 px-2 py-2 text-left">
                            {"3days"}
                        </td>
                        <td className="  font-medium text-gray-900 px-2 py-2 text-left">
                            {"15-SEP-23"}
                        </td>
                        <td className="  font-medium text-red-600 px-2 py-2 text-left">
                            {"Reject"}
                        </td>

                        <td className=" font-medium text-gray-900 px-2 py-2 text-left">
                            <Dropdown
                                renderTitle={<HiOutlineDotsVertical className='cursor-pointer  flex items-center text-xl' />} placement="middle-end-bottom" title="Hover" trigger="hover"
                            >
                                <Dropdown.Item
                                    eventKey="edit"

                                >
                                    <Tooltip title={"Approve"}>
                                        <span
                                            className={`cursor-pointer p-2 hover:text-green-500`}

                                        >

                                            <ImCheckmark className='text-xl' />
                                        </span>
                                    </Tooltip>

                                    <LeaveReqDialog />



                                    <Tooltip title={`status`}>
                                        <span
                                            className={`cursor-pointer p-2 hover:text-blue-500`}

                                        >
                                            <HiOutlineEye className='text-xl' />



                                        </span>
                                    </Tooltip>
                                </Dropdown.Item>
                            </Dropdown>
                        </td>

                    </tr> */}
                </tbody>
            </table>
        </div >
    )
}

export default LeaveTable