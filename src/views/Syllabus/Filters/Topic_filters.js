import { Select } from 'components/ui'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { get_m_chapters_api, get_m_subjects_api, get_m_topics_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';

const Topic_filter = ({ class_arr, class_id, setclass_id, subject_id, setsubject_id, board_id, chapter_id, setchapter_id }) => {
    const [subject_arr, setsubject_arr] = useState([]);
    const [chapter_arr, setchapter_arr] = useState([])
    const class_options = class_arr.length > 0 && [{
        label: 'All',
        value: 0
    }, ...class_arr.map((li) => {
        return {
            label: li.class_name,
            value: li.id
        }
    })]

    const get_subjects = (class_id) => {
        get_m_subjects_api({ board_id, class_id }).then((res) => {
            setsubject_arr([{
                label: 'All',
                value: 0
            }, ...res.data.map((li) => {
                return {
                    label: li.subject,
                    value: li.id
                }
            })]);
        }).catch((err) => {
            console.log(err);
        })
    }

    const get_m_chapters = (values) => {
        get_m_chapters_api(values).then((res) => {
            setchapter_arr([{
                label: 'All',
                value: 0
            }, ...res.data.map((li) => {
                return {
                    label: li.chapter_name,
                    value: li.id
                }
            })]);
        }).catch((err) => {
            OpenNotification('danger', 'Some error occured!');
            console.log(err);
        })
    }

    useEffect(() => {
        get_subjects(class_id);
    }, [class_id])

    useEffect(() => {
        get_m_chapters({ class_id, subject_id, board_id });
    }, [class_id, subject_id]);

    return (
        <div className="flex items-center" style={{ gap: '4' }}>
            <Select size="sm"
                className="w-[180px]"
                placeholder="Select class.."
                isDisabled={!board_id}
                options={class_options}
                value={(class_options.length > 0 && class_id) ? class_options.filter((li) => { return li.value == class_id })[0] : ""}
                onChange={(e) => {
                    setclass_id(e.value);
                    setsubject_id('');
                    setchapter_id('');
                    get_subjects(e.value);
                }} />
            &nbsp;
            &nbsp;
            <Select size="sm"
                className="w-[180px]"
                placeholder="Select subject.."
                isDisabled={!class_id}
                options={subject_arr}
                value={(subject_arr.length > 0 && subject_id) ? subject_arr.filter((li) => { return li.value == subject_id })[0] : ""}
                onChange={(e) => {
                    setsubject_id(e.value);
                    get_m_chapters({ board_id, class_id, subject_id: e.value });
                    setchapter_id('');
                }} />
            &nbsp;
            &nbsp;
            <Select size="sm"
                className="w-[180px]"
                placeholder="Select chapter.."
                isDisabled={!subject_id}
                options={chapter_arr}
                value={(chapter_arr.length > 0 && chapter_id) ? chapter_arr.filter((li) => { return li.value == chapter_id })[0] : ""}
                onChange={(e) => {
                    setchapter_id(e.value)
                }} />
        </div>
    )
}

export default Topic_filter