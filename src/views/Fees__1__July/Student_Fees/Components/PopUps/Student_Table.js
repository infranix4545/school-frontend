import React, { useEffect, useCallback, useMemo, useState } from 'react'
import { Badge, Button, Dropdown, Input, Notification, toast, Tooltip } from 'components/ui'
import { DataTable } from 'components/shared'
import { HiOutlineDotsVertical, HiOutlineEye, HiOutlineEyeOff, HiOutlinePencilAlt, HiOutlineTrash } from 'react-icons/hi'
import NumberFormat from 'react-number-format'
import { useDispatch, useSelector } from 'react-redux'
// import { getOrders, setOrderList, setTableData, updateJobName } from '.../../store/dataSlice'
// import { setSelectedRows, addRowItem, removeRowItem, setDeleteMode, setSelectedRow, setstatus } from '.../../store/stateSlice'
import useThemeClass from 'utils/hooks/useThemeClass'
import { useNavigate } from 'react-router-dom'
import cloneDeep from 'lodash/cloneDeep'
import dayjs from 'dayjs'
// import { apigetJobData, apiupdateJobName } from 'services/SalesService'
import axios from 'axios'
import { BASE_URL } from 'constants/api.constant'
import { TbSend } from 'react-icons/tb'
import { getStudents, setTableData } from '../../store/dataSlice'
import { delete_students } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import { setstudentList_fee_profile } from '../../store/dataSlice'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import { addRowItem, removeRowItem, setSelectedRows } from '../../store/stateSlice'


const orderStatusColor = {
    0: { label: 'Paid', dotClass: 'bg-emerald-500', textClass: 'text-emerald-500' },
    1: { label: 'Pending', dotClass: 'bg-amber-500', textClass: 'text-amber-500' },
    2: { label: 'Failed', dotClass: 'bg-red-500', textClass: 'text-red-500' },
}



const StudentColumn = (props) => {
    // let id = props.id
    const { textTheme } = useThemeClass()
    const navigate = useNavigate()
    // console.log({row});

    // const onView = useCallback(() => {
    // 	navigate(`/app/sales/order-details/${id}`);
    // }, [navigate, row])
    // parseInt(props.id) ? parseInt(props.id) + 1 : "";
    return (
        <span
            className={`cursor-pointer select-none font-semibold hover:${textTheme}`}
        // onClick={onView}
        >
            #{props.id}
        </span>
    )
}

const ActionColumn = ({ row }) => {
    const { textTheme } = useThemeClass();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const data = useSelector((state) => state.studentList_fee_profile.data.studentList_fee_profile);
    const tableData = useSelector((state) => state.studentList_fee_profile.data.tableData);

    return (
        <div className="flex justify-center text-lg">
            <Dropdown renderTitle={<HiOutlineDotsVertical className='cursor-pointer' />} placement="middle-end-bottom" title="Hover" trigger="hover">
                <Dropdown.Item eventKey="a" >
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <Tooltip title={"Edit"}>
                            <span
                                className={`cursor-pointer p-2 hover:${textTheme}`}
                                onClick={() => {
                                    navigate("/student-registration", {
                                        state: row
                                    })
                                }}
                            >
                                <HiOutlinePencilAlt />
                            </span>
                        </Tooltip>
                        <Tooltip title={"Delete"}>
                            <span
                                className={`cursor-pointer p-2 hover:${textTheme}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    Openconfirm_dialog('Delete Student', 'Do you want to delete this student', () => {
                                        delete_students({ students: [row.reg_no] }).then((res) => {
                                            console.log(res);
                                            OpenNotification('success', 'Successfully deleted student');
                                            dispatch(setstudentList_fee_profile(data.filter((item) => {
                                                return item != row;
                                            })))
                                            dispatch(setTableData({
                                                ...tableData,
                                                total: tableData.total - 1
                                            }))
                                        }).catch((err) => {
                                            console.log(err);
                                        })
                                    })
                                }}
                            >
                                <HiOutlineTrash />
                            </span>
                        </Tooltip>
                        <Tooltip title={row.status == 1 ? "Disabled" : "Activated"}>
                            <span
                                className={`cursor-pointer p-2 hover:${textTheme}`}
                            >
                                {row.status == 1 ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                            </span>
                        </Tooltip>
                        <Tooltip title={"Send Notification"}>
                            <span
                                className={`cursor-pointer p-2 hover:${textTheme}`}
                            >
                                <TbSend />
                            </span>
                        </Tooltip>
                    </div>
                </Dropdown.Item>
            </Dropdown>
        </div >
    )
}

const StudentTable = () => {
    const data = useSelector((state) => state.studentList_fee_profile.data.studentList_fee_profile);
    const { pageIndex, pageSize, sort, query, total } = useSelector((state) => state.studentList_fee_profile.data.tableData);
    const dispatch = useDispatch();

    const fetch_student_list = () => {
        dispatch(getStudents({
            pageIndex, pageSize: 20, sort, query
        }));
        // console.log(data);
    }

    const tableData = useMemo(() =>
        ({ pageIndex, pageSize, sort, query, total }),
        [pageIndex, pageSize, sort, query, total])

    useEffect(() => {
        fetch_student_list();
    }, [dispatch, pageIndex, pageSize, sort]);

    const columns = React.useMemo(() => [
        {
            Header: 'Reg No.',
            accessor: 'reg_no',
            sortable: false,
            Cell: props => {
                const row = props.row.original
                return (
                    <div className='flex items-center justify-center'>
                        <span>{row.st_id}</span>
                    </div>
                )
            },
        },
        {
            Header: "Name",
            accessor: "name",
            sortable: true,
            Cell: props => {
                const row = props.row.original
                return (
                    <div className='flex items-center justify-center'>
                        <span>{row.name}</span>
                    </div>
                )
            },
        },
        {
            Header: 'Class/Section',
            accessor: 'class',
            sortable: true,
            Cell: props => {
                const row = props.row.original
                return (
                    <div className='flex items-center justify-center'>
                        <span>{row.promotion_table.class_name}</span>
                    </div>
                )
            },
        },
        {
            Header: 'Father Name',
            accessor: 'gender',
            sortable: true,
            Cell: props => {
                const { gender } = props.row.original
                return (
                    <div className="flex items-center justify-center">
                        <span>
                            {gender}
                        </span>
                    </div>
                )
            },
        }
    ], [])



    return (

        data.length > 0 &&
        <DataTable
            columns={columns}
            data={data}
        />

    )
}

export default StudentTable