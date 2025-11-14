import React, { useState } from 'react'
import Banner_form from './Banner_form'

const Logo_and_Banner = ({ setsubmit_func, db_name }) => {

    return (
        <div className='w-full h-full'>
            <div className='w-full flex items-center gap-4 flex-wrap p-4'>
                <Banner_form setsubmit_func={setsubmit_func} db_name={db_name} />
            </div>
        </div>
    )
}

export default Logo_and_Banner