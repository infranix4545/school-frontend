import React, { useEffect, useState } from 'react'
import FilterMarks from './FilterMarks'
import MarksTable from './MarksTable'
import NavHeading from 'utilities/NavHeading';
import { get_exam_api, get_exam_schedule_api, get_exams_and_schedule_api, get_exams_subjects_api, get_st_marks_api, get_subjects_api, submit_st_marks_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
import concat_array from 'utilities/Concat_array';
import { Button } from 'components/ui';
import check from "assets/images/check.jpg"

const Marks_Entry = () => {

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



    // const get_st_marks = (exam_item) => {
    //     update_state_data({ st_marks_arr: [] });
    //     const s_id = exam_item?.subject_id || subject_id;
    //     const selected_exam_query = exam_item ? { selected_exam_obj: exam_item, selected_exam: exam_item?.value } : {};
    //     get_st_marks_api({ ...filterData, subject_id: s_id }).then((res) => {
    //         update_state_data({
    //             st_marks_arr: res.data,
    //             stored_data: res.data,
    //             subject_id: s_id,
    //             ...selected_exam_query
    //         });
    //     }).catch((err) => {
    //         console.log(err);
    //         OpenNotification('danger', 'Some error occured!');
    //     })
    // };
    function mergeMarksIntoStudents(students, marks = []) {
        if (!Array.isArray(students)) return [];
        if (!Array.isArray(marks) || marks.length === 0) {
            // no marks for this subject -> clear all
            return students.map(st => ({ ...st, student_marks: [] }));
        }

        // O(1) lookup for marks
        const marksMap = new Map(marks.map(m => [m.promotion_id, m]));

        return students.map(st => {
            const mark = marksMap.get(st.id);
            return {
                ...st,
                student_marks: mark ? [mark] : []
            };
        });
    }



    const get_st_marks = (exam_item, marks) => {
        update_state_data({ st_marks_arr: [] }); // This is safe now because helper merges state

        const s_id = exam_item?.subject_id || subject_id;
        const selected_exam_query = exam_item
            ? { selected_exam_obj: exam_item, selected_exam: exam_item?.value }
            : {};

        get_st_marks_api({ ...filterData, subject_id: s_id })
            .then((res) => {
                update_state_data({
                    st_marks_arr: mergeMarksIntoStudents(res?.data, marks),
                    stored_data: res.data,
                });
            })
            .catch((err) => {
                console.log(err);
                OpenNotification('danger', 'Some error occurred!');
            });
    };

    // const get_exam_schedule = () => {
    //     get_exams_and_schedule_api({ ...filterData, subject_id }).then((res) => {

    //         const resp_data = res.data.map((el) => {
    //             let date_range_string = '';

    //             if (el.exam_type != 1 && Array.isArray(el.exam_schedules) && el.exam_schedules.length > 0) {
    //                 // Extract only valid dates
    //                 const validDates = el.exam_schedules
    //                     .map(s => s?.date_of_exam)
    //                     .filter(d => d && !isNaN(new Date(d)));

    //                 if (validDates.length > 0) {
    //                     // Sort dates chronologically
    //                     validDates.sort((a, b) => new Date(a) - new Date(b));

    //                     const firstDate = validDates[0];
    //                     const lastDate = validDates[validDates.length - 1];

    //                     // If only one date → just use it
    //                     date_range_string = (firstDate === lastDate)
    //                         ? firstDate
    //                         : `${firstDate} to ${lastDate}`;
    //                 }
    //             }


    //             // const date_range_string = (el.exam_type != 1) ? (el.exam_schedules.length > 1 ? (el.exam_schedules[0].date_of_exam + ' to ' + el.exam_schedules[el.exam_schedules.length - 1].date_of_exam) : el.exam_schedules[0].date_of_exam) : '';
    //             const formatDateRange = (range) => {
    //                 if (!range) return "";

    //                 const [start, end] = range.split(" to ");

    //                 const format = (dateStr) => {
    //                     if (!dateStr) return "";
    //                     const date = new Date(dateStr);
    //                     if (isNaN(date)) return "";
    //                     const day = date.getDate().toString().padStart(2, "0");
    //                     const month = date.toLocaleString("en-GB", { month: "short" }).toUpperCase();
    //                     return { formatted: `${day}-${month}`, dateObj: date };
    //                 };

    //                 // Only one date → just return it
    //                 if (!end) {
    //                     const s = format(start);
    //                     return s.formatted;
    //                 }

    //                 // Two dates → ensure smaller date first
    //                 const s = format(start);
    //                 const e = format(end);
    //                 if (!s.dateObj || !e.dateObj) {
    //                     return s.formatted || e.formatted || "";
    //                 }

    //                 return s.dateObj <= e.dateObj
    //                     ? `${s.formatted} to ${e.formatted}`
    //                     : `${e.formatted} to ${s.formatted}`;
    //             };


    //             // const sub_arr = concat_array(res.data.filter())

    //             return {
    //                 value: el.id,
    //                 label: el.exam_name,
    //                 div_el: <div>
    //                     <span style={{ fontWeight: "600" }}>{el.exam_name}</span><br />
    //                     {/* <span style={{ fontSize: "12px" }}> {date_range_string}</span> */}
    //                     <span style={{ fontSize: "12px" }}>
    //                         {formatDateRange(date_range_string)}
    //                     </span>
    //                 </div>,
    //                 exam_type: el.exam_type
    //                 // max_marks: el.max_marks,
    //                 // min_marks: el.min_marks,
    //                 // exam_type: el.exam.exam_type,
    //                 // subject_id: el.m_subject_table.id,
    //                 // exam_id: el.exam.id,

    //                 // date_of_exam: el.date_of_exam
    //             }
    //         });
    //         const schedule_data = res.data.map((li) => {
    //             return li.exam_schedules
    //         })

    //         update_state_data({ exam_schedules: resp_data, stored_exam_schedule_data: concat_array(schedule_data) });
    //         get_st_marks();
    //     }).catch((err) => {
    //         console.log(err);
    //     })
    // };
    function removeDuplicateLabels(array) {
        const uniqueLabels = {};
        return array.filter(obj => {
            if (!uniqueLabels.hasOwnProperty(obj.label)) {
                uniqueLabels[obj.label] = true;
                return true;
            }
            return false;
        });
    }
    // const get_exam_schedule = () => {
    //     get_exams_and_schedule_api({ ...filterData, subject_id })
    //         .then((res) => {
    //             const resp_data = res.data.map((el) => {
    //                 let date_range_string = '';

    //                 if (el.exam_type !== 1 && Array.isArray(el.exam_schedules) && el.exam_schedules.length > 0) {
    //                     const validDates = el.exam_schedules
    //                         .map(s => s?.date_of_exam)
    //                         .filter(d => d && !isNaN(new Date(d)));

    //                     if (validDates.length > 0) {
    //                         validDates.sort((a, b) => new Date(a) - new Date(b));
    //                         const firstDate = validDates[0];
    //                         const lastDate = validDates[validDates.length - 1];
    //                         date_range_string = (firstDate === lastDate) ? firstDate : `${firstDate} to ${lastDate}`;
    //                     }
    //                 }

    //                 const formatDateRange = (range) => {
    //                     if (!range) return "";
    //                     const [start, end] = range.split(" to ");

    //                     const format = (dateStr) => {
    //                         if (!dateStr) return "";
    //                         const date = new Date(dateStr);
    //                         if (isNaN(date)) return "";
    //                         const day = date.getDate().toString().padStart(2, "0");
    //                         const month = date.toLocaleString("en-GB", { month: "short" }).toUpperCase();
    //                         return { formatted: `${day}-${month}`, dateObj: date };
    //                     };

    //                     if (!end) {
    //                         const s = format(start);
    //                         return s.formatted;
    //                     }

    //                     const s = format(start);
    //                     const e = format(end);
    //                     if (!s.dateObj || !e.dateObj) {
    //                         return s.formatted || e.formatted || "";
    //                     }

    //                     return s.dateObj <= e.dateObj
    //                         ? `${s.formatted} to ${e.formatted}`
    //                         : `${e.formatted} to ${s.formatted}`;
    //                 };

    //                 return {
    //                     value: el.id,
    //                     label: el.exam_name,
    //                     div_el: (
    //                         <div>
    //                             <span style={{ fontWeight: "600" }}>{el.exam_name}</span><br />
    //                             <span style={{ fontSize: "12px" }}>
    //                                 {formatDateRange(date_range_string)}
    //                             </span>
    //                         </div>
    //                     ),
    //                     exam_type: el.exam_type
    //                 };
    //             });

    //             const schedule_data = res.data.map((li) => li.exam_schedules);

    // update_state_data({
    //     exam_schedules: resp_data,
    //     stored_exam_schedule_data: concat_array(schedule_data)
    // });


    //             get_st_marks(); // Now it won't reset exam_schedules
    //         })
    //         .catch((err) => {
    //             console.log(err);
    //         });
    // };

    const get_exam_schedule = () => {
        get_exams_and_schedule_api({ ...filterData, subject_id })
            .then((res) => {
                if (!res.data || res.data.length === 0) {
                    update_state_data({
                        exam_schedules: [],
                        stored_exam_schedule_data: [],
                        exam_id: 0,
                        subject_id: 0,
                        schedule_id: 0,
                        subject_options: [],
                        exam_dates: []
                    });
                    return;
                }
                const resp_data = res.data.map((el) => {
                    let date_range_string = '';

                    if (el.exam_type !== 1 && Array.isArray(el.exam_schedules) && el.exam_schedules.length > 0) {
                        const validDates = el.exam_schedules
                            .map(s => s?.date_of_exam)
                            .filter(d => d && !isNaN(new Date(d)));

                        if (validDates.length > 0) {
                            validDates.sort((a, b) => new Date(a) - new Date(b));
                            const firstDate = validDates[0];
                            const lastDate = validDates[validDates.length - 1];
                            date_range_string = (firstDate === lastDate) ? firstDate : `${firstDate} to ${lastDate}`;
                        }
                    }

                    const formatDateRange = (range) => {
                        if (!range) return "";
                        const [start, end] = range.split(" to ");

                        const format = (dateStr) => {
                            if (!dateStr) return "";
                            const date = new Date(dateStr);
                            if (isNaN(date)) return "";
                            const day = date.getDate().toString().padStart(2, "0");
                            const month = date.toLocaleString("en-GB", { month: "short" }).toUpperCase();
                            return { formatted: `${day}-${month}`, dateObj: date };
                        };

                        if (!end) {
                            const s = format(start);
                            return s.formatted;
                        }

                        const s = format(start);
                        const e = format(end);
                        if (!s.dateObj || !e.dateObj) {
                            return s.formatted || e.formatted || "";
                        }

                        return s.dateObj <= e.dateObj
                            ? `${s.formatted} to ${e.formatted}`
                            : `${e.formatted} to ${s.formatted}`;
                    };

                    return {
                        value: el.id,
                        label: el.exam_name,
                        div_el: (
                            <div>
                                <span style={{ fontWeight: "600" }}>{el.exam_name}</span><br />
                                <span style={{ fontSize: "12px" }}>
                                    {formatDateRange(date_range_string)}
                                </span>
                            </div>
                        ),
                        exam_type: el.exam_type
                    };
                });
                const firstScheduleItem = resp_data[0];

                const schedule_data = concat_array(res.data.map((li) => li.exam_schedules));
                // console.log("schedule_data", schedule_data);

                // ✅ Pick first exam
                const firstExam = resp_data[0];
                const exam_id = firstExam?.value || 0;
                const exam_type = firstExam?.exam_type || 0;

                // ✅ Get subjects for first exam
                const subject_options = removeDuplicateLabels(
                    schedule_data
                        .filter((li) => li.exam_id === exam_id)
                        .map((li) => ({
                            label: li.m_subject_table.subject,
                            value: li.m_subject_table.id,
                            schedule_id: li.id,
                            min_marks: li.min_marks,
                            max_marks: li.max_marks,
                            marks: li?.marks
                        })).sort((a, b) => a?.label?.localeCompare(b?.label))
                );

                // ✅ Pick first subject
                const firstSubject = subject_options[0] || {};
                const subject_id = firstSubject.value || 0;

                // ✅ Get exam dates for this subject (if exam_type == 1)
                const exam_dates = exam_type === 1
                    ? schedule_data
                        .filter((li) => li.exam_id === exam_id && li.m_subject_table.id === subject_id)
                        .map((li) => ({
                            label: li.date_of_exam,
                            div_el: (
                                <div className="flex justify-between items-center w-[115px]">
                                    <span style={{ fontWeight: li.marks_entered === true ? "600" : "300" }}>
                                        {li.date_of_exam}
                                    </span>
                                    {li.marks_entered === true && <img src={check} style={{ height: "15px" }} />}
                                </div>
                            ),
                            value: li.id,
                            subject_id: subject_id,
                            schedule_id: li.id,
                            min_marks: li.min_marks,
                            max_marks: li.max_marks,
                            marks_entered: li.marks_entered,
                        }))
                    : [];

                const firstSchedule = exam_dates.length > 0 ? exam_dates[0].value : 0;
                // console.log("firstExam", schedule_data);
                // console.log("concat_array(schedule_data)", concat_array(schedule_data));log
                // console.log("subject_options", subject_options);


                // ✅ Update state in one go
                update_state_data({
                    exam_schedules: resp_data,
                    stored_exam_schedule_data: concat_array(schedule_data),
                    exam_id,
                    exam_type,
                    subject_options,
                    subject_id,
                    exam_id: firstScheduleItem?.value,
                    selected_exam_obj: {
                        min_marks: firstSubject.min_marks || 0,
                        max_marks: firstSubject.max_marks || 0
                    }
                });

                // ✅ Trigger marks fetch for first selected combination
                // get_st_marks()
                if (exam_type == 1 && firstSchedule) {
                    get_st_marks(null, firstSubject?.marks);
                } else if (subject_id) {
                    get_st_marks(null, firstSubject?.marks);
                }
            })
            .catch((err) => {
                console.log(err);
            });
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
            get_exam_schedule();
        }
    }, [section_id]);

    // useEffect(() => {
    //     if (selected_exam > 0) {
    //         // get_subjects();
    //     }
    //     else {
    //         update_state_data({ selected_exam_obj: {}, subject_options: [], subject_id: '', exam_schedules: [] })
    //     }
    // }, [selected_exam]);

    // useEffect(() => {
    //     if ((subject_id > 0)) {
    //         // get_st_marks();
    //     }
    //     else {
    //         update_state_data({ st_marks_arr: [], stored_data: [] })
    //     }
    // }, [subject_id]);

    // console.log("st_marks_array",st_marks_arr);

    function updateStudentMarksFromBackend(st_marks_arr, backendData) {
        if (!Array.isArray(st_marks_arr)) return [];

        // Create a map from backend data for O(1) access
        const backendMap = new Map(
            backendData.map(item => [item.promotion_id, item])
        );

        return st_marks_arr.map(student => {
            const backendMark = backendMap.get(student.id);

            // Update marks if backend has data for this student
            const updatedStudentMarks = backendMark ? [{ ...backendMark }] : student.student_marks || [];

            // Destructure to remove marks_status_flag
            const { marks_status_flag, ...rest } = student;

            return {
                ...rest,
                student_marks: updatedStudentMarks
            };
        });
    }

    // Usage


    const submit_values = () => {



        const st_marks_array = [].concat(
            ...st_marks_arr?.slice(0, 9)
                ?.filter((item) => item?.marks_status_flag)
                .map((el) => {
                    return el.student_marks.map((mark) => ({
                        ...mark,
                        marks_status_flag: el.marks_status_flag,
                        exam_schedule_id: stateData?.subject_options.filter((li) => { return li.value == subject_id })[0]?.schedule_id, // add this line
                        id: mark?.id
                    }));
                })
        );
        const filteredStudents = st_marks_arr
            // Step 1: only students where outer flag != "unchanged"
            .filter(student => student.marks_status_flag !== "unchanged")
            // Step 2: transform their student_marks
            .map(student => {
                const validMarks = (student.student_marks || []).filter(m => {
                    const isAbsent = m.absent === true;
                    const hasValidMarks = m.obtained_marks !== null && m.obtained_marks >= 0;

                    // ✅ include "updated" rows with id and null marks also
                    const isUpdatedWithNull =
                        student.marks_status_flag === "updated" &&
                        m.id &&
                        m.obtained_marks === null;

                    return (
                        m.exam_schedule_id === "" &&
                        (isAbsent || hasValidMarks || isUpdatedWithNull)
                    );
                });

                // Update exam_schedule_id inside each valid mark
                const updatedMarks = validMarks.map(m => ({
                    ...m,
                    exam_schedule_id:
                        stateData?.subject_options.find(li => li.value == subject_id)
                            ?.schedule_id,
                }));

                return { student_marks: updatedMarks };
            })
            // Step 3: only keep students that have valid marks after filtering
            .filter(student => student.student_marks.length > 0);

        const isInvalid = filteredStudents?.some((item) =>
            item?.student_marks?.some(
                (li) => li?.obtained_marks > selected_exam_obj?.max_marks
            )
        );

        if (isInvalid) {
            OpenNotification("danger", "Obtained marks cannot be greater than Maximum marks");
            return;
        }

        submit_st_marks_api({ st_marks_array: filteredStudents }).then((res) => {
            if (res.data.status == 1) {
                OpenNotification('success', 'Successfully entered marks!');
                // get_st_marks();
                const submittedMarks = res.data.data; // array of marks with ids

                const updatedSubjectOptions = stateData?.subject_options.map(subject => {
                    // Check if this subject is the one we just submitted
                    const isUpdatedSubject = submittedMarks.some(
                        mark => mark.subject_id === subject.value
                    );

                    if (!isUpdatedSubject) return subject; // skip subjects not updated

                    // Update marks array for this subject
                    const updatedMarks = subject.marks?.map(existingMark => {
                        const newMark = submittedMarks.find(
                            m => m.promotion_id === existingMark.promotion_id
                        );
                        return newMark ? { ...existingMark, ...newMark } : existingMark;
                    }) || [];

                    // If marks array was empty, just use the submittedMarks for this subject
                    const finalMarks =
                        updatedMarks.length > 0 ? updatedMarks : submittedMarks.filter(m => m.subject_id === subject.value);

                    return {
                        ...subject,
                        marks: finalMarks
                    };
                });
                // const updatedStMarksArr = st_marks_arr.map(student => {
                //     // Find all submitted marks for this student
                //     const newMarksForStudent = submittedMarks.filter(m => m.promotion_id === student.student.st_id);

                //     if (newMarksForStudent.length === 0) return student;

                //     // Remove existing marks for the same subject_ids that are being resubmitted
                //     const submittedSubjectIds = newMarksForStudent.map(m => m.subject_id);
                //     const otherMarks = (student.student_marks || []).filter(
                //         m => !submittedSubjectIds.includes(m.subject_id)
                //     );

                //     // Add new marks (replacing old ones)
                //     const updatedMarks = [
                //         ...otherMarks,
                //         ...newMarksForStudent.map(m => ({
                //             ...m,
                //             exam_schedule_id: m.exam_schedule_id,
                //             promotion_id: student.id,
                //             subject_id: m.subject_id,
                //         }))
                //     ];

                //     return {
                //         ...student,
                //         student_marks: updatedMarks
                //     };
                // });
                const updatedStudents = updateStudentMarksFromBackend(st_marks_arr, submittedMarks);
                // update_state_data({});

                update_state_data({
                    subject_options: updatedSubjectOptions,
                    st_marks_arr: updatedStudents
                });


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



    // const update_state_data = (upd_data) => {
    //     setstateData({
    //         ...stateData,
    //         ...upd_data
    //     })
    // }
    const update_state_data = (newValues) => {
        setstateData(prev => ({
            ...prev,
            ...newValues
        }));
    };


    const prop_data = {
        stateData,
        update_state_data,
        submit_values,
        reset_values,
        btn_flag,
        get_st_marks
    };

    return (
        <>
            <NavHeading heading="MARKS ENTRY" />
            <div className='grid grid-cols-1'>
                {/* <div>
                    <span style={{ fontSize: "18px", color: "#6E7176" }}>
                        Records {"(" + st_marks_arr?.length + ")"}
                    </span> */}
                <FilterMarks valChange={valChange} prop_data={prop_data} />
                {/* </div> */}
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

export default Marks_Entry