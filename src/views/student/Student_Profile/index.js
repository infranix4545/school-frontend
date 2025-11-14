import { BASE_URL, IMG_PREFIX, STU_DOC_IMG_PREFIX } from 'constants/api.constant';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { get_student_profile_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
import S_Profile from './S_Profile';
import NavHeading from 'utilities/NavHeading';

const Student_Profile = () => {
    const { state } = useLocation();
    const [student_data, setstudent_data] = useState({})
    const get_student_profile = () => {
        get_student_profile_api({ reg_no: state?.id }).then((result) => {
            const st_data = result.data.map((el) => {
                return {
                    ...el,
                    class_name: el?.promotion_table?.class_name,
                    section_name: el?.promotion_table?.section_name,
                    documents: el?.student_documents.length > 0 && el?.student_documents.map((li) => {
                        return {
                            type: li.type,
                            src: BASE_URL + IMG_PREFIX + STU_DOC_IMG_PREFIX + li.doc_file
                        }
                    })
                }
            })
            setstudent_data(st_data);
        }).catch((err) => {
            OpenNotification('danger', 'Some error occured!')
            console.log(err);
        })
    }
    useEffect(() => {
        get_student_profile();
    }, [])
console.log("STTAE", state)
    return (
        <>
            <NavHeading heading={"STUDENT PROFILE"} />
            {
                student_data.length > 0 &&
                <S_Profile
                    values={student_data[0]}
                    state={state}
                />
            }

        </>
    )
}

export default Student_Profile