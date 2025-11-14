import { Button, FormContainer, FormItem, InputGroup, Select } from 'components/ui'
import Addon from 'components/ui/InputGroup/Addon'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { get_st_marks_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'

const FilterMarks = ({ valChange, prop_data }) => {
    const [disVal, setDisVal] = useState(false);
    const { stateData, update_state_data, submit_values, reset_values, btn_flag, get_st_marks } = prop_data;
    const { exam_id, stored_exam_schedule_data, filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
    const { class_id, section_id } = filterData;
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
    };

    const get_st_marks_func = (sub_id, selected_item) => {
        get_st_marks_api({ ...filterData, subject_id: sub_id }).then((res) => {
            update_state_data({
                st_marks_arr: res.data, stored_data: res.data,
                // subject_options: res_data,
                subject_id: sub_id,
                selected_exam: selected_item.schedule_id,
                selected_exam_obj: {
                    min_marks: selected_item.min_marks,
                    max_marks: selected_item.max_marks
                }
            });
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occured!');
        })
    }


    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id
        }
    });

    // const exam_options = exam_schedules.map((el)=>{
    //     return
    // })

    return (
        <>
            <div className='col-span-1 '>



                <div className='flex center justify-between  items-center gap-3 m-2'>



                    <div className='flex center items-center gap-3'>

                        <InputGroup className="mb-0">
                            <Select
                                className="w-56"
                                placeholder={<span className='text-[14px] font-normal'> Class </span>}
                                options={class_options}
                                value={class_id ? class_options.filter((li) => { return li.value == class_id }) : ""}
                                onChange={(e) => {
                                    update_state_data({
                                        filterData: {
                                            class_id: e.value,
                                            section_id: ''
                                        },
                                        exam_schedules: [],
                                        selected_exam: ''
                                    });
                                    get_Sections(e.value);
                                }}
                                size="sm"
                            />

                            <Select
                                className="w-32"
                                size="sm"
                                placeholder={<span className='text-[14px] font-normal'> Sec </span>}
                                options={section_list}
                                value={section_id ? section_list.filter((li) => { return li.value == section_id }) : ""}
                                onChange={(e) => {
                                    update_state_data({
                                        filterData: {
                                            ...filterData,
                                            section_id: e.value
                                        }
                                    });
                                }}
                            />
                        </InputGroup>

                        <Select
                            className="w-56"
                            placeholder={<span className='text-[14px] font-normal'> Exam </span>}
                            options={exam_schedules}
                            value={exam_id ? exam_schedules.filter((li) => { return li.value == exam_id })[0] : ""}
                            onChange={(e) => {
                                // if (e.exam_type == 1) {
                                //     get_st_marks(e);
                                // }
                                // else {
                                const sub_arr = stored_exam_schedule_data.filter((li) => {
                                    return li.exam_id == e.value
                                }).map((li) => {
                                    return {
                                        label: li.m_subject_table.subject,
                                        value: li.m_subject_table.id,
                                        schedule_id: li.id,
                                        min_marks: li.min_marks,
                                        max_marks: li.max_marks
                                    }
                                })

                                // console.log({ sub_arr });
                                update_state_data({
                                    exam_id: e.value,
                                    subject_options: sub_arr,
                                    st_marks_arr: [],
                                    stored_data: [],
                                    subject_id: 0
                                    // selected_exam: e.value,
                                    // selected_exam_obj: e
                                });
                                // }
                            }}
                            size="sm"
                        />

                        <Select
                            className="w-56"
                            // isDisabled={selected_exam_obj?.exam_type == 1}
                            placeholder={<span className='text-[14px] font-normal'>Subject </span>}
                            options={subject_options}
                            value={subject_id ? subject_options.filter((li) => { return li.value == subject_id })[0] : ""}
                            onChange={(e) => {
                                get_st_marks_func(e.value, e);
                                // update_state_data({
                                //     subject_id: e.value
                                // });
                            }}
                            size="sm"
                        />

                    </div>
                    <div className='flex items-center gap-3' >

                        <Button variant="solid" color="red-600" size="sm" disabled={btn_flag} onClick={reset_values} ><span className='m-3'>

                            Reset
                        </span>
                        </Button>
                        <Button variant="solid" size="sm" disabled={btn_flag} onClick={submit_values}><span className='m-3'>

                            Save
                        </span>
                        </Button>
                    </div>

                </div>


            </div>


        </>
    )
}

export default FilterMarks