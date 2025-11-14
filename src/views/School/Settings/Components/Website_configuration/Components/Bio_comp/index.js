import React from 'react'
import Bio_form from './Bio_form'

const Bio_comp = ({ setsubmit_func, db_name }) => {
    return (
        <div className='p-4'>
            <Bio_form db_name={db_name} setsubmit_func={setsubmit_func} />
        </div>
    )
}

export default Bio_comp