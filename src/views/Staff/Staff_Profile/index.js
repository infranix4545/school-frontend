import { BASE_URL, IMG_PREFIX, STAFF_DOC_IMG_PREFIX, STU_DOC_IMG_PREFIX } from 'constants/api.constant';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { get_staff_documents_api, get_student_profile_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
import S_Profile from './S_Profile';
import NavHeading from 'utilities/NavHeading';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import { useSelector } from 'react-redux'
import CryptoJS from 'crypto-js';

const Staff_Profile = () => {
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const db_name = parsed_user_data?.db_name;
    const { state } = useLocation();
    const [student_data, setstudent_data] = useState([])


    const get_staff_documents = () => {
        // get_staff_documents_api({ id: state?.id }).then((res) => {
            // console.log(res.data);
            setstudent_data([{
                ...state,
                documents: state.staff_documents.map((li) => {
                    return {
                        ...li,
                        src: BASE_URL + IMG_PREFIX + db_name+"/" + STAFF_DOC_IMG_PREFIX + "St" + state?.id + "/" + li.doc_file
                    }
                })
            }])
        // }).catch((err) => {
        //     console.log(err);
        // })
    };

    useEffect(() => {
        get_staff_documents();
    }, [])

    return (
        <>
            <NavHeading heading={"STAFF PROFILE"} />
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

export default Staff_Profile