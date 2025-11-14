
import React, { useEffect } from 'react'
import { Button, Table } from 'components/ui'
import { HiPencilAlt, HiTrash, HiX } from 'react-icons/hi'
import { delete_fee_header_api, get_fee_headers_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'

const { Tr, Th, Td, THead, TBody } = Table

const FeeHeadTable = ({ header_arr, setheader_arr, update_data, setupdate_data }) => {

    const delete_header = (id) => {
        delete_fee_header_api({ id }).then((res) => {
            OpenNotification('success', 'Deletion successfull!');
            setheader_arr(header_arr.filter((item) => {
                return item.id != id
            }))
        }).catch((err) => {
            OpenNotification('danger', 'Some error occurred')
            console.log(err);
        })
    }



    return (
        <div >
            <Table compact>
                <THead>
                    <Tr>
                        <Th>id</Th>
                        <Th>Fee Head</Th>
                        <Th>Class</Th>
                        <Th>Session</Th>
                        <Th>Action</Th>
                    </Tr>
                </THead>
                <TBody>
                    {
                        header_arr.length > 0 &&
                        header_arr.map((item, index) => {
                            return (
                                <Tr>
                                    <Td>{index + 1}</Td>
                                    <Td>
                                        <div style={{ position: "relative" }}>
                                            {item.extra_fee && <div style={{
                                                position: "absolute", backgroundColor: "rgb(99 102 241/var(--tw-bg-opacity))",
                                                height: "6px", width: "6px", borderRadius: "50%", left: "-12px", top: "8px"
                                            }}></div>}
                                            {item.fee_header}
                                        </div>
                                    </Td>
                                    <Td>{item.class_names}</Td>
                                    <Td>{item.session}</Td>
                                    <Td style={{ margin: '0px', padding: '0px' }}><Button
                                        className="mb-1 border-0 mx-1 "
                                        style={{ width: '25px', height: '25px', color: '#a2a2a2' }}
                                        icon={<HiPencilAlt
                                            onClick={() => {
                                                console.log(item);
                                                // console.log(item.classes.split(",").map((item) => {
                                                //     return item.replace(/\s/g, '');
                                                // }));
                                                setupdate_data(item)
                                            }
                                            }
                                        />}
                                    />
                                        <Button
                                            className="mb-1 border-0 mx-1"
                                            style={{ width: '25px', height: '25px', color: '#a2a2a2' }}
                                            onClick={() => {
                                                Openconfirm_dialog('Delete', 'Do you want to delete this header?', () => {
                                                    delete_header(item.id);
                                                })
                                            }}
                                            icon={<HiTrash />}
                                        />
                                    </Td>
                                </Tr>
                            )
                        })
                    }
                </TBody>
            </Table>
        </div>
    )
}

export default FeeHeadTable