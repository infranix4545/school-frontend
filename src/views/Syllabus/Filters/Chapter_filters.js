import { Select } from 'components/ui'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { get_m_subjects_api } from 'services/SchoolService';

const Chapter_filter = ({ class_arr, class_id, setclass_id, subject_id, setsubject_id, board_id }) => {
    const [subject_arr, setsubject_arr] = useState([]);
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

    useEffect(() => {
        get_subjects(class_id);
    }, [class_id])


    return (
        <div className="flex items-center">
            <Select size="sm"
                className="w-[180px]"
                placeholder="Select class.."
                isDisabled={!board_id}
                options={class_options}
                value={(class_options.length > 0 && class_id) ? class_options.filter((li) => { return li.value == class_id })[0] : ""}
                onChange={(e) => {
                    setclass_id(e.value);
                    // get_subjects(e.value);
                    setsubject_id('');
                }} />
            &nbsp;
            &nbsp;
            <Select size="sm"
                className="w-[180px]"
                placeholder="Select subject.."
                isDisabled={!class_id}
                options={subject_arr}
                value={(subject_arr.length > 0 && class_id) ? subject_arr.filter((li) => { return li.value == subject_id })[0] : ""}
                onChange={(e) => {
                    setsubject_id(e.value)
                }} />
        </div>
    )
}

export default Chapter_filter