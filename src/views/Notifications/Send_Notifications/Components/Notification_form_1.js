import { Button, Checkbox, Input, InputGroup, Select } from 'components/ui'
import Addon from 'components/ui/InputGroup/Addon';
import React, { useEffect, useState } from 'react'
import { AiOutlineSearch } from 'react-icons/ai';
import { useSelector } from 'react-redux';
import { get_notification_template_api, get_student_list } from 'services/SchoolService';

const Notification_form = ({ prop_data }) => {

    const [state_data, setstate_data] = useState({
        to_whom: '',
        title: '',
        to_be_send: [],
        to_be_inserted: [],
        template_arr: [],
        text: '',
        classes: [],
        section_id: '',
        department: '',
        staff_type: 1,
        template_id: '',
        recipient_type: '', //1=all,2=specific block,3=individual
        section_options: []
    });

    const upd_state_data = (value_obj) => {
        setstate_data({
            ...state_data,
            ...value_obj
        })
    };

    const { to_whom, template_arr, title, template_id, classes, section_id, section_options, staff_type, department } = state_data;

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

    const get_templates = () => {
        get_notification_template_api({ to_whom }).then((res) => {
            upd_state_data({
                template_arr: res.data.map((el) => {
                    return {
                        label: el.title,
                        value: el.id
                    }
                })
            })
        }).catch((err) => {
            console.log(err);
        })
    };

    useEffect(() => {
        if (to_whom > 0) {
            get_templates();
        }
    }, [to_whom]);

    useEffect(() => {
        if (classes.length == 1) {
            // console.log();
            const section_data = class_data.filter((item) => {
                return item.id == classes[0].value;
            }).map((item) => {
                return item.class_sections_tables.map((item) => {
                    return {
                        label: item.section,
                        value: item.id
                    }
                });
            })[0];
            upd_state_data({ section_options: section_data, section_id: '' })
        }
        else {
            upd_state_data({ section_options: [], section_id: '' })
        }
    }, [classes]);

    const class_data = useSelector((state) => state.base.class_data.classes);

    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id
        }
    });

    const teaching_department_options = [
        {
            label: 'Homeroom teacher',
            value: 1
        },
        {
            label: 'Sports Coach',
            value: 2
        },
        {
            label: 'Head of department',
            value: 3
        },
    ]

    const non_teaching_department_options = [
        {
            label: 'Driver',
            value: 4
        },
        {
            label: 'Conductor',
            value: 5
        },
        {
            label: 'Security',
            value: 6
        }
    ];

    const staff_options = [
        {
            label: 'Teaching',
            value: 1
        },

        {
            label: 'Non-teaching',
            value: 2
        }
    ];

    const department_options = staff_type == 1 ? teaching_department_options : non_teaching_department_options;


    const get_students = () => {
        // get_student_list({
        //     query: text.toLowerCase(), classes: classes, section_text: section_id ? JSON.stringify(section_id) : ''
        // })
    }


    return (
        <div className='w-full flex justify-center'>
            <div style={{ marginLeft: "-120px", width: "400px" }}>
                <Select placeholder="To whom.." className='w-full my-2'
                    options={to_whom_options}
                    value={to_whom ? to_whom_options[to_whom - 1] : ""}
                    onChange={(e) => {
                        upd_state_data({ to_whom: e.value })
                    }}
                />
                <Select placeholder="Select template.." className='w-full'
                    options={template_arr}
                    value={template_id > 0 ? template_arr.filter((el) => { return el.id == template_id })[0] : ""}
                    onChange={(e) => {
                        upd_state_data({ template_id: e.value, title: e.label });
                    }}
                />
                <Input textArea className='w-full my-2'
                    value={title}
                    onChange={(e) => {
                        upd_state_data({ title: e.target.value });
                    }}
                />

                <InputGroup className="my-2 w-full">
                    <Addon><Checkbox /></Addon>
                    <Button className="w-full text-start">
                        <span style={{ marginLeft: "-20px" }}>All</span>
                    </Button>
                </InputGroup>

                {to_whom == 1 &&
                    <InputGroup className="my-2">
                        <Addon><Checkbox /></Addon>
                        <Select placeholder="Class.." className="w-[48%]"
                            options={class_options}
                            isMulti
                            value={classes}
                            onChange={(e) => {

                                upd_state_data({ classes: e });
                                // console.log(e);
                            }} />
                        <Select placeholder="Section.."
                            isDisabled={!(classes.length == 1)}
                            className="w-[48%]"
                            options={section_options}
                            value={section_id > 0 ? section_options.filter((el) => { return el.value == section_id })[0] : ""}
                            onChange={(e) => {
                                upd_state_data({ section_id: e.value });
                            }} />
                    </InputGroup>
                }
                {
                    to_whom == 2 &&
                    <InputGroup className="my-2">
                        <Addon><Checkbox /></Addon>
                        <Select placeholder="Staff type.." className="w-[48%]"
                            options={staff_options}
                            value={staff_type > 0 ? staff_options.filter((el) => { return el.value == staff_type })[0] : ""}
                            onChange={(e) => {
                                upd_state_data({ staff_type: e.value });
                            }} />
                        <Select placeholder="Department.." className="w-[48%]"
                            options={department_options}
                            value={department > 0 ? department_options.filter((el) => { return el.value == department })[0] : ""}
                            onChange={(e) => {
                                upd_state_data({ department: e.value });
                            }} />
                    </InputGroup>
                }
                <InputGroup className="my-2">
                    <Addon><Checkbox /></Addon>
                    <Select placeholder="Select recipents.." multi className='w-full' />
                    <Addon><AiOutlineSearch size={25} /></Addon>
                </InputGroup>
                <Button className="w-full my-2" variant="solid" >Send Notification</Button>
            </div>
        </div>
    )
}

export default Notification_form