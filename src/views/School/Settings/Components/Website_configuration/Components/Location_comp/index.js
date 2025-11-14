import React from 'react'
import Location_form from './Location_form'

const Location_comp = ({ setsubmit_func }) => {
    return (
        <div className='w-full'>
            <div className='w-full flex items-center flex-wrap gap-4 px-4'>
                <Location_form setsubmit_func={setsubmit_func} />
            </div>
            <div className='w-full h-[100px]'></div>
        </div>
    )
}

export default Location_comp