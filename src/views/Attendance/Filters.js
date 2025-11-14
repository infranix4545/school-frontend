import { Button, DatePicker, Select } from 'components/ui'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { add_days } from 'utilities/Inc_dec_days';

const Filters = ({ prop_data }) => {
    const { state_data, upd_state_data, get_class_students, reset_values, submit_values, btn_flag } = prop_data;
    const { class_id, section_id, attendance_date } = state_data;

    const [section_list, setsection_list] = useState([]);
    const class_data = useSelector((state) => state.base.class_data.classes);

    const get_Sections = (class_id) => {
        if (class_id > 0) {
            // console.log();
            const section_data = class_data.filter((item) => {
                return item.id == class_id;
            }).map((item) => {
                return item.class_sections_tables.map((item) => {
                    return {
                        label: item.section,
                        value: item.id
                    }
                });
            })[0];
            setsection_list(section_data)
        }
    }


    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id
        }
    });

    useEffect(() => {
        if (section_id > 0) {
            get_class_students();
        }
    }, [section_id]);

    return (
        <div className='flex justify-between items-center'>
            <div className='flex items-center gap-3 mx-2 my-3'>
                <Select size="sm"
                    options={class_options}
                    value={class_id ? class_options.filter((el) => { return el.value == class_id })[0] : ''}
                    onChange={(e) => {
                        get_Sections(e.value);
                        upd_state_data({ class_id: e.value, section_id: '' });
                    }}
                />
                <Select size="sm"
                    options={section_list}
                    value={section_id ? section_list.filter((el) => { return el.value == section_id })[0] : ''}
                    onChange={(e) => {
                        upd_state_data({ section_id: e.value });
                    }}
                />
                <DatePicker
                    className={"text-center w-36"}
                    size="sm"
                    value={attendance_date}
                    placeholder="Pick a date "
                    clearable={false}
                    onChange={(e) => {
                        // upd_state_data({ attendance_date: new Date(e) });
                        if (section_id > 0) {
                            get_class_students(e,'changed');
                        }
                        else {
                            upd_state_data({ attendance_date: new Date(e),date_changed:true });
                        }
                    }}
                />
            </div>
            <div className='flex items-center gap-3 mx-2 my-3'>
                <Button
                    size="sm"
                    variant="solid"
                    color="red-600"
                    disabled={btn_flag}
                    onClick={reset_values}
                >
                    Reset
                </Button>
                <Button
                    size="sm"
                    variant="solid"
                    disabled={btn_flag}
                    onClick={submit_values}
                >
                    Save
                </Button>
            </div>
        </div>
    )
}

export default Filters