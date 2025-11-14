import React, { useEffect, useState } from 'react'
import Staff_reg_1 from './Staff_reg_page'
import { getCovertedDate } from 'utilities/Getdate'
import { useLocation } from 'react-router-dom';
import { get_staff_documents_api, get_staff_school_form_data_api } from 'services/SchoolService';
import { BASE_URL, IMG_PREFIX, STAFF_DOC_IMG_PREFIX, STU_DOC_IMG_PREFIX } from 'constants/api.constant';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import { useSelector } from 'react-redux'
import CryptoJS from 'crypto-js';

const Staff_reg = () => {
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const db_name = parsed_user_data?.db_name;
    const location = useLocation();
    const { state } = location;
    const today_date = getCovertedDate(new Date(), 'reverse');

    const [upd_data, setupd_data] = useState([]);
    const [render_flag, setrender_flag] = useState(false);
    const [initialValues, setinitialValues] = useState({});

    const initialData = {
        id: '',
        staff_type: 1,
        department: 1,
        name: '',
        password: '',
        gender: 1,
        doj: today_date,
        dob: today_date,
        blood_group: '',
        nationality: 'INDIAN',
        adhaar: null,
        pan: null,
        email: '',
        religion: '',
        category: '',
        local_address: '',
        permanent_address: '',
        local_state: '',
        local_city: '',
        permanent_state: '',
        permanent_city: '',
        local_phone: '',
        permanent_phone: '',
        local_email: '',
        permanent_email: '',
        profile_pic: '',
        father_name: '',
        profile: '',
        documents: '',
        beneficiary_name: '',
        bank_name: '',
        pass_book_img: '',
        ifsc_code: '',
        acc_num: '',
        cancelled_cheque: '',
        del_documents: [],
        staff_qualification:[],
        staff_m_classes:[],
        staff_m_subjects:[],


    };

    const get_staff_documents = () => {
        // get_staff_documents_api({ id: state?.id }).then((res) => {
        // if (upd_data.length > 0) {
        // console.log(res.data);

        setupd_data([{
            ...state,
            profile: '',
            dob: state.dob.slice(0, 10),
            doj: state.doj.slice(0, 10),
            documents: state.documents.map((li) => {
                return {
                    ...li,
                    src: BASE_URL + IMG_PREFIX + db_name + "/" + STAFF_DOC_IMG_PREFIX + "St" + state?.id + "/" + li.doc_file
                }
            }),
            del_documents: [],
            email: state.email
        }]);
        // }
        // }).catch((err) => {
        //     console.log(err);
        // })
    };

    const get_staff_school_form_data = () => {
        // get_staff_school_form_data_api().then((res) => {
            setinitialValues({
                ...initialData,
                // permanent_city: res.data?.school_state_city[0]?.city,
                // local_city: res.data?.school_state_city[0]?.city,
                // permanent_state: res.data?.school_state_city[0]?.state,
                // local_state: res.data?.school_state_city[0]?.state,
            });
        // }).catch((err) => {
        //     console.log(err);
        // });
    }

    // console.log(state);
    useEffect(() => {
        if (state?.id > 0) {
            get_staff_documents();
        }
        get_staff_school_form_data();
    }, [state]);

    return (
        <>
            {(render_flag && (upd_data.length == 0) && (initialValues?.staff_type)) && <Staff_reg_1
                initialData={initialValues}
                setupd_data={setupd_data}
                setrender_flag={setrender_flag}
                render_Flag={render_flag}
            />}
            {(!render_flag && (upd_data.length == 0) && (initialValues?.staff_type)) && <Staff_reg_1
                initialData={initialValues}
                setupd_data={setupd_data}
                setrender_flag={setrender_flag}
                render_Flag={render_flag} />}
            {upd_data.length > 0 && <Staff_reg_1 initialData={upd_data[0]}
                setupd_data={setupd_data}
                setrender_flag={setrender_flag}
                render_Flag={render_flag} />}
            <div style={{ width: "100%", height: "65px" }}></div>
        </>
    )
}

export default Staff_reg