import React from 'react'
import { MdErrorOutline } from 'react-icons/md'

const Not_found_comp = () => {
    return (
        <div
            className='flex flex-col items-center justify-center h-[200px]'
        >
            <MdErrorOutline
                size={60}
            />
            <span style={{ fontSize: "30px" }}>
                No data found
            </span>
        </div>
    )
}

export default Not_found_comp