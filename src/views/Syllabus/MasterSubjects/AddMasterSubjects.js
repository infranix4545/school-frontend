import React, { useState } from 'react'
import { Button, Card, FormContainer, FormItem, Input, Table } from 'components/ui';
import { add_master_subjects, delete_master_subjects, edit_master_subjects } from 'services/SchoolService';
import { useMediaQuery } from '@mui/material';
import { HiPencilAlt, HiTrash } from 'react-icons/hi';
import Openconfirm_dialog from 'utilities/Confirm_Dialog';
const { Tr, Th, Td, THead, TBody } = Table

const AddMasterSubjects = ({ board_id, master_subjects, setmaster_subjects }) => {
    const matches = useMediaQuery('(max-width:1023px)');
    // const [master_subjects, setmaster_subjects] = useState([])
    const [subject_name, setsubject_name] = useState('');
    const [edit_data, setedit_data] = useState([])

    const add_data = () => {
        const param = {
            subject: subject_name, board_id: board_id
        }
        add_master_subjects(param).then((res) => {
            setsubject_name("")
            setmaster_subjects([...master_subjects, res?.data?.data]);

        }).catch((err) => {
            console.error(err);
        })
    }
    const edit_subject = () => {
        const param = {
            subject_id: edit_data?.id, new_subject: subject_name, board_id: board_id
        }
        edit_master_subjects(param).then((res) => {
            setedit_data(null)
            setsubject_name("")
            setmaster_subjects((prevSubjects) =>
                prevSubjects.map((el) =>
                    el.id === edit_data?.id ? res?.data?.data : el
                )
            );
        }).catch((err) => {
            console.error(err);
        })
    }



    return (
        <div>
            <div className='grid grid-cols-12 lg:grid-cols-12 xl:grid-cols-12   ' >
                <div className='pl-1  lg:col-span-4 xl:col-span-4 col-span-12 px-4' style={matches ? { borderRight: '1px dashed  #e5e7eb' } : { borderRight: '1px dashed  #e5e7eb' }} >
                    <div className='pt-4 pl-2 w-full xl:mx-auto'>
                        <Card bodyStyle={{
                            padding: "5px 15px 0px 15px"
                        }}>
                            <FormContainer className="px-auto">
                                <FormItem
                                    className="mt-2 whitespace-nowrap "
                                    style={{ margin: '0px' }}
                                    label="Subject"
                                >
                                    <Input size="sm" id="subject_input" value={subject_name}
                                        placeholder="Subject Name.."
                                        onChange={(e) => {
                                            setsubject_name(e.target.value)
                                        }}
                                    />
                                </FormItem>
                            </FormContainer>
                            <div className='flex justify-end items-end mb-2'>

                                {edit_data?.id ? <Button onClick={edit_subject} size="sm" variant="solid" >
                                    Update
                                </Button> : <Button onClick={add_data} size="sm" variant="solid" >
                                    Save
                                </Button>}
                            </div>
                        </Card>
                    </div>
                </div>
                <div className='pt-4 xl:col-span-8  lg:col-span-8 col-span-12 xl:px-16 pl-0' style={matches ? { borderLeft: '1px dashed  #e5e7eb' } : { borderLeft: '1px dashed  #e5e7eb' }}>
                    <div style={{ maxHeight: "500px", overflowY: "auto" }} >
                        <Table compact>
                            <THead>
                                <Tr>
                                    <Th>#</Th>
                                    <Th>Subject</Th>
                                    <Th>Action</Th>
                                </Tr>
                            </THead>
                            <TBody >
                                {master_subjects?.map((item, index) => {
                                    return (
                                        <Tr className='mx-4'>
                                            <Td>{index + 1}</Td>
                                            <Td>
                                                <div style={{ position: "relative" }}>
                                                    {item.subject}
                                                </div>
                                            </Td>
                                            <Td style={{ margin: '0px', padding: '0px' }}><Button
                                                className="mb-1 border-0 mx-1 "
                                                style={{ width: '25px', height: '25px', color: '#a2a2a2' }}
                                                icon={<HiPencilAlt
                                                    onClick={() => {
                                                        setedit_data(item)
                                                        setsubject_name(item?.subject)
                                                    }
                                                    }
                                                />}
                                            />
                                                <Button
                                                    className="mb-1 border-0 mx-1"
                                                    style={{ width: '25px', height: '25px', color: '#a2a2a2' }}
                                                    onClick={() => {
                                                        Openconfirm_dialog('Delete', 'Do you want to delete this Subject?', () => {
                                                            delete_master_subjects({ subject_id: item?.id })
                                                                .then((res) => {
                                                                    setmaster_subjects((prevSubjects) =>
                                                                        prevSubjects.filter((el) => el.id !== item.id)
                                                                    );
                                                                })
                                                                .catch((err) => {
                                                                    console.error(err);
                                                                });
                                                        });
                                                    }}

                                                    icon={<HiTrash />}
                                                />
                                            </Td>

                                        </Tr>
                                    )
                                })}
                            </TBody>
                        </Table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddMasterSubjects