import { Button, Checkbox, Tooltip } from 'components/ui'
import React, { useEffect, useRef, useState } from 'react'

const DDL = ({ prefix, setother_ddl_flag, disabled, ddl_flag, setddl_flag, title, arr, selected_arr, select_item, remove_item, width_class, status, defaultTitle, title_maxLength }) => {

    return (
        <div
            className={width_class + ' relative'}
            onMouseOut={() => {
                document.getElementById("myDDL" + prefix).style.display = 'none'
            }}
            onMouseOver={() => {
                document.getElementById("myDDL" + prefix).style.display = !disabled && 'block'
            }}
        >
            <Button id={"myButton" + prefix} shape="none" className="w-full rounded-none"
                disabled={disabled}
            >
                {
                    ((selected_arr.length > 0) && (title.length > title_maxLength)) &&
                    <Tooltip title={title}>
                        {title.slice(0, title_maxLength) + "..more"}
                    </Tooltip>
                }
                {
                    ((selected_arr.length > 0) && !(title.length > title_maxLength)) &&
                    title
                }
                {
                    !(selected_arr.length > 0) &&
                    defaultTitle
                }
            </Button>

            <div style={{
                display: "none",
                maxHeight: "300px",
                position: "absolute",
                top: "43px",
                width: "100%",
                zIndex: 50,
                overflowY: "auto",
                overflowX: "hidden"
            }}
                id={"myDDL" + prefix}
                className="bg-white border rounded p-2"
            >
                {
                    arr.length > 0 &&
                    arr.map((el, index) => {
                        return (
                            <div className="w-full" id={"myCheckBox" + prefix + index}>
                                <Checkbox id={"myCheckBox" + prefix + index + 'checkbox'} className="w-full" onClick={() => {
                                    if (selected_arr.includes(el.value)) {
                                        remove_item(el, status);
                                    }
                                    else {
                                        select_item(el, status)
                                    }
                                }} checked={selected_arr.includes(el.value)}>
                                    <span id={"myCheckBox" + prefix + index + 'span'} className='w-full'>{el.label}</span></Checkbox>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default DDL