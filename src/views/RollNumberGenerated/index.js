import React, { useEffect, useState } from 'react'
import FilterMarks from './FilterMarks'
import MarksTable from './MarksTable'
import NavHeading from 'utilities/NavHeading';
import { get_exam_api, get_exam_schedule_api, get_exams_and_schedule_api, get_exams_subjects_api, get_st_marks_api, get_student_table_list, get_subjects_api, submit_st_marks_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
import concat_array from 'utilities/Concat_array';
import { Button } from 'components/ui';

const RollNumberGenerated = () => {

    const [valChange, setValChange] = useState('');

    const handleChange = (e) => {
        console.log(e.target.value);
        setValChange(e.target.value)
    }

    const [stateData, setstateData] = useState({
        exam_type: '',
        exam_id: '',
        subject_id: '',
        st_marks_arr: [],
        stored_data: [],
        exam_schedules: [],
        exam_dates: [],
        subject_options: [],
        selected_exam: '',
        selected_exam_obj: {},
        // exam_id: '',
        exam_options: [],
        filterData: {
            class_id: '',
            section_id: ''
        },
        stored_exam_schedule_data: []
    });

    const { filterData, selected_exam, subject_id, st_marks_arr, stored_data, selected_exam_obj } = stateData;
    const { class_id } = filterData;
    const { section_id } = filterData;
    const btn_flag = (stored_data.length == 0) || (stored_data == st_marks_arr);



    const get_st_marks = (exam_item) => {
        update_state_data({ st_marks_arr: [] });
        const s_id = exam_item?.subject_id || subject_id;
        const selected_exam_query = exam_item ? { selected_exam_obj: exam_item, selected_exam: exam_item?.value } : {};
        get_st_marks_api({ ...filterData, subject_id: s_id }).then((res) => {
            update_state_data({
                st_marks_arr: res.data,
                stored_data: res.data,
                subject_id: s_id,
                ...selected_exam_query
            });
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occured!');
        })
    };

    const get_exam_schedule = () => {
        get_exams_and_schedule_api({ ...filterData, subject_id }).then((res) => {

            const resp_data = res.data.map((el) => {
                const date_range_string = (el.exam_type != 1) ? (el.exam_schedules.length > 1 ? (el.exam_schedules[0].date_of_exam + ' to ' + el.exam_schedules[el.exam_schedules.length - 1].date_of_exam) : el.exam_schedules[0].date_of_exam) : '';

                // const sub_arr = concat_array(res.data.filter())

                return {
                    value: el.id,
                    label: el.exam_name,
                    div_el: <div>
                        <span style={{ fontWeight: "600" }}>{el.exam_name}</span><br />
                        <span style={{ fontSize: "12px" }}> {date_range_string}</span>
                    </div>,
                    exam_type: el.exam_type
                    // max_marks: el.max_marks,
                    // min_marks: el.min_marks,
                    // exam_type: el.exam.exam_type,
                    // subject_id: el.m_subject_table.id,
                    // exam_id: el.exam.id,

                    // date_of_exam: el.date_of_exam
                }
            });
            console.log({ resp_data });
            const schedule_data = res.data.map((li) => {
                return li.exam_schedules
            })
            update_state_data({ exam_schedules: resp_data, stored_exam_schedule_data: concat_array(schedule_data) });
        }).catch((err) => {
            console.log(err);
        })
    };

    const get_exams = () => {
        get_exam_api().then((res) => {
            update_state_data({
                exam_options: res.data.map((li) => {
                    const sched_data = li.exam_schedules[0]
                    return {
                        label: li.exam_name,
                        value: li.id,

                    }
                })
            })
        }).catch((err) => {
            console.log(err);
        })
    };


    const get_subjects = () => {
        const exam_obj = { id: selected_exam }
        // const exam_obj = { exam_id: selected_exam_obj?.exam_id, date_of_exam: selected_exam_obj?.date_of_exam }
        get_exams_subjects_api(exam_obj).then((res) => {
            const res_data = res.data.map((li) => {
                // const sched_data = li.exam_schedules[0];
                return {
                    value: li.id,
                    label: li.subject
                }
            });
            // get_st_marks_api({ ...filterData, subject_id: res_data[0].value }).then((res) => {
            //     update_state_data({
            //         st_marks_arr: res.data, stored_data: res.data,
            //         subject_options: res_data,
            //         subject_id: res_data[0].value,
            //     });
            // }).catch((err) => {
            //     console.log(err);
            //     OpenNotification('danger', 'Some error occured!');
            // })
            update_state_data({

            });
        }).catch((err) => {
            console.log(err);
        })
    };



    useEffect(() => {
        if (section_id > 0) {
            // get_exam_schedule();
        }
    }, [section_id]);

    useEffect(() => {
        if (selected_exam > 0) {
            // get_subjects();
        }
        else {
            update_state_data({ selected_exam_obj: {}, subject_options: [], subject_id: '', exam_schedules: [] })
        }
    }, [selected_exam]);

    useEffect(() => {
        if ((subject_id > 0)) {
            // get_st_marks();
        }
        else {
            update_state_data({ st_marks_arr: [], stored_data: [] })
        }
    }, [subject_id]);

    const submit_values = () => {

        const st_marks_array = [].concat(...st_marks_arr.map((el) => {
            return el.student_marks;
        }));

        const stored_data_array = [].concat(...stored_data.map((el) => {
            return el.student_marks;
        }));

        const new_values = st_marks_array.filter((el) => {
            return !(el.id > 0) && ((el.obtained_marks > 0) || (el.absent == true))
        });

        // const new_vals = new_values.map((li)=>{
        //     return {
        //         ...li,
        //         promotion_id:,

        //     }
        // })

        const old_values = st_marks_array.filter((el) => {
            return (el.id > 0)
        });

        const current_arr = st_marks_array.map((li) => {
            return li.id
        })

        const del_values = stored_data_array.filter((li) => {
            return !(current_arr.includes(li.id));
        });


        submit_st_marks_api({ new_values, old_values, del_values, first_time: old_values.length == 0 }).then((res) => {
            if (res.data.status == 1) {
                OpenNotification('success', 'Successfully entered marks!');
                // get_exams();
                get_st_marks();
            }
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occured')
        })

    }

    const reset_values = () => {
        // setexam_arr(stored_data);
        update_state_data({ st_marks_arr: [] });
        setTimeout(() => {
            update_state_data({ st_marks_arr: stored_data });
        }, 50);
    }



    const update_state_data = (upd_data) => {
        setstateData({
            ...stateData,
            ...upd_data
        })
    }

    const [student_list, setstudent_list] = useState([])
    const prop_data = {
        stateData,
        update_state_data,
        submit_values,
        reset_values,
        btn_flag,
        get_st_marks,
        student_list
    };
    useEffect(() => {
        if (section_id != 0)
            get_student_table_list({
                class_text: class_id ? JSON.stringify(class_id) : "",
                section_text: section_id ? JSON.stringify(section_id) : "",
            })
                .then((res) => {
                    if (res.data?.rows.length > 0) {

                        setstudent_list(res?.data?.rows)
                    } else {
                        OpenNotification(
                            "danger",
                            "Please enter a correct registration number"
                        );

                    }
                })
                .catch((err) => {
                    console.log(err);
                });
    }, [section_id])
    return (
        <>
            <NavHeading heading="ASSIGN ROLL NUMBERS" />
            <div className='grid grid-cols-1'>
                <FilterMarks valChange={valChange} prop_data={prop_data} />
                <MarksTable prop_data={prop_data} handleChange={handleChange} valChange={valChange} setValChange={setValChange} />
                <div className='w-full px-2'  >
                    <div className='flex items-center justify-end pr-2 mt-2 bg-white pt-3 pb-2 gap-3' >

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

export default RollNumberGenerated