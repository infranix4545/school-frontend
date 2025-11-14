import React, { useEffect, useState } from 'react'
import News_table from './Components/News_table'
import { HiOutlinePlus, HiX } from 'react-icons/hi'
import { Dialog } from 'components/ui'
import News_form from './Components/News_form'
import { get_academics_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'

const News_component = ({ db_name }) => {

    const [dialogIsOpen, setdialogIsOpen] = useState(false);
    const [state_data, setstate_data] = useState({
        title: '',
        academic_img: '',
        classes: '',
        description: '',
        class_names: '',
        image_name: ''
    });

    const upd_state_data = (key, value) => {
        setstate_data({
            ...state_data,
            [key]: value
        })
    }

    const onDialogClose = () => {
        setdialogIsOpen(false);
        setstate_data({
            title: '',
            academic_img: '',
            classes: '',
            description: '',
            class_names: '',
            image_name: ''
        })
    }

    const openDialog = (el) => {
        setdialogIsOpen(true);
        console.log({ el });
        if (el?.id > 0) {
            setstate_data({
                ...el,
                image_name: el.academic_img,
                classes: el.classes?.split(',')
            });
        }
    };

    const [academics_arr, setacademics_arr] = useState([]);

    const get_academics = () => {
        get_academics_api().then((res) => {
            if (res.data.status == 1) {
                setacademics_arr(res.data?.m_academics_resp);
            }
        }).catch((err) => {
            console.log({ err });
            // OpenNotification('danger', 'Some error occurred!!')
        })
    };

    useEffect(get_academics, []);

    return (
        <div className='w-full'>
            {/* <div className='w-full flex justify-between items-center px-4 py-1'>
                <b style={{ fontSize: '20px' }}>Academics Table</b>
                <div className='p-1 rounded border bg-white'>
                    <HiOutlinePlus
                        onClick={openDialog}
                        cursor={'pointer'}
                        size={25}
                    />
                </div>
            </div> */}
            <div className='px-4 py-1'>
                <News_table
                    openDialog={openDialog}
                    db_name={db_name}
                    upd_state_data={upd_state_data}
                    get_academics={get_academics}
                    academics_arr={academics_arr}
                    setacademics_arr={setacademics_arr}
                />
            </div>
            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
                width={650}
                height={500}
                contentClassName="p-0 "
                closable={false}
            >
                <div style={{ width: "100%" }}>
                    <div className='px-4 flex justify-between py-3 bg-slate-50  border-t-4'>
                        <h5 className="">{state_data?.id > 0 ? 'Update academics' : 'Add academics'}</h5>
                        <h5 className="flex items-center justify-center cursor-pointer">
                            <HiX onClick={onDialogClose} />
                        </h5>
                    </div>
                    <News_form
                        a_ids={academics_arr?.length > 0 &&
                            academics_arr.map((el) => {
                                return el.classes
                            }).toString().split(',')
                        }
                        get_academics={get_academics}
                        upd_state_data={upd_state_data} state_data={state_data} db_name={db_name} onDialogClose={onDialogClose} />
                </div>
            </Dialog>
        </div>
    )
}

export default News_component