
import React, { useEffect } from 'react'
import { Button, Table } from 'components/ui'
import { HiPencilAlt, HiTrash, HiX } from 'react-icons/hi'
import { delete_fee_header_api, delete_m_chapters_api, delete_m_topics_api, get_fee_headers_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'

const { Tr, Th, Td, THead, TBody } = Table

const ChapterTable = ({ setinsert_values, insert_data, topics_check_arr, settopics_check_arr, topics_arr, settopics_arr, board_id, header_arr, setheader_arr, update_data, setupdate_data }) => {

    const delete_topic = (id) => {
        delete_m_topics_api({ id }).then((res) => {
            OpenNotification('success', 'Deletion successfull!');
            settopics_arr(topics_arr.filter((item) => {
                return item.id != id
            }));
            settopics_check_arr(topics_check_arr.filter((item) => {
                return item.id != id
            }));
            setupdate_data('');
            setinsert_values(insert_data);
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
                        <Th>Topic</Th>
                        <Th>Chapter</Th>
                        <Th>Subject</Th>
                        <Th>Class</Th>
                        <Th></Th>
                    </Tr>
                </THead>
                <TBody>
                    {
                        (topics_arr.length > 0 && board_id) &&
                        topics_arr.map((item, index) => {
                            const chapter_data = item.m_chapters_table;
                            const class_data = chapter_data.m_class;
                            const subject_data = chapter_data.m_subject_table
                            return (
                                <Tr>
                                    <Td>{index + 1}</Td>
                                    <Td>
                                        <div style={{ position: "relative" }}>
                                            {item.topic}
                                        </div>
                                    </Td>
                                    <Td>{chapter_data?.chapter_name}</Td>
                                    <Td>{subject_data?.subject}</Td>
                                    <Td>{class_data?.class_name}</Td>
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
                                                Openconfirm_dialog('Delete', 'Do you want to delete this topic?', () => {
                                                    delete_topic(item.id);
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