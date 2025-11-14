import React, { useEffect, useState } from 'react'
import Template_form from './Components/Template_form'
import { get_notification_template_api } from 'services/SchoolService';
import Template_list from './Components/Template_list';
import NavHeading from 'utilities/NavHeading';

const Add_Notification_template = () => {

    const [state_data, setstate_data] = useState({
        title: '',
        to_whom: 1,
        template_arr: [],
        id: ''
    });

    const upd_state_data = (value_obj) => {
        setstate_data({
            ...state_data,
            ...value_obj
        });
    };

    const prop_data = {
        state_data,
        upd_state_data
    };

    const get_templates = () => {
        get_notification_template_api().then((res) => {
            upd_state_data({ template_arr: res.data })
        }).catch((err) => {
            console.log(err);
        })
    };



    useEffect(() => {
        get_templates();
    }, []);

    return (
        <>
            <NavHeading heading="Notification Templates" />
            <div
                className='grid grid-cols-2 p-3 gap-3'
            >
                <Template_form prop_data={prop_data} />
                <Template_list prop_data={prop_data} />
            </div>
        </>
    )
}

export default Add_Notification_template