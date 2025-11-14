import { Button, Dialog, Input } from 'components/ui'
import React, { useState } from 'react'
import { HiPencil, HiTrash } from 'react-icons/hi'
import { update_m_boards_api } from 'services/SchoolService'
import { delete_m_boards_api } from 'services/SchoolService'
import { create_m_boards_api } from 'services/SchoolService'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import OpenNotification from 'utilities/ToastNotification'

const Create_board = ({ setimport_b_options, import_b_options, dialogIsOpen, class_number, setclass_number, onDialogClose, board_name, setboard_name, board_options, setboard_options, setboard_id }) => {

    const [selected_board, setselected_board] = useState('');

    const create_new_board = () => {
        if (board_name) {
            create_m_boards_api({ board_name }).then((res) => {
                setboard_id(res.data.response.id);
                setboard_options([
                    {
                        label: board_name,
                        value: res.data.response.id
                    },
                    ...board_options
                ]);
                setimport_b_options([
                    {
                        label: board_name,
                        value: res.data.response.id
                    },
                    ...import_b_options
                ])
                OpenNotification('success', 'Successfully added new board!');
                setboard_name('');
                onDialogClose();
            }).catch((err) => {
                console.log(err);
            })
        }
        else {
            OpenNotification('danger', 'Enter board name!');
        }
    }

    const update_board = () => {
        if (board_name) {
            update_m_boards_api({ board_name, id: selected_board }).then((res) => {
                setboard_options(board_options.map((li) => {
                    if (li.value == selected_board) {
                        return {
                            ...li,
                            label: board_name
                        }
                    }
                    else {
                        return li
                    }
                }));
                setimport_b_options(import_b_options.map((li) => {
                    if (li.value == selected_board) {
                        return {
                            ...li,
                            label: board_name
                        }
                    }
                    else {
                        return li
                    }
                }));
                OpenNotification('success', 'Successfully updated board!');
                setboard_name('');
                onDialogClose();
            }).catch((err) => {
                console.log(err);
            })
        }
        else {
            OpenNotification('danger', 'Enter board name!');
        }
    }

    const delete_m_boards = (id) => {
        delete_m_boards_api({ id }).then((res) => {
            OpenNotification('success', 'Deletion successfull!');
            setboard_options(board_options.filter((item) => {
                return item.value != id
            }))
        }).catch((err) => {
            OpenNotification('danger', 'Some error occurred')
            console.log(err);
        })
    }

    const board_list = board_options.slice(0, -1);

    return (
        <>
            <Dialog
                isOpen={dialogIsOpen}
                onClose={() => {
                    onDialogClose();
                    // setclass_number(0);
                    setboard_name('')
                }}
                onRequestClose={() => {
                    onDialogClose();
                    // setclass_number(0);
                    setboard_name('')
                }}
                width={600}
            >
                <h5 className="mb-4">Create new board</h5>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div className="mr-3" style={{ width: "250px", marginTop: "0px", }}>

                        <Input size="sm" placeholder="Type board name here.." value={board_name} onChange={(e) => {
                            setboard_name(e.target.value);
                        }} />
                        <Input type="text" disabled={class_number == -1}
                            className="mt-2" size="sm" placeholder="Number of classes.."
                            value={class_number == -1 ? '' : class_number} onChange={(e) => {
                                setclass_number(e.target.value.replace(/\D/g, ""))
                            }} />
                        <div className='w-full py-2 flex justify-end items-center gap-2'>
                            {class_number == -1 && <Button size="sm" variant="solid" color="red" onClick={() => {
                                setboard_name('');
                                setclass_number('')
                            }}>
                                Reset
                            </Button>}
                            <Button size="sm" variant="solid" onClick={() => {
                                if (class_number == -1) {
                                    update_board();
                                }
                                else {
                                    create_new_board();
                                }
                            }}>
                                {class_number == -1 ? "Update" : "Create"}
                            </Button>
                        </div>
                    </div>
                    <div className='pl-3 p-0' style={{ width: "350px", marginTop: "0px", borderLeft: "1px dashed gray", minHeight: "135px", maxHeight: "300px", overflowY: "auto" }}>

                        <table style={{ width: "100%", maxHeight: "400px", overflowY: "auto" }}>
                            <thead>
                                <tr className='border' style={{ backgroundColor: "#f9fafb" }}>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th style={{ width: "50px" }}></th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    board_list.length > 0 &&
                                    board_list.map((li, index) => {
                                        return (
                                            <tr key={index} className='border'>
                                                <td style={{ textAlign: "center" }}>{index + 1}</td>
                                                <td style={{ textAlign: "center" }}>{li.label}</td>
                                                <td >
                                                    <div className='flex items-center'>
                                                        <HiTrash className='cursor-pointer' onClick={() => {
                                                            Openconfirm_dialog('Delete', 'Do you want to delete this board?', () => {
                                                                delete_m_boards(li.value);
                                                            })
                                                        }} />
                                                        <HiPencil onClick={() => {
                                                            setboard_name(li.label);
                                                            setclass_number(-1);
                                                            setselected_board(li.value);
                                                        }} className='ml-1 cursor-pointer' />
                                                    </div>
                                                </td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
                {/*<div className="text-right mt-6">
                    <Button
                        className="ltr:mr-2 rtl:ml-2"
                        variant="plain"
                        onClick={onDialogClose}
                    >
                        Cancel
                    </Button>
                    <Button variant="solid" onClick={create_new_board}>
                        Create
                    </Button>
                            </div>*/}
            </Dialog >
        </>
    )
}

export default Create_board