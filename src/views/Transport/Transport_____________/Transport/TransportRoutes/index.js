import React from 'react'
import useMediaQuery from '@mui/material/useMediaQuery';
import Profile from './Profile';
import Routestable from './Routestable';
import TransportRoutForm from './TransportRoutForm';
const TransportRoutes = () => {
    const matches = useMediaQuery('(max-width:1023px)');
    return (
        <>
            <div> <Profile /></div>
            <div className='grid grid-cols-2 lg:grid-cols-5 xl:grid-cols-10 mb-5  ' style={{ marginTop: "-2px" }} >
                {!matches &&
                    <div className='lg:col-span-2 xl:col-span-5 col-span-2  lg:pr-5 xl:px-5 pr-0' style={!matches ? { borderRight: '2px dashed  #e5e7eb' } : {}} >

                        <TransportRoutForm />
                    </div>
                }
                <div className='xl:col-span-5 lg:col-span-3 col-span-2 lg:pl-5 xl:px-5 pl-0' style={!matches ? {} : {}}>
                    <div>
                        <Routestable />
                    </div>
                </div>

            </div>
        </>
    )
}

export default TransportRoutes