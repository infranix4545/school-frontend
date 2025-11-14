import React, { useEffect, useState } from 'react'
import useMediaQuery from '@mui/material/useMediaQuery';
import Class_Form from './Class_Form';
import Class_Table from './Class_Table';
import { Button, Card, Select } from 'components/ui';
import { copy_fee_data_api, get_fee_headers_api, get_fee_installments_api, get_fee_profile_api, get_m_boards_api, get_m_classes_api, import_classes_from_board_api, save_all_m_classes_api } from 'services/SchoolService';
import NavHeading from 'utilities/NavHeading';
import Create_board from './Create_board';
import OpenNotification from 'utilities/ToastNotification';
import { setClasses } from 'store/base/classSlice';
import { Get_classes } from 'utilities/Get_classes';
const Master_classes = () => {
    const matches = useMediaQuery('(max-width:1023px)');
    const [update_data, setupdate_data] = useState('')
    const [header_arr, setheader_arr] = useState([]);
    const [board_id, setboard_id] = useState('')
    const [class_arr, setclass_arr] = useState([]);
    const [class_number, setclass_number] = useState(null);
    const [stored_class_arr, setstored_class_arr] = useState([]);
    const [board_options, setboard_options] = useState([]);
    const [import_b_options, setimport_b_options] = useState([]);
    const [source_board, setsource_board] = useState('');

    const add_board_option = {
        label: <div className='text-center font-semibold text-blue-600' >
            New Board +
        </div>,
        value: 'add'
    }

    const [dialogIsOpen, setIsOpen] = useState(false);
    const [board_name, setboard_name] = useState('');
    const [stored_classes, setstored_classes] = useState([])

    const openDialog = () => {
        setclass_number(null);
        setIsOpen(true)
    }

    const onDialogClose = (e) => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = (e) => {
        console.log('onDialogOk', e)
        setIsOpen(false)
    }

    const get_boards = () => {
        get_m_boards_api().then((res) => {
            const resp_data = res.data.map((el) => {
                return {
                    label: el.board_name,
                    value: el.id
                }
            })
            setboard_options(
                [
                    ...resp_data,
                    add_board_option
                ]
            );
            setimport_b_options(resp_data);
        }).catch((err) => {
            console.log(err);
        })
    };



    useEffect(() => {
        get_boards();
    }, []);

    const get_classes = () => {
        setclass_arr([]);
        get_m_classes_api({ board_id }).then((res) => {
            if ((res.data.length == 0) && class_number > 0) {
                const arr = []
                for (let index = 0; index < class_number; index++) {
                    arr.push({
                        class_name: '',
                        class_serial: index + 1,
                        board_id
                    });
                    setclass_arr(arr);
                    setstored_classes(arr);
                    if (index == (class_number - 1)) {
                        setclass_number(0);
                    }
                    // console.log(arr);
                }
            }
            else {
                const non_pre_primary_classes = res.data.filter((li) => {
                    return li.class_serial >= 1
                }).length;
                const resp_data = [
                    ...res.data,
                    {
                        class_name: '',
                        class_serial: non_pre_primary_classes + 1,
                        board_id
                    }
                ]
                setclass_arr(resp_data);
                setstored_classes(resp_data)
            }
            setstored_class_arr(res.data);
        }).catch((err) => {
            console.log(err);
        })
    }

    useEffect(() => {
        if (board_id) {
            get_classes();
        }
        else {
            setclass_arr([]);
            setstored_classes([]);
        }
    }, [board_id]);

    const save_classes = () => {
        const stored_c_ids = stored_class_arr.map((li) => { return li.id });
        const c_ids = class_arr.map((li) => { return li.id });
        const c_arr = class_arr.map((li) => {
            const id_elem = li.id > 0 ? { id: li.id } : {};
            return {
                ...li,
                ...id_elem
            }
        })
        const new_classes = c_arr.filter((li) => {
            return !li.id && (li.class_name != '');
        });
        const upd_classes = c_arr.filter((li) => {
            return (li.id > 0) && stored_c_ids.includes(li.id);
        });
        const del_classes = stored_class_arr.filter((li) => {
            return !(c_ids.includes(li.id))
        });

        const update_classes = [
            ...del_classes.map((li) => {
                return {
                    ...li,
                    deleted: true
                }
            }),
            ...upd_classes
        ];

        const all_classes = [...new_classes, ...update_classes];
        if (all_classes.length > 0) {
            save_all_m_classes_api({ new_classes, update_classes }).then((res) => {
                OpenNotification('success', 'Saved all classes!');
                get_classes();
            }).catch((err) => {
                console.log(err);
            })
        }
        else {
            OpenNotification('danger', 'Enter atleast one class!')
        }
    };

    function arraysAreEqual(arr1, arr2) {
        if ((stored_class_arr.length == 0) && (board_id > 0)) {
            return false;
        }
        if (class_arr[class_arr.length - 1]?.class_name != '') {
            return false;
        }
        if (arr1.length !== arr2.length) {
            return false;
        }

        for (let i = 0; i < arr1.length; i++) {
            if (arr1[i] !== arr2[i]) {
                return false;
            }
        }

        return true;
    }

    useEffect(() => {
        console.log({ s: stored_class_arr, c: class_arr.slice(0, -1) });
        if (stored_class_arr != class_arr.slice(0, -1)) {
            // setbtn_flag(false);
        }
    }, [class_arr])
    const btn_flag = arraysAreEqual(stored_class_arr, class_arr.slice(0, -1));
    console.log(btn_flag);

    const import_classes_from_board = () => {
        import_classes_from_board_api({ source_board }).then((res) => {
            if (res.data.status == 1) {
                const arr_data = res.data.result.map((el) => {
                    return {
                        class_name: el.class_name,
                        class_serial: el.class_serial,
                        board_id
                    }
                })
                setclass_arr([...arr_data, {
                    class_name: '',
                    class_serial: arr_data.length + 1,
                    board_id
                }]);
                setstored_classes([...arr_data, {
                    class_name: '',
                    class_serial: arr_data.length + 1,
                    board_id
                }]);
                // OpenNotification('success', 'Successfully imported classes!')
            }
            else {
                OpenNotification('danger', 'Some error occured!')
            }
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occured!')
        })
    };

    useEffect(() => {
        if (source_board > 0) {
            import_classes_from_board();
        }
    }, [source_board]);

    const genuine_class_arr = stored_classes.filter((el) => {
        return el.id > 0
    });



    return (
        <div>
            <NavHeading heading="MASTER CLASSES" />
            <Create_board dialogIsOpen={dialogIsOpen} onDialogClose={onDialogClose}
                board_name={board_name} setboard_name={setboard_name}
                setboard_options={setboard_options} board_options={board_options}
                setboard_id={setboard_id}
                class_number={class_number}
                setclass_number={setclass_number}
                setimport_b_options={setimport_b_options}
                import_b_options={import_b_options}
            />
            <div className='grid grid-cols-12 lg:grid-cols-12 xl:grid-cols-12   ' >
                <div className='pt-4 hidden lg:block lg:col-span-2  ' >
                </div>
                <div className='pt-4 col-span-12 lg:col-span-12  xl:px-16 pl-0' >
                    <div className='flex items-center justify-between'>
                        <div className="flex items-center gap-3">
                            <Select
                                placeholder="Select Board"
                                size="sm"
                                className="w-[300px]"
                                options={board_options}
                                value={board_options.length > 0 ? board_options.filter((el) => { return el.value == board_id })[0] : ''}
                                onChange={(e) => {
                                    if (e.value == 'add') {
                                        openDialog();
                                    }
                                    else {
                                        setboard_id(e.value);
                                    }
                                }}
                            />
                            {
                                (board_id > 0) && !(genuine_class_arr.length > 0) &&
                                <Select
                                    placeholder="Import from another board"
                                    size="sm"
                                    className="w-[300px]"
                                    options={import_b_options.filter((el) => {
                                        return el.value != board_id
                                    })}
                                    value={import_b_options.length > 0 ? import_b_options.filter((el) => { return el.value == source_board })[0] : ''}
                                    onChange={(e) => {
                                        setsource_board(e.value)
                                    }}
                                />
                            }

                        </div>
                        <div className='flex items-center gap-1.5'>
                            <Button size="sm" variant="solid" color="red-600" disabled={btn_flag} onClick={get_classes}>Reset</Button>
                            <Button size="sm" variant="solid" disabled={btn_flag} onClick={save_classes}>Save</Button>
                        </div>
                    </div>
                    <Card bodyClass="p-0 m-0  " className=" w-full rounded-none border-1 mt-2 ">
                        <Class_Table
                            class_arr={class_arr}
                            setclass_arr={setclass_arr}
                            board_id={board_id}
                            openDialog={openDialog}
                            stored_classes={stored_classes}
                        />
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default Master_classes