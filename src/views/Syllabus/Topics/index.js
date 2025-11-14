import React, { useEffect, useState } from 'react'
import useMediaQuery from '@mui/material/useMediaQuery';
import ChapterForm from './ChapterForm';
import ChapterTable from './ChapterTable';
import { Card } from 'components/ui';
import { get_fee_headers_api, get_m_topics_api } from 'services/SchoolService';
import { get_login_data_api } from 'services/AuthService';
const Topics = ({ get_headers, class_id, subject_id, chapter_id, setclass_id, setsubject_id, setchapter_id, header_arr, setheader_arr, class_arr, board_id }) => {
    const matches = useMediaQuery('(max-width:1023px)');
    const [update_data, setupdate_data] = useState('');
    const [topics_arr, settopics_arr] = useState([]);
    const [topics_check_arr, settopics_check_arr] = useState([]);
    const [flag, setflag] = useState(false)
    const insert_data = {
        class_id: '',
        subject_id: '',
        chapter_id: '',
        topic: '',
        description: ''
    }
    const [insert_values, setinsert_values] = useState(insert_data)

    const class_options = class_arr.length > 0 && class_arr.map((li) => {
        return {
            label: li.class_name,
            value: li.id
        }
    });

    const get_m_topics = (values) => {
        get_m_topics_api(values).then((res) => {
            settopics_arr(res.data)
            if (flag == false) {
                settopics_check_arr(res.data);
                setflag(true)
            }
        }).catch((Err) => {
            console.log(Err);
        })
    }

    useEffect(() => {
        get_m_topics({ board_id, class_id, subject_id, chapter_id });
    }, [board_id, class_id, subject_id, chapter_id])



    return (
        <div>
            <div className='grid grid-cols-12 lg:grid-cols-12 xl:grid-cols-12   ' >
                <div className='pl-1  lg:col-span-4 xl:col-span-4 col-span-12 px-4' style={matches ? { borderRight: '1px dashed  #e5e7eb' } : { borderRight: '1px dashed  #e5e7eb' }} >
                    <div className='pt-4 pl-2 w-full xl:mx-auto'>
                        {
                            update_data?.id &&
                            <ChapterForm
                                header_arr={header_arr} setheader_arr={setheader_arr}
                                update_data={update_data} setupdate_data={setupdate_data}
                                get_headers={get_headers} class_options={class_options}
                                board_id={board_id}
                                topics_arr={topics_arr} settopics_arr={settopics_arr}
                                setclass_id={setclass_id}
                                setsubject_id={setsubject_id}
                                setchapter_id={setchapter_id}
                                topics_check_arr={topics_check_arr}
                                insert_values={insert_values}
                                setinsert_values={setinsert_values}
                                insert_data={insert_data}
                            />
                        }

                        {
                            !update_data?.id &&
                            <ChapterForm
                                header_arr={header_arr} setheader_arr={setheader_arr}
                                update_data={update_data} setupdate_data={setupdate_data}
                                class_options={class_options}
                                board_id={board_id}
                                topics_arr={topics_arr} settopics_arr={settopics_arr}
                                setclass_id={setclass_id}
                                setsubject_id={setsubject_id}
                                setchapter_id={setchapter_id}
                                topics_check_arr={topics_check_arr}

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
                            get_headers={get_headers}
                            topics_arr={topics_arr} settopics_arr={settopics_arr}
                            board_id={board_id}
                            settopics_check_arr={settopics_check_arr}
                            topics_check_arr={topics_check_arr}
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

export default Topics