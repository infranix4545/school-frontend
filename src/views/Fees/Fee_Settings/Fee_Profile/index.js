import React, { useEffect, useState } from 'react'
import FeeProfile from './feeProfile'
import FeeProfileTable from './feeProfileTable'
import useMediaQuery from '@mui/material/useMediaQuery';
import NavHeading from 'utilities/NavHeading';
import { get_fee_profile_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
const Fee_Profile = ({ stored_arr, profile_arr, setprofile_arr, get_fee_profile,profile_clone_arr }) => {

    const matches = useMediaQuery('(max-width:1023px)');
    const [update_data, setupdate_data] = useState('');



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
                            stored_arr={stored_arr}
                            profile_clone_arr={profile_clone_arr}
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

