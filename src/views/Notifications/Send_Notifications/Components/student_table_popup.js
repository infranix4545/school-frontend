import React, { useEffect, useState } from 'react'
import { Button, Dialog, FormContainer, FormItem, Select, Input, Table, InputGroup } from 'components/ui'
import { HiOutlineSearch, HiPhone, HiX } from 'react-icons/hi'
import Student_table from './Student_Table';
import { useSelector } from 'react-redux';
import { AiOutlineSearch } from 'react-icons/ai';
import { ImTable } from 'react-icons/im';

const { Tr, Th, Td, THead, TBody } = Table
const Student_table_poppup = (props) => {
    const { disabled, upd_state_data, selected_user_arr, to_be_sent, dialogIsOpen, setIsOpen } = props;
    const class_data = useSelector((state) => state.base.class_data.classes)
    const [local_data, setlocal_data] = useState([]);


    const [text, settext] = useState('');
    const [class_id, setclass_id] = useState(0);
    const [section_id, setsection_id] = useState(0);
    const [section_options, setsection_options] = useState([]);

    const openDialog = () => {
        if (!disabled) {
            setIsOpen(true);
        }
    };

    useEffect(() => {
        settext('');
        setclass_id(0);
        setsection_id(0);
        setsection_options([]);
    }, [dialogIsOpen]);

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
        console.log({local_data,user_ids});
        upd_state_data({
            selected_user_arr: [
                // ...selected_user_arr,
                ...user_ids
            ],
            to_be_sent: [
                // ...to_be_sent,
                ...fcm_ids
            ]
        });
        onDialogOk();
    }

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
                    <h5 className="">Student Tablse</h5>
                    <h5 className="flex items-center justify-center cursor-pointer"><HiX onClick={onDialogClose} /></h5>
                </div>
                <div style={{ marginTop: "10px" }}>
                    <div>
                        <div className='flex justify-around items-center'>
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
                                    <Select placeholder="Class" size={"sm"}
                                        options={class_options}
                                        onChange={(e) => {
                                            console.log(e);
                                            setclass_id(e.value);
                                            const class_Sections = class_data.filter((el) => {
                                                return el.id == e.value
                                            });
                                            setsection_options(
                                                class_Sections.length > 0 ? class_Sections[0].class_sections_tables.map((li) => {
                                                    return {
                                                        label: li.section,
                                                        value: li.id
                                                    }
                                                }) : []
                                            )
                                        }}
                                        value={class_options.length > 0 ? class_options.filter((el) => { return el.id == class_id })[0] : 0}
                                    />
                                    <Select placeholder="Section" size={"sm"}
                                        options={section_options}
                                        onChange={(e) => {
                                            console.log(e);
                                            setsection_id(e.value)
                                        }}
                                        value={section_options.length > 0 ? section_options.filter((el) => { return el.id == section_id })[0] : 0}
                                    />
                                </InputGroup>
                            </div>
                            <div className='lg:mx-0 xl:mx-0 mx-1 flex flex-col' >
                                <Button size={"sm"} icon={<HiOutlineSearch />} />
                            </div>
                        </div>
                    </div>
                    <Student_table
                        text={text}
                        class_id={class_id}
                        section_id={section_id}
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

export default Student_table_poppup