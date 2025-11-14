
import React, { useEffect } from 'react'
import { Button, Table } from 'components/ui'
import { HiPencilAlt, HiTrash, HiX } from 'react-icons/hi'
import { delete_fee_header_api, delete_m_subjects_api, get_fee_headers_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'

const { Tr, Th, Td, THead, TBody } = Table

const FeeHeadTable = ({ setcheckboxList, setsubject_name, subject_arr, setsubject_arr, update_data, setupdate_data, class_arr }) => {

    const delete_subject = (id) => {
        delete_m_subjects_api({ id }).then((res) => {
            OpenNotification('success', 'Deletion successfull!');
            setsubject_arr(subject_arr.filter((item) => {
                return item.id != id
            }))
            setupdate_data('');
            setcheckboxList([]);
            setsubject_name('');
        }).catch((err) => {
            OpenNotification('danger', 'Some error occurred')
            console.log(err);
        })
    }


    const sorted_subject_arr = [...subject_arr].sort((a, b) => a.subject.localeCompare(b.subject));
    return (
        <div style={{ maxHeight: "500px", overflowY: "auto" }} >
            <Table compact>
                <THead>
                    <Tr>
                        <Th>#</Th>
                        <Th>Subject</Th>
                        <Th>Classes</Th>
                        <Th>Action</Th>
                    </Tr>
                </THead>
                <TBody>
                    {
                        sorted_subject_arr.length > 0 &&
                        sorted_subject_arr.map((item, index) => {
                            const class_names = class_arr?.filter((el) => { return item.classes.split(',').includes(JSON.stringify(el.id)) }).map((el) => { return el.class_name }).toString();
                            return (
                                <Tr>
                                    <Td>{index + 1}</Td>
                                    <Td>
                                        <div style={{ position: "relative" }}>
                                            {item.subject}
                                        </div>
                                    </Td>
                                    <Td>{class_names}</Td>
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
                                                    delete_subject(item.id);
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