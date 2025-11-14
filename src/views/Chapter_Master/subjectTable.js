


// import React, { useMemo, useCallback, useEffect, useState } from 'react'
// import { Table, Spinner } from 'components/ui'
// import { useTable, useExpanded } from 'react-table'
// import { dataWithSubRows, captertable } from './data'
// import { HiOutlineTrash, HiOutlinePencilAlt, HiOutlineMinus, HiOutlinePlus } from 'react-icons/hi'
// import ChapterTable from './chapterTable'

// import NewTopicPop from './newTopicPop'
// import { delete_subject_api, get_subjects_api } from 'services/SchoolService'
// import AddSubjectModel from './addSubjectModel'
// import OpenNotification from 'utilities/ToastNotification'
// import Openconfirm_dialog from 'utilities/Confirm_Dialog'
// import { useDispatch, useSelector } from 'react-redux'
// import { setSubjects } from 'store/base/subjectSlice'
// import { useLocation } from 'react-router-dom'
// import { check_permission, DELETE, EDIT, getPermissionsByPath } from 'constants/app.constant'

// const { Tr, Th, Td, THead, TBody } = Table



// function ReactTable({ columns: userColumns, data, renderRowSubComponent }) {
//     const {
//         getTableProps,
//         getTableBodyProps,
//         headerGroups,
//         rows,
//         prepareRow,
//         visibleColumns,
//     } = useTable(
//         {
//             columns: userColumns,
//             data
//         },
//         useExpanded // We can useExpanded to track the expanded state
//         // for sub components too!
//     )



//     return (

//         <Table {...getTableProps()}>
//             <THead>
//                 {headerGroups.map(headerGroup => (
//                     <Tr {...headerGroup.getHeaderGroupProps()}>
//                         {headerGroup.headers.map(column => (
//                             <Th style={{ padding: '10px 0px', fontWeight: "bold", fontSize: '14px' }} {...column.getHeaderProps()}>{column.render('Header')}</Th>
//                         ))}

//                     </Tr>
//                 ))}
//             </THead>
//             <TBody {...getTableBodyProps()} >
//                 {rows.map((row, i) => {
//                     prepareRow(row)
//                     const rowProps = row.getRowProps()
//                     return (
//                         <React.Fragment key={rowProps.key}>
//                             <Tr {...rowProps} style={{ backgroundColor: '#f5f0ff' }}>
//                                 {row.cells.map((cell, index) => {
//                                     return (
//                                         // <p>{index}</p>
//                                         <Td style={index == 0 ? { width: '60px', padding: '10px 0px', fontWeight: 600, fontSize: '12px', } : { padding: '10px 0px', fontWeight: 600, fontSize: '12px', }} {...cell.getCellProps()}>{cell.render('Cell')}</Td>
//                                     )
//                                 })}
//                             </Tr>
//                             {
//                                 row.isExpanded &&
//                                 renderRowSubComponent({ row, rowProps, visibleColumns })
//                             }
//                         </React.Fragment>
//                     )
//                 })}
//             </TBody>
//         </Table>

//     )
// }


// const SubjectTable = ({ get_subjects, class_id }) => {
//     const dispatch = useDispatch();

//     const { subjects, sub_class_id } = useSelector((state) => state.base.subject_data);

//     function SubRows({ row, rowProps, visibleColumns, data, loading }) {

//         const chapter_table = row.original.m_chapters_tables;
//         if (loading) {
//             return (
//                 <Tr>
//                     <Td />
//                     <Td colSpan={visibleColumns.length}>
//                         <div className="flex justify-center">
//                             <Spinner size={30} />
//                         </div>
//                     </Td>
//                 </Tr>
//             )
//         }

//         return (
//             chapter_table.map((element, index) => {
//                 return <Tr className=' border-0  ' >
//                     <Td style={{ width: '60px' }} />
//                     <Td colSpan={visibleColumns.length} style={{ margin: '0', padding: '0' }}>
//                         <div>
//                             <ChapterTable get_subjects={get_subjects} elem={element} subject_id={row.original.id} chapter_table={chapter_table} />
//                         </div>
//                     </Td>
//                 </Tr>
//             })
//         )
//     }

//     function SubRowAsync({ row, rowProps, visibleColumns }) {
//         return (
//             <SubRows
//                 row={row}
//                 rowProps={rowProps}
//                 visibleColumns={visibleColumns}
//             />
//         )
//     }
//     const { pathname } = useLocation();
//     const permissions = getPermissionsByPath(pathname);

//     const columns = useMemo(() => [
//         {

//             Header: () => null,
//             id: 'expander',
//             Cell: ({ row }) => (
//                 <span {...row.getToggleRowExpandedProps()} style={{ fontSize: '14px', cursor: 'pointer', }}>
//                     {row.isExpanded ?
//                         <HiOutlineMinus style={{ margin: "0 auto" }} /> :
//                         <HiOutlinePlus style={{ margin: "0 auto" }} />}
//                 </span>
//             ),
//         },

//         {
//             Header: 'Subject',
//             accessor: 'subject',
//         },
//         {
//             Header: 'Chapter',
//             accessor: 'lastName',
//             Cell: ({ row }) => (
//                 <span>{row.original.m_chapters_tables.length}</span>
//             ),
//         },
//         {
//             Header: 'Topic',
//             accessor: 'age',
//             Cell: ({ row }) => (
//                 <span>{row.original.m_chapters_tables.reduce((x, y) => x + y.m_topics_tables.length, 0)}</span>
//             ),
//         },
//         {
//             Header: "Action",
//             Cell: ({ row }) => (
//                 <div className='flex ' style={{ cursor: 'pointer' }}>
//                     {check_permission(permissions, EDIT) && <AddSubjectModel get_subjects={get_subjects} class_id={row.original.class_id} table_elem={true} row_data={row.original} />}
//                     {check_permission(permissions, DELETE) && <HiOutlineTrash size={20} onClick={() => {
//                         delete_subject(row.original.id);
//                     }} />}
//                     {check_permission(permissions, EDIT) && <NewTopicPop get_subjects={get_subjects} subject_id={row.original.id} />}
//                 </div>
//             ),
//         },

//     ], [])

//     const renderRowSubComponent = useCallback(
//         ({ row, rowProps, visibleColumns }) => (
//             <SubRowAsync
//                 row={row}
//                 rowProps={rowProps}
//                 visibleColumns={visibleColumns}
//             />
//         ),
//         []
//     )

//     const delete_subject = (id) => {
//         Openconfirm_dialog('Delete Subject!', 'Do you want to delete this subject?', () => {
//             delete_subject_api({
//                 id: id
//             }).then((res) => {
//                 console.log(res);
//                 // alert(class_id)
//                 get_subjects(sub_class_id);
//                 OpenNotification('success', 'Subject deleted successfully');
//             }).catch((err) => {
//                 console.log(err);
//                 OpenNotification('danger', 'Some error occured');
//             })
//         });
//     }




//     // useEffect(get_subjects, []);

//     return (
//         <div>
//             {
//                 (subjects && subjects.length > 0) &&
//                 <div className='border ' style={{
//                     overflowX: 'auto'
//                 }}>
//                     <ReactTable columns={columns} data={subjects} renderRowSubComponent={renderRowSubComponent} />
//                 </div>
//             }
//         </div>
//     )
// }




// export default SubjectTable






//-----------------------------







import React, { useMemo, useCallback, useEffect, useState } from 'react'
import { Table, Spinner } from 'components/ui'
import { useTable, useExpanded } from 'react-table'
import { dataWithSubRows, captertable } from './data'
import { HiOutlineTrash, HiOutlinePencilAlt, HiOutlineMinus, HiOutlinePlus } from 'react-icons/hi'
import ChapterTable from './chapterTable'

import NewTopicPop from './newTopicPop'
import { delete_subject_api, get_subjects_api } from 'services/SchoolService'
import AddSubjectModel from './addSubjectModel'
import OpenNotification from 'utilities/ToastNotification'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import { useDispatch, useSelector } from 'react-redux'
import { setSubjects } from 'store/base/subjectSlice'
import { useLocation } from 'react-router-dom'
import { check_permission, DELETE, EDIT, getPermissionsByPath } from 'constants/app.constant'
import { useMediaQuery } from '@mui/material'

const { Tr, Th, Td, THead, TBody } = Table



function ReactTable({ columns: userColumns, data, renderRowSubComponent }) {
    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        rows,
        prepareRow,
        visibleColumns,
    } = useTable(
        {
            columns: userColumns,
            data
        },
        useExpanded // We can useExpanded to track the expanded state
        // for sub components too!
    )


    const uiMatches = useMediaQuery("(min-width:1152px)");
    return (

        <Table {...getTableProps()}>
            <THead>
                {headerGroups.map(headerGroup => (
                    <Tr {...headerGroup.getHeaderGroupProps()} className={`${uiMatches ? "" : "text-[13px]"}`}>
                        {headerGroup.headers.map(column => (
                            <Th style={{ padding: '10px 0px', }} {...column.getHeaderProps()}>{column.render('Header')}</Th>
                        ))}

                    </Tr>
                ))}
            </THead>
            <TBody {...getTableBodyProps()} >
                {rows.map((row, i) => {
                    prepareRow(row)
                    const rowProps = row.getRowProps()
                    return (
                        <React.Fragment key={rowProps.key}>
                            <Tr {...rowProps} style={{ backgroundColor: '#f5f0ff' }} className={`${uiMatches ? "" : "text-[12px]"}`}>
                                {row.cells.map((cell, index) => {
                                    return (
                                        // <p>{index}</p>
                                        <Td style={index == 0 ? { width: '60px', padding: '10px 0px' } : { padding: '10px 0px', fontWeight: 600, fontSize: '12px', }} {...cell.getCellProps()}>{cell.render('Cell')}</Td>
                                    )
                                })}
                            </Tr>
                            {
                                row.isExpanded &&
                                renderRowSubComponent({ row, rowProps, visibleColumns })
                            }
                        </React.Fragment>
                    )
                })}
            </TBody>
        </Table>

    )
}


const SubjectTable = ({ get_subjects, class_id }) => {
    const dispatch = useDispatch();

    const { subjects, sub_class_id } = useSelector((state) => state.base.subject_data);

    function SubRows({ row, rowProps, visibleColumns, data, loading }) {

        const chapter_table = row.original.m_chapters_tables;
        if (loading) {
            return (
                <Tr>
                    <Td />
                    <Td colSpan={visibleColumns.length}>
                        <div className="flex justify-center">
                            <Spinner size={30} />
                        </div>
                    </Td>
                </Tr>
            )
        }

        return (
            chapter_table.map((element, index) => {
                return <Tr className=' border-0  ' >
                    <Td style={{ width: '60px' }} />
                    <Td colSpan={visibleColumns.length} style={{ margin: '0', padding: '0' }}>
                        <div>
                            <ChapterTable get_subjects={get_subjects} elem={element} subject_id={row.original.id} chapter_table={chapter_table} />
                        </div>
                    </Td>
                </Tr>
            })
        )
    }

    function SubRowAsync({ row, rowProps, visibleColumns }) {
        return (
            <SubRows
                row={row}
                rowProps={rowProps}
                visibleColumns={visibleColumns}
            />
        )
    }
    const { pathname } = useLocation();
    const permissions = getPermissionsByPath(pathname);

    const columns = useMemo(() => [
        {

            Header: () => null,
            id: 'expander',
            Cell: ({ row }) => (
                <span {...row.getToggleRowExpandedProps()} style={{ fontSize: '14px', cursor: 'pointer', }}>
                    {row.isExpanded ?
                        <HiOutlineMinus style={{ margin: "0 auto" }} /> :
                        <HiOutlinePlus style={{ margin: "0 auto" }} />}
                </span>
            ),
        },

        {
            Header: 'Subject',
            accessor: 'subject',
        },
        {
            Header: 'Chapter',
            accessor: 'lastName',
            Cell: ({ row }) => (
                <span>{row.original.m_chapters_tables.length}</span>
            ),
        },
        {
            Header: 'Topic',
            accessor: 'age',
            Cell: ({ row }) => (
                <span>{row.original.m_chapters_tables.reduce((x, y) => x + y.m_topics_tables.length, 0)}</span>
            ),
        },
        {
            Header: "Action",
            Cell: ({ row }) => (
                <div className='flex ' style={{ cursor: 'pointer' }}>
                    {/* {check_permission(permissions, EDIT) && <AddSubjectModel get_subjects={get_subjects} class_id={row.original.class_id} table_elem={true} row_data={row.original} />}
                    {check_permission(permissions, DELETE) && <HiOutlineTrash size={20} onClick={() => {
                        delete_subject(row.original.id);
                    }} />}
                    {check_permission(permissions, EDIT) && <NewTopicPop get_subjects={get_subjects} subject_id={row.original.id} />} */}
                    <AddSubjectModel get_subjects={get_subjects} class_id={row.original.class_id} table_elem={true} row_data={row.original} />
                    <HiOutlineTrash size={20} onClick={() => {
                        delete_subject(row.original.id);
                    }} />
                    <NewTopicPop get_subjects={get_subjects} subject_id={row.original.id} />
                </div>
            ),
        },

    ], [])

    const renderRowSubComponent = useCallback(
        ({ row, rowProps, visibleColumns }) => (
            <SubRowAsync
                row={row}
                rowProps={rowProps}
                visibleColumns={visibleColumns}
            />
        ),
        []
    )

    const delete_subject = (id) => {
        Openconfirm_dialog('Delete Subject!', 'Do you want to delete this subject?', () => {
            delete_subject_api({
                id: id
            }).then((res) => {
                console.log(res);
                // alert(class_id)
                get_subjects(sub_class_id);
                OpenNotification('success', 'Subject deleted successfully');
            }).catch((err) => {
                console.log(err);
                OpenNotification('danger', 'Some error occured');
            })
        });
    }




    // useEffect(get_subjects, []);

    return (
        <div>
            {
                (subjects && subjects.length > 0) &&
                <div className='border ' style={{
                    overflowX: 'auto'
                }}>
                    <ReactTable columns={columns} data={subjects} renderRowSubComponent={renderRowSubComponent} />
                </div>
            }
        </div>
    )
}




export default SubjectTable