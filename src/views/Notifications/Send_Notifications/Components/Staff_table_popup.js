import React, { useEffect, useState } from 'react'
import { Button, Dialog, FormContainer, FormItem, Select, Input, Table, InputGroup } from 'components/ui'
import { HiOutlineSearch, HiPhone, HiX } from 'react-icons/hi'
import Student_table from './Student_Table';
import { useSelector } from 'react-redux';
import { AiOutlineSearch } from 'react-icons/ai';
import { ImTable } from 'react-icons/im';
import { get_staff_options_api } from 'services/SchoolService';
import Staff_table from './Staff_Table';

const { Tr, Th, Td, THead, TBody } = Table
const Staff_table_poppup = (props) => {
    const { disabled, upd_state_data, selected_user_arr, to_be_sent, dialogIsOpen, setIsOpen,staff_list, setstaff_list } = props;
    const class_data = useSelector((state) => state.base.class_data.classes)
    const [local_data, setlocal_data] = useState([]);


    const [text, settext] = useState('');
    const [staff_type, setstaff_type] = useState('');
    const [department, setdepartment] = useState('');
    const [section_options, setsection_options] = useState([]);

    const get_staffs = () => {
        get_staff_options_api({
            query: text, staff_types: staff_type ? [staff_type] : [], departments: department ? [department] : []
        }).then((res) => {
            setstaff_list(res.data);
        }).catch((err) => {
            console.log(err);
        });
    };

    const openDialog = () => {
        if (!disabled) {
            setIsOpen(true);
            get_staffs();
        }
    };

    useEffect(() => {
        settext('');
        setstaff_type(0);
        setdepartment(0);
        setsection_options([]);
    }, [dialogIsOpen]);

    useEffect(() => {
        if (dialogIsOpen) {
            get_staffs();
        }
    }, [dialogIsOpen, text, staff_type, department])

    const onDialogClose = e => {
        console.log('onDialogClose', e)
        setIsOpen(false);
        setlocal_data([]);
    }

    const onDialogOk = e => {
        console.log('onDialogOk', e)
        setIsOpen(false)
    }

    function enterKeyPressed(event) {
        // console.log(event);
        if (event.charCode == 13) {
            console.log("Enter key is pressed");
            // get_student_fee_func(reg_no);
            return true;
        } else {
            return false;
        }
    }

    const class_options = class_data?.map((el) => {
        return {
            label: el.class,
            value: el.id
        }
    })

    // console.log(class_data);

    const save_students = () => {
        const user_ids = local_data.map((el) => {
            return el.p_id
        });
        const fcm_ids = local_data.map((el) => {
            return el.fcm_id
        });
        upd_state_data({
            selected_user_arr: [
                ...selected_user_arr,
                // ...user_ids
            ],
            to_be_sent: [
                ...to_be_sent,
                // ...fcm_ids
            ]
        });
        onDialogOk();
    };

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


    return (
        <>
            <ImTable className='cursor-pointer' onClick={openDialog} size={25} />
            <Dialog
                contentClassName="p-0 overflow-hidden"
                closable={false}
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
                width={700}
            >
                <div className='px-4 flex justify-between py-3 bg-slate-50  border-t-4'>
                    <h5 className="">Staff Table</h5>
                    <h5 className="flex items-center justify-center cursor-pointer"><HiX onClick={onDialogClose} /></h5>
                </div>
                <div style={{ marginTop: "10px" }}>
                    <div>
                        <div className='flex justify-around items-center w-full px-2 gap-3'>
                            <Input
                                type="text"
                                size={"sm"}
                                className="w-3/5"
                                placeholder="Search here.."
                                value={text}
                                onChange={(e) => {
                                    settext(e.target.value)
                                }}
                            />

                            <div
                                className='lg:mx-0 xl:mx-0 mx-1 flex flex-col '>
                                <InputGroup className="">
                                    <Select placeholder="Type" size={"sm"}
                                        options={staff_options}
                                        onChange={(e) => {
                                            console.log(e);
                                            setstaff_type(e.value);
                                        }}
                                        value={staff_options.length > 0 ? staff_options.filter((el) => { return el.id == staff_type })[0] : 0}
                                    />
                                    <Select placeholder="Department" size={"sm"}
                                        isDisabled={!(staff_type > 0)}
                                        options={department_options}
                                        onChange={(e) => {
                                            setdepartment(e.value)
                                        }}
                                        value={department_options.length > 0 ? department_options.filter((el) => { return el.id == department })[0] : 0}
                                    />
                                </InputGroup>
                            </div>
                            <div className='lg:mx-0 xl:mx-0 mx-1 flex flex-col' >
                                <Button size={"sm"} icon={<HiOutlineSearch />} />
                            </div>
                        </div>
                    </div>
                    <Staff_table
                        text={text}
                        staff_type={staff_type}
                        department={department}
                        data={staff_list}
                        // setreg_no={setreg_no}
                        onDialogClose={onDialogClose}
                        selected_user_arr={selected_user_arr}
                        local_data={local_data}
                        setlocal_data={setlocal_data}
                    // save_students={save_students}
                    // get_student_fee_func={get_student_fee_func}
                    />
                </div>
                <div className="w-full flex items-center justify-end p-2">
                    <Button variant="solid" onClick={save_students}>
                        Save
                    </Button>
                </div>
            </Dialog>
        </>
    )
}

export default Staff_table_poppup