import React, { useEffect, useState } from 'react'
import { HiX } from 'react-icons/hi'
import { Dialog } from 'components/ui'
import Facilities_table from './Components/Facilities_table'
import Facilities_form from './Components/Facilities_form'
import { get_facilities_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import Upd_media from './Components/UploadMedia'

const Facilities = ({ db_name }) => {

    const [dialogIsOpen, setdialogIsOpen] = useState(false);
    const [state_data, setstate_data] = useState({
        title: '',
        description: '',
        facility_img: '',
        image_name: '',
        facility_icon: '',
        icon_name: ''
    });

    const upd_state_data = (key, value) => {
        setstate_data({
            ...state_data,
            [key]: value
        })
    };

    const onDialogClose = () => {
        setdialogIsOpen(false);
        setstate_data({
            title: '',
            facility_img: '',
            image_name: '',
            facility_icon: ''
        })
    };

    const openDialog = (el) => {
        setdialogIsOpen(true);        
        setmedia_dialog(false)
        setstate_data({
            title: '',
            description: '',
            facility_img: '',
            image_name: '',
            facility_icon: ''
        })
        if (el?.id > 0) {
            setstate_data({
                ...el,
                image_name: el.facility_img,
                icon_name: el.facility_icon
            });
        }
    };

    const [facility_arr, setfacility_arr] = useState([]);

    const get_facilities = () => {
        get_facilities_api().then((res) => {
            if (res.data.status == 1) {
                setfacility_arr(res.data?.m_facilities_resp);
            }
        }).catch((err) => {
            OpenNotification('danger', 'Some error occurred!!')
        })
    };

    useEffect(get_facilities, []);
    const [upd_data, setupd_data] = useState([]);
    const [media_dialog, setmedia_dialog] = useState(false);
    return (
        <div className='w-full'>
            <div className='w-full flex justify-between items-center px-4 py-1'>
                {/* <b style={{ fontSize: '20px' }}>Facilty Table</b> */}
                {/* <div className='p-1 rounded border bg-white'>
                    <HiOutlinePlus
                        onClick={openDialog}
                        cursor={'pointer'}
                        size={25}
                    />
                </div> */}
            </div>
            <div className='px-4 py-1'>
                <Facilities_table
                    openDialog={openDialog}
                    db_name={db_name}
                    upd_state_data={upd_state_data}
                    get_facilities={get_facilities}
                    setfacility_arr={setfacility_arr}
                    facility_arr={facility_arr}
                    setmedia_dialog={setmedia_dialog}
                    upd_data={upd_data}
                    setupd_data={setupd_data}
                    setIsOpen={setdialogIsOpen}

                />
            </div>

            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
                width={650}
                contentClassName="p-0 overflow-hidden"
                closable={false}
            >
                {media_dialog && upd_data.length > 0 ? (
                    <Upd_media
                        onDialogClose={onDialogClose}
                        setIsOpen={setdialogIsOpen}
                        setmedia_dialog={setmedia_dialog}
                        initialData={upd_data[0]}
                        setupd_data={setupd_data}
                        get_facilities={get_facilities}
                    />
                ) : (
                    <div style={{ width: "100%" }}>
                        <div className='px-4 flex justify-between py-3 bg-slate-50 border-t-4'>
                            <h5 className="">
                                {state_data?.id > 0 ? 'Update facility' : 'Add facility'}
                            </h5>
                            <h5 className="flex items-center justify-center cursor-pointer">
                                <HiX onClick={onDialogClose} />
                            </h5>
                        </div>
                        <Facilities_form
                            get_facilities={get_facilities}
                            upd_state_data={upd_state_data}
                            state_data={state_data}
                            db_name={db_name}
                            onDialogClose={onDialogClose}
                        />
                    </div>
                )}

            </Dialog>
        </div>
    )
}

export default Facilities