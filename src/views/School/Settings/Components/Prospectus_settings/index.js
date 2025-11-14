import React, { useEffect, useState } from 'react'
import Prosp_form from './Prosp_form'
import Prosp_table from './Prosp_table'
import useMediaQuery from '@mui/material/useMediaQuery';
import NavHeading from 'utilities/NavHeading';
import { get_m_prospectus_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';

const Prospectus_settings = () => {

    const [propspectus_arr, setpropspectus_arr] = useState([]);
    const [stored_arr, setstored_arr] = useState([]);

    const get_m_prospectus = (classes, status, func) => {
        get_m_prospectus_api({ classes }).then((res) => {
            console.log({res:res.data.result});
            setpropspectus_arr(res.data.result);
            // console.log(res.data);
            if (status == 'add') {
                // func();
                setstored_arr(res.data.result);
                // get_m_prospectus_count_api(classes);
            }
            else if (status == 'upd') {
                setstored_arr(res.data.result);
            }
            else if (stored_arr.length == 0) {
                setstored_arr(res.data.result);
            }
            // setprofile_arr(res.data)
        }).catch((err) => {
            OpenNotification('danger', 'Some error occured!')
            console.log(err);
        })
    }

    const matches = useMediaQuery('(max-width:1023px)');

    const [update_data, setupdate_data] = useState('')
    const [classes, setclasses] = useState(update_data?.id ? update_data.classes.split(',') : []);
    const [deposit_month, setdeposit_month] = useState(update_data?.id ? update_data.deposit_month : '');

    useEffect(get_m_prospectus, []);

    return (
        <div>
            <div className='grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 px-2  ' >
                <div className='pt-4 pl-1 lg:col-span-2 xl:col-span-2 col-span-2 lg:pr-5 ' style={!matches ? { borderRight: '1px dashed  #e5e7eb' } : {}} >
                    {
                        update_data?.id &&
                        <Prosp_form
                            stored_arr={stored_arr}
                            p_arr={propspectus_arr}
                            setpropspectus_arr={setpropspectus_arr}
                            update_data={update_data}
                            setupdate_data={setupdate_data}
                            get_m_prospectus={get_m_prospectus}
                            classes={classes}
                            setclasses={setclasses}
                            deposit_month={deposit_month}
                            setdeposit_month={setdeposit_month}
                        />
                    }
                    {
                        !update_data?.id &&
                        <Prosp_form
                            stored_arr={stored_arr}
                            p_arr={propspectus_arr}
                            setpropspectus_arr={setpropspectus_arr}
                            update_data={update_data}
                            setupdate_data={setupdate_data}
                            get_m_prospectus={get_m_prospectus}
                            classes={classes}
                            setclasses={setclasses}
                            deposit_month={deposit_month}
                            setdeposit_month={setdeposit_month}
                        />
                    }
                </div>
                <div className='xl:col-span-3 lg:col-span-2 col-span-2 lg:pl-5 ' style={!matches ? { borderLeft: '1px dashed  #e5e7eb' } : {}}>
                    <div>
                        <Prosp_table
                            stored_arr={stored_arr}
                            propspectus_arr={propspectus_arr}
                            setpropspectus_arr={setpropspectus_arr}
                            update_data={update_data}
                            setupdate_data={setupdate_data}
                            get_m_prospectus={get_m_prospectus}
                            classes={classes}
                            setclasses={setclasses}
                            deposit_month={deposit_month}
                            setdeposit_month={setdeposit_month}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Prospectus_settings

