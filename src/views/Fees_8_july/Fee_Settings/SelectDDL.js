import React, { useEffect, useState } from 'react'
import { Button, Checkbox, Input, Select, Tabs, } from 'components/ui'

const SelectDDL = () => {
    const [flag, setflag] = useState(false)

    const [select_arr, setselect_arr] = useState([
        {
            value: "Battery not working"
        },
        {
            value: "Screen not working"
        },
        {
            value: "Network not working"
        },
        {
            value: "Speaker not working"
        },
        {
            value: "Buttons not working"
        },
    ]);

    const [inputVal, setinputVal] = useState('')
    const [selected_arr, setselected_arr] = useState([])
    const [checked_arr, setchecked_arr] = useState([])

    useEffect(() => {
        if (inputVal == '') {
            setflag(false)
        }
    }, [inputVal])

    return (
        <div>
            <div className='w-full relative'>
                <Input size="sm" value={inputVal} onClick={() => {
                    setflag(true)
                }} onChange={(e) => {
                    setinputVal(e.target.value);

                }} />
                {
                    flag &&
                    <div className='absolute w-full px-1' style={{ backgroundColor: "#fff" }}>
                        <Checkbox.Group className="w-full m-0 p-0 gap-y-0" vertical
                            value={checked_arr}
                            onChange={(e) => {
                                console.log(e);
                                setchecked_arr(e)
                            }}
                        >
                            {
                                select_arr.length > 0 &&
                                select_arr.filter((item) => {
                                    if (inputVal) {
                                        return (
                                            item.value.toLowerCase().includes(inputVal.toLowerCase())
                                            &&
                                            !selected_arr.includes(item.value)
                                        )
                                    }
                                    else {
                                        return !selected_arr.includes(item.value);
                                    }
                                }).map((item, index) => {
                                    return (
                                        <Checkbox key={index} value={item.value} className="flex items-center rounded-none py-1 w-full  cursor-pointer user-select border-b ">
                                            {item.value}
                                        </Checkbox>
                                    )
                                })
                            }
                        </Checkbox.Group>
                        <Button className="w-full" size="sm" variant="solid" onClick={() => {
                            setselected_arr([...checked_arr, ...selected_arr]);
                            setchecked_arr([]);
                            setinputVal('');
                            setflag(false);
                        }}>Save</Button>
                    </div>
                }
            </div>
            {
                selected_arr.length > 0 &&
                <div className="mb-6 px-2">
                    <span className="text-sm text-slate-500 font-mono mb-3 dark:text-slate-400">
                        Complaints
                    </span>
                    <ul className="list-disc list-inside">
                        {
                            selected_arr.map((item, index) => {
                                return (
                                    <li key={index}>
                                        {item}
                                    </li>
                                )
                            })
                        }

                    </ul>
                </div>
            }
        </div >
    )
}

export default SelectDDL;

