import { Checkbox, Table } from 'components/ui'
import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getStudents } from '../store/dataSlice';
const { Tr, Th, Td, THead, TBody } = Table

const Staff_table = ({ data, text, staff_type, department, setreg_no, onDialogClose, local_data, setlocal_data, save_students
    //  get_student_fee_func
}) => {

    const user_ids = local_data.length > 0 ? local_data.map((el) => {
        return el.p_id
    }) : [];

    // console.log({ data });

    return (
        <div className='w-full border' style={{ height: '337px', marginTop: "10px", overflowY: 'auto' }}>
            <Table className="">
                <THead >
                    <Tr >
                        <Th style={{ textAlign: "center" }}><Checkbox
                            checked={local_data.length == data.length}
                            onClick={() => {
                                if (local_data.length == data.length) {
                                    setlocal_data([]);
                                }
                                else {
                                    setlocal_data(data.map((el) => {
                                        return {
                                            p_id: el.id,
                                            fcm_id: el.fcm_id
                                        }
                                    }));
                                }
                            }}
                        /></Th>
                        <Th style={{ textAlign: "center" }} > Name</Th>
                        <Th style={{ textAlign: "center" }}> Father Name</Th>

                    </Tr>
                </THead>
                <TBody >
                    {
                        data && data.length > 0 &&
                        data.map((row, index) => {
                            const p_id = row.id;
                            return (
                                <Tr key={index} style={{ cursor: 'pointer' }} >
                                    <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>
                                        <Checkbox
                                            checked={user_ids.includes(p_id)}
                                            onClick={() => {
                                                if (user_ids.includes(p_id)) {
                                                    setlocal_data(local_data.filter((li) => { return li.p_id != p_id }));
                                                }
                                                else {
                                                    setlocal_data([...local_data,
                                                    {
                                                        p_id,
                                                        fcm_id: row.fcm_id
                                                    }]);
                                                }
                                            }}
                                        />
                                    </Td>
                                    <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>
                                        {row.name}</Td>
                                    <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>
                                        {row.father_name}</Td>
                                </Tr>
                            )
                        })

                    }
                </TBody>
            </Table>


        </div>
    )
}

export default Staff_table