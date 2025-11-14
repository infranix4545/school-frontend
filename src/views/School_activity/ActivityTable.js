import React, { useState, useEffect } from 'react'

import { Button, Dropdown, Input, InputGroup, Tooltip } from 'components/ui'
import { HiCheck, HiOutlineDotsVertical, HiOutlineEye, HiOutlineEyeOff, HiOutlinePencilAlt, HiOutlineSearch, HiOutlineTrash, HiX } from 'react-icons/hi'
import { GrSend } from 'react-icons/gr'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { useTranslation } from 'react-i18next'
import DocumentDialog from './DocumentDialog'
const ActivityTable = ({ handleDeletedFiles, }) => {
    const lngselector = useSelector((state) => state.theme.locale)
    const navigate = useNavigate()
    const { t } = useTranslation()
    const [finallang, setFinallang] = useState(null);
    const base_lang = useSelector((state) => state?.base?.common?.base_lang);

    const locale = useSelector((state) => state.theme.locale)

    useEffect(() => {
        const interval = setTimeout(() => {
            try {
                const data = localStorage.getItem('admin');
                if (data) {
                    const localdata = JSON.parse(data);
                    if (localdata?.invice) {
                        const conlang = JSON.parse(localdata.invice);
                        const initialFinallang = conlang?.languges?.Languges || [];

                        setFinallang(initialFinallang);
                    }
                }
            } catch (error) {
                console.error("Error parsing JSON from localStorage", error);
                setFinallang([]); // Set to an empty array or handle the error as needed
            }
        }, 300); // Correctly pass the delay value

        return () => {
            clearTimeout(interval); // Properly clear the timeout
        };
    }, [locale]); // Dependency

    return (
        <>
            <div className='flex flex-col'>
                {/* <div className=' mx-2  flex justify-between'> 
            <div>  </div>
                <div>
                    <InputGroup className="mb-2">
                        <Input placeholder="search here" />
                        <Button icon={<HiOutlineSearch className="text-xl" />} />
                    </InputGroup>
                </div>
                 </div> */}

                <div className="table-wrp block max-h-[200px] overflow-auto border mx-2 ">
                    <table className="w-full">
                        <thead className="  border sticky -top-1 text-black" style={{ backgroundColor: "#f9fafb", zIndex: "10" }} >
                            <tr >

                                <th scope="col" className="pl-3 text-[12px] font-semibold  px-2 py-[5px] text-left">
                                    {"TITLE"}
                                    {/* {t("Table.Company_Reg")} */}
                                </th>
                                <th scope="col" className="text-[12px] font-semibold  px-2 py-[5px] text-left">
                                    {"DATES"}
                                    {/* {t("Table.Company_Name")} */}
                                </th>
                                <th scope="col" className="text-[12px] font-semibold  px-2 py-[5px] text-left">
                                    {"ACTION"}
                                </th>


                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 ">

                            <tr className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100">


                                <td className="pl-3 font-normal  px-2 py-[6px] text-left">
                                    <DocumentDialog title={"Lorem Ipsum"} handleDeletedFiles={handleDeletedFiles} />
                                </td>
                                <td className="font-normal  px-2 py-[6px] text-left">
                                    <DocumentDialog title={"Lorem Ipsum"} handleDeletedFiles={handleDeletedFiles} />
                                </td>
                                <td className="font-normal  px-2 py-[6px] text-left">

                                    <Tooltip title={"Delete"}>
                                        <span
                                            className={`cursor-pointer  hover:text-red-500 border p-[1px]`}

                                        >

                                            <HiOutlineTrash className='text-lg' />
                                        </span>
                                    </Tooltip>
                                    <Tooltip title={"Edit"}>
                                        <span
                                            className={`ml-1 cursor-pointer  hover:text-blue-500 border p-[1px]`}

                                        >
                                            <HiOutlinePencilAlt className='text-lg' />
                                        </span>


                                    </Tooltip>


                                </td>


                            </tr>
                        </tbody>
                    </table>
                </div >


            </div>


        </>

    )
}

export default ActivityTable