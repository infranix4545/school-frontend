import { Button, Checkbox, Input, InputGroup, Select, Tooltip } from 'components/ui'
import Addon from 'components/ui/InputGroup/Addon';
import React, { useEffect, useState } from 'react'
import { AiOutlineSearch } from 'react-icons/ai';
import { useSelector } from 'react-redux';
import { get_notification_template_api, get_staff_options_api, get_student_list, send_admin_notifications_api } from 'services/SchoolService';
import DDL from './DDL';
import OpenNotification from 'utilities/ToastNotification';
import Staff_table_poppup from './Staff_table_popup';

const Staff_Notification = ({ state_data, upd_state_data, notification_arr, setnotification_arr }) => {


    const [dialogIsOpen, setIsOpen] = useState(false)

    const [st_ddl_flag, setst_ddl_flag] = useState(false);
    const [class_ddl_flag, setclass_ddl_flag] = useState(false);
    const [section_ddl_flag, setsection_ddl_flag] = useState(false);
    const [staff_list, setstaff_list] = useState([]);

    const disable__ddl = () => {
        setclass_ddl_flag(false);
        setclass_ddl_flag(false);
    }


    const { recipient_type, to_whom, template_arr, title, template_id, staff_types, departments, section_id, section_options, staff_type, department, selected_user_arr, user_arr, to_be_sent
        // , st_ddl_flag, class_ddl_flag
    } = state_data;



    const get_staffs = (section_obj, all) => {

        const s_obj = section_obj || {};
        // console.log({ s_obj });


        get_staff_options_api({
            staff_types: all || staff_types, departments: s_obj?.departments
        }).then((res) => {
            console.log(res.data);
            upd_state_data({
                user_arr: res.data,
                recipient_type: all ? 1 : state_data?.recipient_type,
                ...s_obj
            });
        }).catch((err) => {
            console.log(err);
        })
    };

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
        if ((staff_types.length == 1) && !(departments.length > 0)) {
            get_staffs({ departments: staff_types[0] == 1 ? teaching_department_options.map((el) => { return el.value }) : non_teaching_department_options.map((el) => { return el.value }) });
        }
        else if ((staff_types.length > 0)) {
            get_staffs({ departments: [] });
        }
    }, [staff_types]);

    useEffect(() => {
        if ((staff_types.length == 1) && (departments.length > 0)) {
            get_staffs({ departments });
        }
    }, [departments]);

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

    const select_item = (el, status) => {
        if (status == 1) {
            upd_state_data({
                staff_types: [
                    ...staff_types,
                    el.value
                ]
            })
        }
        else if (status == 2) {
            upd_state_data({
                selected_user_arr: [
                    ...selected_user_arr,
                    el.value
                ],
                to_be_sent: [
                    ...to_be_sent,
                    el.fcm_id
                ]
            })
        }
        else if (status == 3) {
            upd_state_data({
                departments: [
                    ...departments,
                    el.value
                ]
            })
        }
    };

    const remove_item = (el, status) => {
        if (status == 1) {
            upd_state_data({
                staff_types: staff_types.filter((li) => {
                    return li != el.value
                })
            })
        }
        else if (status == 2) {
            upd_state_data({
                selected_user_arr: selected_user_arr.filter((li) => {
                    return li != el.value
                }),
                to_be_sent: to_be_sent.filter((li) => {
                    return li != el.value
                })
            })
        }
        else if (status == 3) {
            upd_state_data({
                departments: departments.filter((li) => {
                    return li != el.value
                })
            })
        }
    };



    const selected_staff_names = staff_options.filter((el) => {
        return staff_types.includes(el.value)
    }).map((el) => {
        return el.label
    }).toString();

    const selected_departments_names = (department_options && (department_options.length > 0)) && department_options.filter((el) => {
        return departments.includes(el.value)
    }).map((el) => {
        return el.label
    }).toString();

    const selected_user_names = (recipient_type == 1 || recipient_type == 2) ?
        (user_arr.length > 0) && user_arr.filter((el) => {
            return selected_user_arr.includes(el.id)
        }).map((el) => {
            return el.name
        }).toString()
        :
        (staff_list.length > 0) && staff_list.filter((el) => {
            return selected_user_arr.includes(el.id)
        }).map((el) => {
            return el.name
        }).toString();

    // console.log({ selected_user_arr, staff_list, user_arr });


    const send_class_notifications = () => {
        const to_be_sent = user_arr.map((el) => {
            return el.fcm_id
        });

        const to_be_inserted = user_arr.map((el) => {
            return el.id
        });

        const submit_values = {
            to_be_inserted,
            to_be_sent,
            title,
            to_whom
        };

        console.log(submit_values);
        send_admin_notifications_api(submit_values).then((res) => {
            setnotification_arr([
                {
                    title: title,
                    to_whom,
                    createdAt: new Date()
                },
                ...notification_arr
            ]);
            OpenNotification('success', 'Notification sent successfully!');
            upd_state_data({ title: "", user_arr: [], selected_user_arr: '', staff_types: [], departments: [], recipient_type: '' })
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occured')
        })
    };

    const get_all_staffs = () => {
        // get_staffs(class_options.map((el) => { return el.value }));
        get_staff_options_api({
            staff_types: staff_options.map((el) => { return el.value })
        }).then((res) => {
            console.log(res.data);
            upd_state_data({
                user_arr: res.data,
                recipient_type: 1
            });
        }).catch((err) => {
            console.log(err);
        })
    }

    const Send_Notifications = () => {
        if ((recipient_type == 1) || (recipient_type == 2)) {
            if (title && (user_arr.length > 0)) {
                send_class_notifications();
            }
            else {
                if (!title) {
                    OpenNotification('danger', 'Enter both title and recipients!')
                }
                else if (!((user_arr.length > 0))) {
                    OpenNotification('danger', 'There are no staffs in this type!')
                }
            }
        }
        else {
            if (title && (selected_user_arr.length > 0)) {
                send_admin_notifications_api({
                    to_be_sent,
                    to_be_inserted: selected_user_arr,
                    title,
                    to_whom
                }).then((res) => {
                    setnotification_arr([
                        {
                            title: title,
                            to_whom,
                            createdAt: new Date()
                        },
                        ...notification_arr
                    ]);
                    OpenNotification('success', 'Notification sent successfully!')
                    upd_state_data({ title: "", user_arr: [], selected_user_arr: '', staff_types: [], departments: [], recipient_type: '' })
                }).catch((err) => {
                    console.log(err);
                    OpenNotification('danger', 'Some error occured')
                })
            }
            else {
                OpenNotification('danger', 'Enter both title and recipients!')
            }
        }
    }

    // const data = useSelector((state) => state.studentList_noti.data.studentList_noti);

    // useEffect(() => {
    //     if (data && data.length > 0) {
    //         upd_state_data({
    //             user_arr: data.map((el) => {
    //                 return {
    //                     value: el.promotion_table.id,
    //                     label: el.name,
    //                     fcm_id: el.fcm_id
    //                 }
    //             })
    //         });
    //     }
    // }, [data]);

    const upd_recipient_type = (type) => {
        upd_state_data({ recipient_type: type, selected_user_arr: [], user_arr: [], staff_types: [], departments: [], section_options: [] });
    }


    return (
        <div style={{ width: "100%" }}>
            <Select placeholder="Select template.." className='w-full'
                options={template_arr}
                value={template_id > 0 ? template_arr.filter((el) => { return el.id == template_id })[0] : ""}
                onChange={(e) => {
                    upd_state_data({ template_id: e.value, title: e.label });
                }}
                onClick={disable__ddl}
            />
            <Input textArea className='w-full my-2'
                value={title}
                onChange={(e) => {
                    upd_state_data({ title: e.target.value });
                }}
                onClick={disable__ddl}
            />

            <InputGroup className="my-2 w-full">
                <Addon>
                    <Checkbox
                        checked={recipient_type == 1}
                        onClick={() => {
                            disable__ddl();
                            if (recipient_type != 1) {
                                get_all_staffs();
                            }
                        }}
                    />
                </Addon>
                <Button className="w-full text-start"
                    disabled={!(recipient_type == 1)}
                >
                    <span style={{ marginLeft: "-20px" }}>All</span>
                </Button>
            </InputGroup>


            <InputGroup className="my-2">
                <Addon><Checkbox
                    checked={recipient_type == 2}
                    onClick={() => {
                        disable__ddl();
                        if (recipient_type != 2) {
                            upd_recipient_type(2);
                        }
                    }}
                /></Addon>
                <DDL
                    select_item={select_item}
                    remove_item={remove_item}
                    checkall={(el) => {
                        upd_state_data({
                            staff_types: el
                        })
                    }}
                    arr={staff_options}
                    width_class={'w-[48%]'}
                    selected_arr={staff_types}
                    defaultTitle="Staff type"
                    title_maxLength={10}
                    title={selected_staff_names}
                    status={1}
                    ddl_flag={class_ddl_flag}
                    setddl_flag={setclass_ddl_flag}
                    setst_ddl_flag={setst_ddl_flag}
                    setother_ddl_flag={setsection_ddl_flag}
                    disabled={!(recipient_type == 2)}
                    prefix="class"
                />
                <DDL
                    select_item={select_item}
                    remove_item={remove_item}
                    checkall={(el) => {
                        upd_state_data({
                            staff_types: el
                        })
                    }}
                    arr={department_options}
                    width_class={'w-[48%]'}
                    selected_arr={departments}
                    defaultTitle="departments"
                    title_maxLength={10}
                    title={selected_departments_names}
                    status={3}
                    ddl_flag={section_ddl_flag}
                    setddl_flag={setsection_ddl_flag}
                    setother_ddl_flag={setclass_ddl_flag}
                    disabled={!(staff_types.length == 1)}
                    prefix="section"
                />
                {/*<Select placeholder="Section.."
                            isDisabled={!(staff_types.length == 1)}
                            className="w-[48%]"
                            options={section_options}
                            value={section_id > 0 ? section_options.filter((el) => { return el.value == section_id })[0] : ""}
                            onChange={(e) => {
                                upd_state_data({ section_id: e.value });
                            }} />*/}
            </InputGroup>
            <InputGroup className="my-2">
                <Addon><Checkbox
                    checked={recipient_type == 3}
                    onClick={() => {
                        disable__ddl();
                        if (recipient_type != 3) {
                            upd_recipient_type(3);
                        }
                    }}
                /></Addon>
                <Button id="myButton" shape="none" className="w-full rounded-none"
                    disabled={!(recipient_type == 3)}
                    onClick={() => {
                        disable__ddl();
                        setIsOpen(true)
                    }}
                >
                    {
                        ((selected_user_arr.length > 0) && (selected_user_names.length > 20)) &&
                        <Tooltip title={selected_user_names}>
                            {selected_user_names.slice(0, 20) + "..more"}
                        </Tooltip>
                    }
                    {
                        ((selected_user_arr.length > 0) && !(selected_user_names.length > 20)) &&
                        selected_user_names
                    }
                    {
                        !(selected_user_arr.length > 0) &&
                        'Select staff'
                    }
                </Button>
                <Addon>
                    <Staff_table_poppup
                        upd_state_data={upd_state_data}
                        selected_user_arr={selected_user_arr}
                        to_be_sent={to_be_sent}
                        disabled={!(recipient_type == 3)}
                        dialogIsOpen={dialogIsOpen}
                        setIsOpen={setIsOpen}
                        staff_list={staff_list}
                        setstaff_list={setstaff_list}
                    /></Addon>
            </InputGroup>

            <Button className="w-full my-2" variant="solid"
                onClick={Send_Notifications}
            >
                Send Notification
            </Button>
        </div>
    )
}

export default Staff_Notification