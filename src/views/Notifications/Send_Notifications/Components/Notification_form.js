import { Button, Checkbox, Input, InputGroup, Select, Tooltip } from 'components/ui'
import Addon from 'components/ui/InputGroup/Addon';
import React, { useEffect, useState } from 'react'
import { AiOutlineSearch } from 'react-icons/ai';
import { useSelector } from 'react-redux';
import { get_notification_template_api, get_st_list_api, get_student_list, send_admin_notifications_api } from 'services/SchoolService';
import DDL from './DDL';
import OpenNotification from 'utilities/ToastNotification';
import Student_table_poppup from './student_table_popup';
import Stu_Notification from './Stu_Notification';
import Staff_Notification from './Staff_notifications';

const Notification_form = ({ notification_arr, setnotification_arr }) => {

    const [state_data, setstate_data] = useState({
        to_whom: 1,
        title: '',
        to_be_sent: [],
        to_be_inserted: [],
        template_arr: [],
        text: '',
        classes: [],
        sections: [],
        staff_types: [],
        departments: [],
        section_id: '',
        department: '',
        staff_type: 1,
        template_id: 1,
        user_arr: [],
        selected_user_arr: [],
        recipient_type: '', //1=all,2=specific block,3=individual
        section_options: []
    });
    const upd_state_data = (value_obj) => {
        setstate_data({
            ...state_data,
            ...value_obj
        })
    };

    const to_whom_options = [
        {
            label: 'Student',
            value: 1
        },
        {
            label: 'Staff',
            value: 2
        },
        {
            label: 'Other',
            value: 3
        }
    ];

    const { to_whom } = state_data;


    return (
        <div className='w-full flex justify-center'>
            <div style={{ width: "400px" }}>
                <Select placeholder="To whom.." className='w-full my-2'
                    options={to_whom_options}
                    value={to_whom ? to_whom_options[to_whom - 1] : ""}
                    onChange={(e) => {
                        upd_state_data({ to_whom: e.value })
                    }}
                />
                {(to_whom == 1) && <Stu_Notification notification_arr={notification_arr} setnotification_arr={setnotification_arr} state_data={state_data} upd_state_data={upd_state_data} />}
                {(to_whom == 2) && <Staff_Notification notification_arr={notification_arr} setnotification_arr={setnotification_arr} state_data={state_data} upd_state_data={upd_state_data} />}
            </div>
        </div>
    )
}

export default Notification_form