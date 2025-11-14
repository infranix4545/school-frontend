
import React, { useEffect } from 'react'
import { Button, Table } from 'components/ui'
import { HiPencilAlt, HiTrash, HiX } from 'react-icons/hi'
import { delete_fee_header_api, delete_m_chapters_api, get_fee_headers_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'

const { Tr, Th, Td, THead, TBody } = Table

const ChapterTable = ({ setinsert_values, insert_data, chapters_check_arr, setchapters_check_arr, board_id, chapters_arr, setchapters_arr, update_data, setupdate_data, class_arr }) => {

    const delete_chapter = (id) => {
        delete_m_chapters_api({ id }).then((res) => {
            OpenNotification('success', 'Deletion successfull!');
            setchapters_arr(chapters_arr.filter((item) => {
                return item.id != id
            }));
            setchapters_check_arr(chapters_check_arr.filter((item) => {
                return item.id != id
            }))
            setinsert_values(insert_data);
            setupdate_data('')
        }).catch((err) => {
            OpenNotification('danger', 'Some error occurred')
            console.log(err);
        })
    }



    return (
        <div style={{ maxHeight: "500px", overflowY: "auto" }} >
            <Table compact>
                <THead>
                    <Tr>
                        <Th>id</Th>
                        <Th>Chapter</Th>
                        <Th>Subject</Th>
                        <Th>Class</Th>
                        <Th>Action</Th>
                    </Tr>
                </THead>
                <TBody>
                    {
                        (chapters_arr.length > 0 && board_id) &&
                        chapters_arr.map((item, index) => {
                            // const class_name = class_arr?.filter((el) => { return item.class_id == el.id }).map((el) => { return el.class_name });
                            // const subject_name = subject_arr?.filter((el) => { return item.class_id == el.id }).map((el) => { return el.class_name });

                            return (
                                <Tr>
                                    <Td>{index + 1}</Td>
                                    <Td>
                                        <div style={{ position: "relative" }}>
                                            {item.extra_fee && <div style={{
                                                position: "absolute", backgroundColor: "rgb(99 102 241/var(--tw-bg-opacity))",
                                                height: "6px", width: "6px", borderRadius: "50%", left: "-12px", top: "8px"
                                            }}></div>}
                                            {item.chapter_name}
                                        </div>
                                    </Td>
                                    <Td>{item.m_subject_table.subject}</Td>
                                    <Td>{item.m_class.class_name}</Td>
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
                                                Openconfirm_dialog('Delete', 'Do you want to delete this chapter?', () => {
                                                    delete_chapter(item.id);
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

export default ChapterTable