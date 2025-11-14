import React from 'react'
import Faculty_form from './Faculty_form'

const Faculty_message = ({ setsubmit_func, db_name }) => {
    return (
        <div className='p-4'>
            <Faculty_form db_name={db_name} setsubmit_func={setsubmit_func} />
        </div>
    )
}

export default Faculty_message