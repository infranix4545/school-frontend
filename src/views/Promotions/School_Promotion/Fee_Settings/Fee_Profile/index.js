import React, { useEffect, useState } from 'react'
import FeeProfile from './feeProfile'
import FeeProfileTable from './feeProfileTable'
import useMediaQuery from '@mui/material/useMediaQuery';
import NavHeading from 'utilities/NavHeading';
import { get_fee_profile_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
const Fee_Profile = () => {

    const matches = useMediaQuery('(max-width:1023px)');
    const [update_data, setupdate_data] = useState('');
    const [profile_arr, setprofile_arr] = useState([]);

    const get_fee_profile = (id) => {
        get_fee_profile_api({
            class_id: id ? id : null
        }).then((res) => {
            const res_data = res.data.map((item) => {
                const new_item_flag = item.m_fees.length > 0 ? false : true;
                const m_fees = item.m_fees.length > 0 ? item.m_fees : [
                    {
                        m_fee_months: []
                    }
                ]
                return {
                    ...item,
                    m_fees: m_fees,
                    activated_change: false,
                    new_item: new_item_flag
                }
            })
            console.log(res_data);
            setprofile_arr(res_data);
        }).catch((err) => {
            OpenNotification('danger', 'Some error occured!')
            console.log(err);
        })
    };

    useEffect(get_fee_profile, []);


    return (
        <div>
            <div className='grid grid-cols-1 px-2  ' >
                {/*<div className='pt-4 pl-1 lg:col-span-2 xl:col-span-2 col-span-2 lg:pr-5 ' style={!matches ? { borderRight: '1px dashed  #e5e7eb' } : {}} >
                    {
                        update_data.id &&
                        <FeeProfile
                            update_data={update_data}
                            setupdate_data={setupdate_data}
                            setprofile_arr={setprofile_arr}
                            profile_arr={profile_arr}
                            get_fee_profile={get_fee_profile}
                        />
                    }
                    {
                        !update_data.id &&
                        <FeeProfile
                            update_data={update_data}
                            setupdate_data={setupdate_data}
                            setprofile_arr={setprofile_arr}
                            profile_arr={profile_arr}

                        />
                    }
                </div>*/}
                <div className='pt-2'>
                    <div>
                        <FeeProfileTable
                            update_data={update_data}
                            setupdate_data={setupdate_data}
                            setprofile_arr={setprofile_arr}
                            profile_arr={profile_arr}
                            get_fee_profile={get_fee_profile}
                        />

                    </div>
                </div>
            </div>
        </div>
    )
}
export default Fee_Profile

