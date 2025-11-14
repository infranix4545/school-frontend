
import React, { useEffect } from 'react'
import { Button, Checkbox, Input, InputGroup, Table, Tooltip } from 'components/ui'
import { HiOutlineSearch, HiPencilAlt, HiPlus, HiTrash, HiX } from 'react-icons/hi'
import { create_m_classes_api, delete_fee_header_api, delete_m_classes_api, get_fee_headers_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import { GrAddCircle } from 'react-icons/gr'
import Addon from 'components/ui/InputGroup/Addon'
import { Droppable, Draggable, DragDropContext } from 'react-beautiful-dnd';

const { Tr, Th, Td, THead, TBody } = Table

const Class_Table = ({ class_arr, setclass_arr, board_id, openDialog,stored_classes }) => {

    const delete_class = (item) => {
        // setclass_arr();

        const deleted_c_arr = class_arr.filter((el) => {
            return item != el
        });
        const pre_primary_classes = deleted_c_arr.filter((li) => {
            return li.class_serial < 1
        });
        const pre_primary_c_num = pre_primary_classes.length;
        const non_pre_primary_classes = deleted_c_arr.filter((li) => {
            return li.class_serial >= 1
        }).length;

        const n_c_arr = deleted_c_arr.map((el, id) => {
            const checked_key = el.class_serial >= 1 ? { class_serial: parseFloat(parseFloat(((pre_primary_classes[pre_primary_c_num - 1]?.class_serial) || 0) + (0.1)).toFixed(1)) } : { class_serial: non_pre_primary_classes + 1 };
            const unchecked_cond = el.class_serial == 1 ? 1 : (el.class_serial > item.class_serial) ? parseInt(el.class_serial) - 1 : el.class_serial;
            const checked_cond = el.class_serial < 1 ? (el.class_serial > item.class_serial) ? parseFloat(parseFloat(el.class_serial) - 0.1).toFixed(1) : el.class_serial : el.class_serial;
            // const unchecked_cond = el.class_serial > 1 ? parseInt(el.class_serial) - 1 : el.class_serial == 1 ? 1 : el.class_serial;


            return {
                ...el,
                class_serial: (item.class_serial >= 1) ? unchecked_cond : checked_cond
            };
        });
        n_c_arr.sort(function (a, b) {
            return a.class_serial - b.class_serial;
        })
        setclass_arr(n_c_arr);
    }

    const create_class = (class_name) => {
        // create_m_classes_api({ class_name, board_id }).then((res) => {
        //     OpenNotification('success', 'Class created successfully!');

        const non_pre_primary_classes = class_arr.filter((li) => {
            return li.class_serial >= 1
        }).length;

        // const already_Exists_arr = class_arr.filter((el) => {
        //     return el.class_name == class_name
        // })
        // if (already_Exists_arr.length > 0) {
        // }
        // else {
        setclass_arr([
            ...class_arr,
            // .filter((el) => {
            //     return el.class_name != class_name
            // }),
            // res.data.response,
            // {
            //     class_name,
            //     class_serial: already_Exists_arr[0].class_serial,
            //     board_id
            // },
            {
                class_name: '',
                class_serial: non_pre_primary_classes + 1,
                board_id
            }
        ]);
        // }
        // }).catch((err) => {
        //     OpenNotification('danger', 'Some error occurred')
        //     console.log(err);
        // })
    }

    function enterKeyPressed(event) {
        // console.log(event);
        if (event.charCode == 13) {
            console.log("Enter key is pressed");
            // get_student_fee_func(reg_no);
            create_class();
            return true;
        } else {
            return false;
        }
    }

    const handleDragEnd = (e) => {
        console.log(e);

        const destination_serial = class_arr.filter((li, index) => {
            return index == e.destination.index;
        })[0].class_serial;
        const source_serial = parseFloat(e.draggableId);
        const swaped_arr = class_arr.map((li, index) => {
            if (index == e.destination.index) {
                return {
                    ...li,
                    class_serial: source_serial
                }
            }
            if (index == e.source.index) {
                return {
                    ...li,
                    class_serial: destination_serial
                }
            }
            else {
                return li
            }
        });
        console.log(swaped_arr);
        swaped_arr.sort(function (a, b) {
            return a.class_serial - b.class_serial;
        })
        setclass_arr(swaped_arr);
    }

    return (
        <>
            <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="table">
                    {(provided) => (
                        <div {...provided.droppableProps} ref={provided.innerRef}>
                            <Table style={{minHeight:"40px"}} compact>
                                <THead>
                                    <Tr>
                                        <Th style={{ width: "70px" }}>Id</Th>
                                        <Th>Class</Th>
                                        <Th style={{ width: "120px" }}> </Th>
                                    </Tr>
                                </THead>
                                <TBody>
                                    {
                                        (class_arr.length > 0 && board_id > 0) &&
                                        class_arr.map((item, index) => {
                                            return (
                                                <Draggable
                                                    key={item.class_serial}
                                                    draggableId={JSON.stringify(item.class_serial)}
                                                    index={index}
                                                >
                                                    {(provided) => (
                                                        <Tr
                                                            ref={provided.innerRef}
                                                            {...provided.draggableProps}
                                                            {...provided.dragHandleProps}
                                                        >
                                                            <Td>{item.class_serial}</Td>
                                                            <Td>
                                                                <InputGroup size="sm">
                                                                    <Input
                                                                        className="w-[250px]"
                                                                        size="sm"
                                                                        value={item.class_name}
                                                                        onChange={(e) => {
                                                                            setclass_arr(class_arr.map((li, id) => {
                                                                                if (index == id) {
                                                                                    return {
                                                                                        ...li,
                                                                                        class_name: e.target.value
                                                                                    }
                                                                                }
                                                                                else {
                                                                                    return li;
                                                                                }
                                                                            }))
                                                                        }}
                                                                        onKeyPress={enterKeyPressed}
                                                                        autoFocus={class_arr.length < 10}
                                                                    />
                                                                    <Addon>
                                                                        <Tooltip title="Pre-primary Class">
                                                                            <Checkbox checked={item.class_serial < 1} onChange={() => {
                                                                                if (item.class_name) {
                                                                                // setextra_fee_flag(extra_fee_flag ? false : true);
                                                                                const pre_primary_classes = class_arr.filter((li) => {
                                                                                    return li.class_serial < 1
                                                                                });
                                                                                const pre_primary_c_num = pre_primary_classes.length;
                                                                                const non_pre_primary_classes = class_arr.filter((li) => {
                                                                                    return li.class_serial >= 1
                                                                                }).length;

                                                                                const n_c_arr = class_arr.map((el, id) => {
                                                                                    const checked_key = el.class_serial >= 1 ? { class_serial: parseFloat(parseFloat((parseFloat(pre_primary_classes[pre_primary_c_num - 1]?.class_serial) || 0) + (0.1)).toFixed(1)) } : { class_serial: non_pre_primary_classes + 1 };
                                                                                    const unchecked_cond = el.class_serial == 1 ? 1 : (el.class_serial > item.class_serial) ? parseInt(el.class_serial) - 1 : el.class_serial;
                                                                                    const checked_cond = el.class_serial < 1 ? ((el.class_serial > item.class_serial) ? parseFloat(parseFloat(el.class_serial) - 0.1).toFixed(1)  : el.class_serial) : el.class_serial;
                                                                                    // const unchecked_cond = el.class_serial > 1 ? parseInt(el.class_serial) - 1 : el.class_serial == 1 ? 1 : el.class_serial;

                                                                                    console.log({ checked_key, c_s: el.class_serial, p_cs: pre_primary_classes[pre_primary_c_num - 1]?.class_serial });
                                                                                    if (id == index) {
                                                                                        return {
                                                                                            ...el,
                                                                                            ...checked_key
                                                                                        };
                                                                                    }
                                                                                    else {
                                                                                        return {
                                                                                            ...el,
                                                                                            class_serial: (item.class_serial >= 1) ? unchecked_cond : checked_cond
                                                                                        };
                                                                                    }
                                                                                });
                                                                                n_c_arr.sort(function (a, b) {
                                                                                    return a.class_serial - b.class_serial;
                                                                                })
                                                                                console.log(n_c_arr);
                                                                                setclass_arr(n_c_arr);
                                                                            }
                                                                            else{
                                                                                OpenNotification('danger', 'Enter class name first!');
                                                                            }
                                                                            }} />
                                                                        </Tooltip>
                                                                    </Addon>
                                                                </InputGroup>
                                                            </Td>
                                                            <Td style={{ margin: '0px', padding: '0px' }}>
                                                                {
                                                                    (index == class_arr.length - 1) &&
                                                                    <Button
                                                                        className="mb-1 border-0 mx-1"
                                                                        style={{ width: '25px', height: '25px', color: '#a2a2a2' }}
                                                                        onClick={() => {
                                                                            if (item.class_name) {
                                                                                create_class(item.class_name);
                                                                            }
                                                                            else {
                                                                                OpenNotification('danger', 'Enter class name first!');
                                                                            }
                                                                        }}
                                                                        icon={<HiPlus />}
                                                                    />
                                                                }
                                                                {
                                                                    !(index == class_arr.length - 1) &&
                                                                    <Button
                                                                        className="mb-1 border-0 mx-1"
                                                                        style={{ width: '25px', height: '25px', color: '#a2a2a2' }}
                                                                        onClick={() => {
                                                                            Openconfirm_dialog('Delete', 'Do you want to delete this class?', () => {
                                                                                delete_class(item);
                                                                            })
                                                                        }}
                                                                        icon={<HiTrash />}
                                                                    />
                                                                }
                                                            </Td>
                                                        </Tr>
                                                    )}
                                                </Draggable>
                                            )
                                        })
                                    }
                                </TBody>
                            </Table>
                        </div>
                    )}
                </Droppable>
            </DragDropContext>
            {
                !(stored_classes.length > 0 && board_id > 0) &&
                <div className='flex items-center justify-center w-full h-[200px] flex-wrap'>
                    <span style={{ fontSize: "30px", fontWeight: 600, width: "100%", textAlign: "center" }}>
                        Create a new board!
                    </span>
                    <Button variant="solid" className="mt-[-100px]" onClick={openDialog}>Click here!</Button>
                </div>
            }

        </>
    )
}

export default Class_Table