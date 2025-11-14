import { Select } from 'components/ui'
import React from 'react'
import { useSelector } from 'react-redux';

const Subject_filter = ({ class_id, setclass_id, class_arr,board_id }) => {

    const class_options = class_arr.length > 0 && [{
        label: 'All',
        value: 0
    }, ...class_arr.map((li) => {
        return {
            label: li.class_name,
            value: li.id
        }
    })]


    return (
        <>
            <Select size="sm"
                className="w-[180px]"
                placeholder="Select class.."
                isDisabled={!board_id}
                options={class_options}
                value={(class_options.length > 0 && class_id) ? class_options.filter((li) => { return li.value == class_id })[0] : ""}
                onChange={(e) => {
                    setclass_id(e.value);
                }} />
        </>
    )
}

export default Subject_filter