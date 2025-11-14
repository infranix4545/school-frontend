import React from 'react'
import { decryptData } from './Store_data';
import { useSelector } from 'react-redux';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';

const Get_user_data = () => {
    const user_data = decryptData(useSelector((state) => state.auth.user), SCHOOL_DATA_ENCRYPTION_KEY);
    // db_name = user_data.db_name;
    return user_data;
}


export default Get_user_data;