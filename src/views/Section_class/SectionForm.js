import React, { useState, useMemo, useEffect } from 'react'
import { Input, Button, FormItem, FormContainer, Select } from 'components/ui'
import { Field, Form, Formik } from 'formik'
import { borderColors } from 'utilities/color';
import { create_class, update_class } from 'services/SchoolService';
import { setClasses } from 'store/base/classSlice';
import { useDispatch, useSelector } from 'react-redux';
import OpenNotification from 'utilities/ToastNotification';
const SectionForm = (props) => {
    const { onDialogOk, update_data } = props;
    const [up_sections, setup_sections] = useState(update_data?.class_sections_tables);


    const [upd_section_names, set_Sec] = useState((up_sections && up_sections.length > 0) ? up_sections?.map((item) => {
        return item.section;
    }) : [])

    const dispatch = useDispatch();
    const [sectiontest, setSectionTest] = useState(up_sections?.length > 0 ? up_sections?.length : 1)
    const [className, setclassName] = useState(update_data ? update_data.class : '')
    // const options = [];
    const [options, setoptions] = useState([])
    // const [options, setoptions] = useState([])
    // const test = (e) => {
    //     setSectionTest(e.target.value)
    // }

    const sectionItem = useMemo(() => {
        options.splice(0, options.length);
        for (let i = 0; i < sectiontest; i++) {
            const id = parseInt(i) + 1;

            options.push(
                <Input
                    type="text"
                    id={"section" + id}
                    onChange={(e) => {
                        document.querySelector("#section" + id).value = e.target.value;
                    }}
                    autoComplete="off"
                    name="hello"
                    placeholder=""
                    style={{ width: '5.3rem', margin: '2px' }
                    } />
            );
        };
        return options;
    }, [sectiontest]);

    useEffect(() => {
        up_sections?.length > 0 &&
            up_sections.map((item, index) => {
                const id = parseInt(index) + 1;
                document.querySelector("#section" + id).value = item?.section;
            })
        setup_sections([]);
    }, [])

    const class_data = useSelector((state) => state.base.class_data.classes);
    const store_data = useSelector((state) => state.base);
    


    const create_class_func = () => {
        const section_data = options.map((item, index) => {
            const id = parseInt(index) + 1;
            return document.querySelector("#section" + id).value
        })
        if (className == '') {
            OpenNotification('danger', 'Enter class name')
        }
        else if (section_data.length == 0 || (section_data.length == 1 && section_data[0] == '')) {
            OpenNotification('danger', 'Enter atleast one section')
        }
        else {
            const data = {
                class_name: className,
                sections: section_data,
                board_id: class_data[0]?.board_id
            }
            create_class(data).then((res) => {
                onDialogOk();
                dispatch(setClasses([{
                    "id": res.data.class_response.id,
                    "class": className,
                    "class_sections_tables": res.data.section_response
                }, ...class_data]))
            }).catch((err) => {
                console.log(err);
            })
        }
    }

    const update_class_func = () => {
        const section_data = options?.map((item, index) => {
            const id = parseInt(index) + 1;
            return document.querySelector("#section" + id).value
        })
        if (className == '') {
            OpenNotification('danger', 'Enter class name')
        }
        else if (section_data.length == 0 || (section_data.length == 1 && section_data[0] == '')) {
            OpenNotification('danger', 'Enter atleast one section')
        }
        else {
            const data = {
                id: update_data.id,
                class_name: className,
                section_data,
                upd_section_names,
                upd_data: update_data?.class_sections_tables,
                new_sections: section_data.filter((item) => {
                    return item != '' && !upd_section_names.includes(item);
                }),
                del_sections: update_data?.class_sections_tables?.filter((item) => {
                    return !section_data.includes(item.section)
                })?.map((item) => {
                    return item.id
                })
            }



            update_class(data).then((res) => {
                const new_data = class_data.map((item) => {
                    if (item.id == update_data.id) {
                        return {
                            ...item,
                            "class": className,
                            "class_sections_tables": [...item.class_sections_tables.filter((el) => {
                                return !data.del_sections.includes(el.id)
                            }), ...res.data.section_response]
                        }
                    }
                    else {
                        return item;
                    }
                });

                dispatch(setClasses(
                    new_data
                ))
                onDialogOk();
            }).catch((err) => {
                console.log(err);
            })
        }
    }

    return (
        <div >
            <Formik>
                <Form>
                    <FormContainer className=" grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-2  mb-0">
                        <FormItem
                            className="m-0 whitespace-nowrap col-span-1"
                            asterisk
                            label="Class"
                        >
                            <Input input="text" value={className} placeholder="Enter Class.." onChange={(e) => {
                                // setSectionTest(sectiontest)
                                setclassName(e.target.value);
                                // console.log(options.length);
                            }} />
                        </FormItem>
                        <FormItem
                            className="  m-0  whitespace-nowrap col-span-1"
                            // layout={matches ? "vertical" : "horizontal"}
                            asterisk
                            label="Section Number"
                        >
                            <Input type="text" autoComplete="off" name="name" placeholder="Enter Section" onChange={(e) => {
                                setSectionTest(e.target.value)
                            }} value={sectiontest} />
                        </FormItem>
                    </FormContainer>
                    <FormContainer >
                        <FormItem
                            className="m-0 mt-5  w-full"
                            style={options.length >= 1 ? {} : { display: 'none' }}
                            asterisk
                            label="Enter Section"
                        >
                            <div className=' flex  flex-wrap pl-2 py-1 ' style={options.length >= 1 ? { maxHeight: '28vh', border: '1px dashed #c7c9cd', overflowY: 'auto', borderRadius: '8px' } : { display: 'none', }}>
                                {
                                    sectionItem
                                }
                            </div>
                        </FormItem>
                        <div className='h-full pt-3  flex justify-end ' >
                            <Button variant="solid" disabled={options.length < 1} onClick={() => {
                                if (update_data) {
                                    update_class_func();
                                }
                                else {
                                    create_class_func()
                                }
                            }} type="button" size={"sm"}>Save</Button>
                        </div>
                    </FormContainer>
                </Form>
            </Formik>
        </div>
    )
}

export default SectionForm