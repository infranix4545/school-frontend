import React, { useEffect, useState } from 'react'
import useMediaQuery from '@mui/material/useMediaQuery';
import ChapterForm from './ChapterForm';
import ChapterTable from './ChapterTable';
import { Card } from 'components/ui';
import { create_m_chapters_api, get_fee_headers_api, get_m_chapters_api, update_m_chapters_api } from 'services/SchoolService';
import { get_login_data_api } from 'services/AuthService';
import OpenNotification from 'utilities/ToastNotification';
const Chapters = ({ class_id, subject_id, setclass_id, setsubject_id, get_headers, header_arr, setheader_arr, class_arr, setclass_arr, board_id, setboard_id }) => {
    const matches = useMediaQuery('(max-width:1023px)');
    const [update_data, setupdate_data] = useState('');
    const class_options = class_arr.length > 0 && class_arr.map((li) => {
        return {
            label: li.class_name,
            value: li.id
        }
    });
    const [chapters_arr, setchapters_arr] = useState([]);
    const [chapters_check_arr, setchapters_check_arr] = useState([]);
    const [flag, setflag] = useState(false)
    const [subject_arr, setsubject_arr] = useState([]);
    const insert_data = {
        class_id: '',
        subject_id: '',
        chapter_name: '',
        chapter_img: '',
        img_file: ''
    }
    const [insert_values, setinsert_values] = useState(insert_data)

    // console.log(class_options);

    const create_chapters = (values, func) => {
        const c_name = values.chapter_name.toLowerCase();
        const chapter_names = chapters_check_arr.filter((li) => {
            return (li.chapter_name.toLowerCase() == c_name) && (li.subject_id == values.subject_id)
        })
        if (chapter_names.length > 0) {
            const insert_data = {
                id: chapter_names[0].id,
                ...values
            }
            update_chapter(insert_data, func);
        }
        else {
            if (values.chapter_name && values.subject_id) {
                create_m_chapters_api(values).then((res) => {
                    setchapters_arr([
                        {
                            ...res.data.subject_chapters_response,
                            m_class: {
                                id: values.class_id,
                                class_name: class_arr.filter((el) => { return el.id == values.class_id })[0].class_name
                            },
                            m_subject_table: {
                                id: values.subject_id,
                                subject: subject_arr.filter((el) => { return el.value == values.subject_id })[0].label
                            }
                        },
                        ...chapters_arr
                    ])
                    OpenNotification('success', 'Chapter created successfully!');
                    func()
                }).catch((err) => {
                    OpenNotification('danger', 'Some error occured!');
                    console.log(err);
                })
            }
            else {
                OpenNotification('danger', 'Enter all the details!')
            }
        }
    }

    const get_m_chapters = (values) => {
        get_m_chapters_api(values).then((res) => {
            setchapters_arr(res.data);
            if (flag == false) {
                setchapters_check_arr(res.data)
            }
            setflag(true);
        }).catch((err) => {
            OpenNotification('danger', 'Some error occured!');
            console.log(err);
        })
    }

    const update_chapter = (values, func) => {
        if (values.chapter_name && values.chapter_img && values.subject_id) {
            update_m_chapters_api(values).then((res) => {
                setchapters_arr(chapters_arr.map((li) => {
                    if (li.id == values.id) {
                        return {
                            ...li,
                            ...values,
                            m_class: {
                                id: values.class_id,
                                class_name: class_arr.filter((el) => { return el.id == values.class_id })[0].class_name
                            },
                            m_subject_table: {
                                id: values.subject_id,
                                subject: subject_arr.filter((el) => { return el.value == values.subject_id })[0].label
                            }
                        }
                    }
                    else {
                        return li;
                    }
                }))
                OpenNotification('success', 'Chapter updated successfully!');
                setupdate_data('');
                func();
            }).catch((err) => {
                OpenNotification('danger', 'Some error occured!');
                console.log(err);
            })
        }
        else {
            OpenNotification('danger', 'Enter all the details!')
        }
    }

    useEffect(() => {
        get_m_chapters({ board_id, class_id, subject_id })
    }, [board_id, class_id, subject_id]);


    return (
        <div>
            <div className='grid grid-cols-12 lg:grid-cols-12 xl:grid-cols-12   ' >
                <div className='pl-1  lg:col-span-4 xl:col-span-4 col-span-12 px-4' style={matches ? { borderRight: '1px dashed  #e5e7eb' } : { borderRight: '1px dashed  #e5e7eb' }} >
                    <div className='pt-4 pl-2 w-full xl:mx-auto'>
                        {
                            update_data?.id &&
                            <ChapterForm
                                class_options={class_options}
                                header_arr={header_arr} setheader_arr={setheader_arr}
                                update_data={update_data} setupdate_data={setupdate_data}
                                get_headers={get_headers} create_chapters={create_chapters}
                                board_id={board_id} get_m_chapters={get_m_chapters}
                                chapters_arr={chapters_arr}
                                setchapters_arr={setchapters_arr} update_chapter={update_chapter}
                                setclass_id={setclass_id}
                                setsubject_id={setsubject_id}
                                subject_arr={subject_arr} setsubject_arr={setsubject_arr}
                                insert_values={insert_values}
                                setinsert_values={setinsert_values}
                                insert_data={insert_data}
                            />
                        }

                        {
                            !update_data?.id &&
                            <ChapterForm
                                class_options={class_options}
                                header_arr={header_arr} setheader_arr={setheader_arr}
                                update_data={update_data} setupdate_data={setupdate_data}
                                create_chapters={create_chapters} board_id={board_id}
                                get_m_chapters={get_m_chapters} chapters_arr={chapters_arr}
                                setchapters_arr={setchapters_arr} update_chapter={update_chapter}
                                setclass_id={setclass_id}
                                setsubject_id={setsubject_id}
                                subject_arr={subject_arr} setsubject_arr={setsubject_arr}
                                insert_values={insert_values}
                                setinsert_values={setinsert_values}
                                insert_data={insert_data}
                            />
                        }

                    </div>
                </div>
                <div className='pt-4 xl:col-span-8  lg:col-span-8 col-span-12 xl:px-16 pl-0' style={matches ? { borderLeft: '1px dashed  #e5e7eb' } : { borderLeft: '1px dashed  #e5e7eb' }}>
                    <Card bodyClass="p-0 m-0  " className=" w-full rounded-none border-1 ">
                        <ChapterTable
                            header_arr={header_arr} setheader_arr={setheader_arr}
                            update_data={update_data} setupdate_data={setupdate_data}
                            get_headers={get_headers} chapters_arr={chapters_arr}
                            board_id={board_id} class_arr={class_arr}
                            setchapters_arr={setchapters_arr}
                            chapters_check_arr={chapters_check_arr}
                            setchapters_check_arr={setchapters_check_arr}
                            insert_values={insert_values}
                            setinsert_values={setinsert_values}
                            insert_data={insert_data}
                        />
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default Chapters