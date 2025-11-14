


import React from 'react'
import { Table } from 'components/ui'
import { HiX } from 'react-icons/hi'
import { CgRemove } from 'react-icons/cg'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import { delete_st_exemptions_api } from 'services/SchoolService'

const { Tr, Th, Td, THead, TBody } = Table

const FeeexemTable = ({class_id, paid_exemptions, setpaid_exemptions, selected_exemptions, setselected_exemptions, head_arr, sethead_arr, setselected_fee_arr }) => {

    const delete_exemption = (item) => {
        delete_st_exemptions_api({ id: item.id }).then((res) => {
            console.log(res.data);
            setpaid_exemptions(
                paid_exemptions.filter((el, ind) => {
                    return el.id != item.id
                })
            );

       
            sethead_arr([{
                ...item,
                m_fees:item.m_fee,
                checked: false,
                exemp: 0
            }, ...head_arr]);
        }).catch((err) => {
            console.log(err);
        })
    }

    return (
        <div
            className='w-full overflow-auto'
            style={{ borderRadius: "5px" }}
        >
            <div className='flex items-center justify-between py-2 px-2 w-full font-bold'
                style={{
                    backgroundColor: "#F9FAFC",
                    borderBottom: "1px solid #E8E8E8",
                    borderRadius: "10px 10px 0px 0px"
                }}>
                <span>EXEMPTED FEE</span>
            </div>
            {
                paid_exemptions.length > 0 &&
                paid_exemptions.map((item, index) => {
                    return (
                        <div className='flex items-center justify-between py-1 px-2 w-full border-b'
                            style={{

                            }}>
                            <span>{item.fee_header + " (₹" + item.m_fee?.amount + ") - " + item.exemp + "%"}</span>
                            <CgRemove className="cursor-pointer" onClick={() => {
                                Openconfirm_dialog('Remove exemptions', 'Do you want to remove this exemption?', () => {
                                    delete_exemption(item);
                                })
                            }} />
                        </div>
                    )
                })

            }
        </div>
    )
}

export default FeeexemTable

