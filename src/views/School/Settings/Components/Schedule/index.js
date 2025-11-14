import React, { useState } from 'react'
import Schedule_comp from './Schedule_cop'
import { Button } from 'components/ui'
import { update_school_schedule_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';

const Schedule = ({ state_data, get_school_schedule, upd_state_data }) => {
    const { school_schedule, week_off_from, week_off_to, session_from, session_to, btn_flag } = state_data;

    const shift_object = { shift_from: '', shift_to: "", period: "", interval: "", break_after: "", deleted: false };
    const [shift_settings, setshift_settings] = useState([shift_object]);

    const submit_values = () => {

        if (shift_settings.length > 0) {
            let shift_settings_1 = shift_settings.filter((item, index) => {
                return ((
                    (item.shift_from == '') ||
                    (item.shift_to == '') ||
                    (item.period == '') ||
                    (item.interval == "") ||
                    (item.break_after == "")
                )
                    &&
                    item.deleted == false
                )
            });
            if (shift_settings_1.length > 0) {
                OpenNotification('danger', 'Enter all the details!');
            }
            else {
                const new_values = shift_settings.map((li) => {
                    return {
                        ...li,
                        week_off_from,
                        week_off_to,
                        session_from,
                        session_to
                    }
                }).filter((el) => {
                    return !(el.id > 0) && (el.deleted == false)
                });
                const old_values = shift_settings.filter((el) => {
                    return (el.id > 0)
                });
                // school_reg(val,func);
                update_school_schedule_api({ new_values, old_values, week_off_from, week_off_to, session_from, session_to }).then((res) => {
                    if (res.data.status == 1) {
                        get_school_schedule();
                        OpenNotification('success', 'Successfully updated school schedule')
                    }
                    else {
                        OpenNotification('danger', 'Some error occured');
                    }
                }).catch((err) => {
                    console.log(err);
                    OpenNotification('danger', 'Some error occured');
                })
            }
        }
        else {
            OpenNotification('danger', 'Enter atleast 1 timing!');
        }
    };


    return (
        <div className='w-full h-[78vh] overflow-y-auto relative' >
            <Schedule_comp state_data={state_data} upd_state_data={upd_state_data} shift_settings={shift_settings} setshift_settings={setshift_settings} shift_object={shift_object} />
            <Button variant="solid" size="sm"
                disabled={(school_schedule == shift_settings) && (btn_flag == true)}
                style={{
                    position: "fixed",
                    bottom: "20px",
                    right: "40px",
                    zIndex: 50
                }}
                onClick={submit_values}
            >
                Save
            </Button>
        </div>
    )
}

export default Schedule