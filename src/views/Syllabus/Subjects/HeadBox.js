import { Button, Card, Checkbox, Input, InputGroup } from "components/ui";
import Addon from "components/ui/InputGroup/Addon";
import React from "react";
import { HiX } from "react-icons/hi";
import OpenNotification from "utilities/ToastNotification";

const HeadBox = ({ setsubject_name, is_paid_flag, board_id, subject_name, setheader_name, board_name, setupdate_data, filter_value, setfilter_value, header_name, checkboxList, setcheckboxList, update_fee_header, create_m_subject, update_data, class_data }) => {
    const checked_box = (class_data.length > 0) && (checkboxList.length == class_data.length);
    return (
        <Card bodyClass="p-0 m-0 flex flex-col justify-between h-full" className="w-full rounded-none border-1">
            <div>
                <div className='relative' >
                    <InputGroup size="sm" >
                        <Addon className="rounded-none">
                            <Checkbox checked={checked_box} onClick={() => {
                                if (checked_box) {
                                    setcheckboxList([]);
                                }
                                else {
                                    setcheckboxList(class_data.map((li) => {
                                        return li.id
                                    }))
                                }
                            }} />
                        </Addon>
                        <Input
                            id="selectInput"
                            className="rounded-none ring-0 outline-none block w-full border-b border-solid text-sm bg-transparent text-gray-500 dark:text-gray-100"
                            placeholder="Class here.."
                            // autoFocus="autoFocus"
                            value={filter_value}
                            onChange={(e) => {
                                document.querySelector("#selectInput").autoFocus = "autoFocus"
                                setfilter_value(e.target.value);
                            }}

                        />
                    </InputGroup>

                    <div className='absolute  top-1/2 right-0 transform -translate-x-1/2 -translate-y-1/2   '>
                        <HiX className='cursor-pointer text-lg' onClick={() => { setfilter_value('') }} /></div>
                </div>

                <div>
                    <div className=' max-h-[400px] overflow-auto'>
                        <Checkbox.Group className="w-full flex justify-center items-center flex-wrap m-0 p-0 gap-y-0" onChange={(e) => {

                            setcheckboxList(e)
                            console.log(e, class_data.map((li) => {
                                return li.id
                            }));
                        }}
                            value={checkboxList}
                        >
                            {
                                class_data?.length > 0 &&
                                <>
                                    {
                                        class_data?.filter((item) => {
                                            if (filter_value) {
                                                return item.class_name.toLowerCase().includes(filter_value.toLowerCase());
                                            }
                                            else {
                                                return item;
                                            }
                                        }).map((item, index) => {
                                            return (
                                                <>
                                                    {/*<div className="w-full flex items-center justify-between px-1 border-b hover:bg-slate-100">*/}
                                                    <Checkbox
                                                        className={"w-1/4 PY-1 my-1"
                                                            // + (index == 0 ? "py-[7.2px]" : "pb-[7px]")
                                                        }
                                                        value={item.id}>
                                                        <div style={{ width: "100%" }}>
                                                            <span style={{ width: "100%", whiteSpace: "wrap" }}>{item.class_name}</span>
                                                        </div>

                                                    </Checkbox>
                                                    {/*<input
                                                                id={"input_" + item.id}
                                                                className={"w-20 border rounded text-center"}
                                                            disabled={!checkboxList.includes(item.id)} />
                                                        </div>*/}
                                                </>
                                            )
                                        })
                                    }
                                </>

                            }
                        </Checkbox.Group>
                    </div>
                </div>

            </div>
            <div className='p-1  flex items-center gap-3'>
                <Button size="sm" shape="none" style={{ width: update_data?.id ? "60%" : '100%' }} variant="solid" onClick={() => {
                    if (subject_name && board_id && checkboxList.length > 0) {
                        if (update_data?.id) {
                            update_fee_header();
                        }
                        else {
                            create_m_subject()
                        }
                    }
                    else {
                        OpenNotification('danger', 'Enter all fields');
                    }
                }}>
                    {update_data?.id ? 'Update subject' : 'Add subject'}
                </Button>
                {update_data?.id &&
                    <Button size="sm" shape="none" style={{ width: "37%", color: "#fff", backgroundColor: "red" }} onClick={() => {
                        setcheckboxList([]);
                        setheader_name('');
                        setupdate_data('');
                        setsubject_name('');
                    }}>
                        Reset
                    </Button>
                }
            </div>
        </Card >
    )
}

export default HeadBox;