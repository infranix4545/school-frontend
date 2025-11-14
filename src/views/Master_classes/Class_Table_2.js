
import React, { useEffect } from 'react'
import { Button, Checkbox, Input, InputGroup, Tooltip } from 'components/ui'
import { HiOutlineSearch, HiPencilAlt, HiPlus, HiTrash, HiX } from 'react-icons/hi'
import { create_m_classes_api, delete_fee_header_api, delete_m_classes_api, get_fee_headers_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import { GrAddCircle } from 'react-icons/gr'
import Addon from 'components/ui/InputGroup/Addon'
import { useMemo } from 'react'
import { Table } from 'components/ui'
import { useTable } from 'react-table'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import { MdDragIndicator } from 'react-icons/md'
// import { data10 } from './data'

const { Tr, Th, Td, THead, TBody } = Table

const ReactTable = ({ columns, data, board_id,
    //  onChange
}) => {

    const reorderData = (startIndex, endIndex) => {
        const newData = [...data]
        const [movedRow] = newData.splice(startIndex, 1)
        newData.splice(endIndex, 0, movedRow)
        // onChange(newData)
    }

    console.log({ columns, data });

    const table = useTable({ columns, data })

    const { getTableProps, headerGroups, prepareRow, rows } = table

    const handleDragEnd = (result) => {
        const { source, destination } = result
        if (!destination) return
        reorderData(source.index, destination.index)
    }

    return (
        <Table {...getTableProps()} className="w-full">
            <THead>
                {headerGroups.map((headerGroup) => (
                    <Tr {...headerGroup.getHeaderGroupProps()}>
                        {headerGroup.headers.map((column) => (
                            <Th {...column.getHeaderProps()}>
                                {column.render("Header")}
                            </Th>
                        ))}
                    </Tr>
                ))}
            </THead>
            {
                ((data.length > 0) && (board_id > 0)) &&
                <DragDropContext onDragEnd={handleDragEnd}>
                    <Droppable droppableId="table-body">
                        {(provided, _snapshot) => (
                            <TBody ref={provided.innerRef} {...provided.droppableProps}>
                                {rows.map((row, _index) => {
                                    prepareRow(row);
                                    console.log('========================>');
                                    console.log(row);
                                    return (
                                        <Draggable
                                            draggableId={row.original.class_serial.toString()}
                                            key={row.original.class_serial}
                                            index={row.index}
                                        >
                                            {(provided, snapshot) => {
                                                const { style } = provided.draggableProps
                                                return (
                                                    <Tr
                                                        {...row.getRowProps()}
                                                        {...provided.draggableProps}
                                                        ref={provided.innerRef}
                                                        className={snapshot.isDragging ? 'table' : ''}
                                                        style={style}
                                                    >
                                                        {row.cells.map((cell) => (
                                                            <Td {...cell.getCellProps((_, meta) => {
                                                                return { ...meta?.cell.getCellProps() }
                                                            })}>
                                                                {cell.render("Cell", {
                                                                    dragHandleProps: provided.dragHandleProps
                                                                })}
                                                            </Td>
                                                        ))}
                                                    </Tr>
                                                )
                                            }}
                                        </Draggable>
                                    )
                                })}
                                {provided.placeholder}
                            </TBody>
                        )}
                    </Droppable>
                </DragDropContext>
            }
        </Table>
    )
}

const Class_Table = ({ class_arr, setclass_arr, board_id, openDialog }) => {

    const delete_class = (el) => {
        setclass_arr(class_arr.filter((item) => {
            return item != el
        }));
    }

    const create_class = (class_name) => {
        setclass_arr([
            ...class_arr.filter((el) => {
                return el.class_name != class_name
            }),
            // res.data.response,
            {
                class_name,
                class_serial: class_arr.filter((el) => {
                    return el.class_name == class_name
                })[0].class_serial,
                board_id
            },
            {
                class_name: '',
                class_serial: class_arr.length + 1,
                board_id
            }
        ]);
    }

    const data = class_arr;

    const reorderData = (startIndex, endIndex) => {
        const newData = [...data]
        const [movedRow] = newData.splice(startIndex, 1)
        newData.splice(endIndex, 0, movedRow)
        // setData(newData)
    }

    const handleDragEnd = (result) => {
        const { source, destination } = result
        if (!destination) return
        reorderData(source.index, destination.index)
    }

    const columns = useMemo(
        () => [
            {
                id: 'dragger',
                Header: '',
                accessor: (row) => row,
                Cell: props => <span {...props.dragHandleProps}><MdDragIndicator /></span>
            },
            {
                header: '#', id: "#", accessorKey: 'class_serial',
                Cell: props => {
                    const row = props.row.original;
                    return (<span> {row.class_serial}</span>)
                }
            },
            {
                header: 'Class', id: "class", accessorKey: 'class_name',
                Cell: props => {
                    const row = props.row.original;
                    const index = class_arr.indexOf(row);
                    return (
                        <Input
                            className="w-[250px]"
                            size="sm"
                            value={row.class_name}
                            id={"index_"+index}
                            onChange={(e) => {
                                document.querySelector("#index_"+index).focus();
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
                        />
                    )
                }
            },
            {
                header: '',
                id: 'action',
                accessorKey: 'class_name',
                Cell: props => {
                    const row = props.row.original;
                    const index = class_arr.indexOf(row);
                    return (
                        <div>
                            {
                                (index == class_arr.length - 1) &&
                                <Button
                                    className="mb-1 border-0 mx-1"
                                    style={{ width: '25px', height: '25px', color: '#a2a2a2' }}
                                    onClick={() => {
                                        if (row.class_name) {
                                            create_class(row.class_name);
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
                                            delete_class(row);
                                        })
                                    }}
                                    icon={<HiTrash />}
                                />
                            }
                        </div>
                    )
                }
            },
        ],
        [class_arr]
    )

    return (
        <div>
            <ReactTable columns={columns} data={data} board_id={board_id} />
        </div>
    )
}

export default Class_Table