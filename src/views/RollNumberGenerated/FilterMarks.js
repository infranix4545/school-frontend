import { Button, FormContainer, FormItem, Input, InputGroup, Select, Tooltip } from 'components/ui'
import Addon from 'components/ui/InputGroup/Addon'
import React, { useEffect, useRef, useState } from 'react'
import { FcCheckmark } from 'react-icons/fc'
import { HiCheck } from 'react-icons/hi'
import { useSelector } from 'react-redux'
import { get_st_marks_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import check from "assets/images/check.jpg"
import { MdOutlineFileDownload, MdOutlineFileUpload } from 'react-icons/md'
import { useReactToPrint } from 'react-to-print'
import MarksEntryPdf from './MarksEntryPdf'
import { FiUpload } from "react-icons/fi";
const FilterMarks = ({ valChange, prop_data }) => {
    const [disVal, setDisVal] = useState(false);
    const { stateData, update_state_data, submit_values, reset_values, btn_flag, get_st_marks } = prop_data;
    const { stored_data, schedule_id, exam_dates, exam_type, exam_id, stored_exam_schedule_data, filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
    const { class_id, section_id } = filterData;
    const [section_list, setsection_list] = useState([]);
    const class_data = useSelector((state) => state.base.class_data.classes);

    const CustomOption = ({ innerProps, label, data, selectProps, isSelected, isDisabled }) => {
        const { themeColor } = selectProps
        return (
            <div
                className={`select-option ${isSelected && 'selected'} ${isDisabled && 'disabled'}`}
                {...innerProps}
            >
                <span className="ml-2">{data.div_el}</span>
                {isSelected && <HiCheck className={`text-${themeColor} dark:text-white text-xl`} />}
            </div>
        )
    }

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

    const get_st_marks_func = (sub_id, selected_item, sub_selected) => {
        // console.log({ sub_id, selected_item });
        update_state_data({ st_marks_arr: [], stored_data: [] });
        get_st_marks_api({ ...filterData, exam_schedule_id: selected_item.schedule_id }).then((res) => {

            update_state_data({
                st_marks_arr: res.data, stored_data: res.data,
                // subject_options: res_data,
                subject_id: sub_id,
                selected_exam: selected_item.schedule_id,
                schedule_id: selected_item.schedule_id,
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
    const ref_p = useRef();
    const [print_flag, setprint_flag] = useState(false);

    const generatepdf = useReactToPrint({
        documentTitle: "Marks Entry",
        content: () => ref_p.current,
        onAfterPrint: () => setprint_flag(false),
    });

    useEffect(() => {
        if (print_flag && ref_p.current) {
            generatepdf();
        }
    }, [print_flag]);

    const create_pdf = () => {
        setprint_flag(true);
    };
    
    return (
        <>
            <div className='col-span-1 '>
                <div className='flex center justify-between  items-center gap-3 mx-2 my-1'>
                    <div className='flex center items-center gap-3'>

                        <InputGroup className="mb-0">
                            <Select
                                className="w-[120px]"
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
                                className="w-[80px]"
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

                    </div>

                    <div style={{ position: "absolute", top: "-10000px" }}>
                        {print_flag && <MarksEntryPdf st_marks_arr={st_marks_arr} ref={ref_p}  selected_exam_obj={selected_exam_obj}/>}
                    </div>
                    <div className='flex items-center gap-1' >
                        <Input
                            size="sm"
                            placeholder="Search here.."
                            onChange={(e) => {
                                if (e.target.value) {
                                    const filtered_data = st_marks_arr.filter((li) => {
                                        const st_data = li.student;
                                        const text = e.target.value.toLowerCase();
                                        return (JSON.stringify(li.s_reg_no).toLowerCase().includes(text)) || (st_data?.name.toLowerCase().includes(text)) | (st_data?.father_name.toLowerCase().includes(text))
                                    });
                                    update_state_data({
                                        st_marks_arr: filtered_data
                                    })
                                }
                                else {
                                    update_state_data({
                                        st_marks_arr: stored_data
                                    })
                                }
                            }}
                        />
                       
                    </div>

                </div>


            </div>


        </>
    )
}

export default FilterMarks