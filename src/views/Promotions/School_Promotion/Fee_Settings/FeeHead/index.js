import React, { useEffect, useState } from 'react'
import useMediaQuery from '@mui/material/useMediaQuery';
import FeeHeadForm from './FeeHeadForm';
import FeeHeadTable from './FeeHeadTable';
import { Card } from 'components/ui';
import { get_fee_headers_api } from 'services/SchoolService';
import { get_login_data_api } from 'services/AuthService';
const FeeHead = () => {
    const matches = useMediaQuery('(max-width:1023px)');
    const [header_arr, setheader_arr] = useState([])
    const [update_data, setupdate_data] = useState('')

    const get_headers = () => {
        get_fee_headers_api().then((res) => {
            console.log(res.data);
            setheader_arr(res.data)
        }).catch((err) => {
            console.log(err);
        })
    };

    useEffect(get_headers, []);



    return (
        <div>
            <div className='grid grid-cols-12 lg:grid-cols-12 xl:grid-cols-12   ' >
                <div className='pl-1  lg:col-span-4 xl:col-span-4 col-span-12 px-4' style={matches ? { borderRight: '1px dashed  #e5e7eb' } : { borderRight: '1px dashed  #e5e7eb' }} >
                    <div className='pt-4 pl-2 w-full xl:mx-auto'>
                        {
                            update_data?.id &&
                            <FeeHeadForm
                                header_arr={header_arr} setheader_arr={setheader_arr}
                                update_data={update_data} setupdate_data={setupdate_data}
                                get_headers={get_headers}
                            />
                        }

                        {
                            !update_data?.id &&
                            <FeeHeadForm
                                header_arr={header_arr} setheader_arr={setheader_arr}
                                update_data={update_data} setupdate_data={setupdate_data}
                            />
                        }

                    </div>
                </div>
                <div className='pt-4 xl:col-span-8  lg:col-span-8 col-span-12 xl:px-16 pl-0' style={matches ? { borderLeft: '1px dashed  #e5e7eb' } : { borderLeft: '1px dashed  #e5e7eb' }}>
                    <Card bodyClass="p-0 m-0  " className=" w-full rounded-none border-1 ">
                        <FeeHeadTable
                            header_arr={header_arr} setheader_arr={setheader_arr}
                            update_data={update_data} setupdate_data={setupdate_data}
                            get_headers={get_headers}
                        />
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default FeeHead