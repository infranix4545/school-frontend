import { Button, Checkbox, Tooltip } from 'components/ui'
import React, { useEffect, useRef, useState } from 'react'

const St_DDL = ({ ddl_flag, setddl_flag, title, arr, selected_arr, select_item, remove_item, width_class, status, defaultTitle, title_maxLength }) => {
    // const [ddl_flag, setddl_flag] = useState(false)

    document.onclick = (event) => {
        // console.log(e.target);
        const checkboxes_div = arr.length > 0 ?
            arr.map((el, index) => {
                return document.querySelector("#myCheckBox_st" + index)
            }) : [];
        const checkboxes_span = arr.length > 0 ?
            arr.map((el, index) => {
                return document.querySelector("#myCheckBox_st" + index + 'span')
            }) : [];
        const checkboxes = arr.length > 0 ?
            arr.map((el, index) => {
                return document.querySelector("#myCheckBox_st" + index + 'checkbox')
            }) : [];
        // console.log(event.target);
        // console.log('Button');
        // console.log(document.querySelector('#myButton_st'));
        // console.log({ flag: event.target == document.querySelector('#myButton_st') });

        if ((event.target == document.querySelector('#myButton_st')) || (event.target == document.querySelector('#selectSpan_st'))) {
            if (ddl_flag) {
                // setddl_flag(false);
                setddl_flag(false);
            }
            else {
                console.log(arr);
                setddl_flag(true);

            }
        }
        else if ((event.target != document.querySelector('#myDDL_st')) && (!checkboxes.includes(event.target)) && (!checkboxes_div.includes(event.target)) && (!checkboxes_span.includes(event.target))) {
            // The click occurred inside the div but not on the button
            // Place your function call here
            // console.log('Clicked inside the div but not on the button');
            setddl_flag(false);

        }
    };

    // console.log({ arr });

    return (
        <div
            className={width_class + ' relative'}
        >
            <Button id="myButton_st" shape="none" className="w-full rounded-none" >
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
            {ddl_flag && (
                <div style={{
                    maxHeight: "300px",
                    position: "absolute",
                    top: "48px",
                    width: "100%",
                    zIndex: 50
                }}
                    id="myDDL_st"
                    className="bg-white border rounded p-2"
                >
                    {
                        arr.length > 0 &&
                        arr.map((el, index) => {
                            return (
                                <div className="w-full" id={"myCheckBox_st" + index}>
                                    <Checkbox id={"myCheckBox_st" + index + 'checkbox'} className="w-full" onClick={() => {
                                        if (selected_arr.includes(el.value)) {
                                            remove_item(el, status);
                                        }
                                        else {
                                            select_item(el, status)
                                        }
                                    }} checked={selected_arr.includes(el.value)}>
                                        <span id={"myCheckBox_st" + index + 'span'} className='w-full'>{el.label}</span></Checkbox>
                                </div>
                            )
                        })
                    }
                </div>
            )
            }
        </div>
    )
}

export default St_DDL