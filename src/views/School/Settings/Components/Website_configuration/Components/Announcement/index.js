import React, { useEffect, useState } from 'react'
// import News_table from './Components/News_table'
import { HiOutlinePlus, HiX } from 'react-icons/hi'
import { Dialog } from 'components/ui'
// import News_form from './Components/News_form'
import { get_announcement_api, get_news_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import Announcement_table from './Components/Announcement_table'
import Announcement_form from './Components/Announcement_form'

const Announcement_component = ({ db_name }) => {

    const [dialogIsOpen, setdialogIsOpen] = useState(false);
    const [state_data, setstate_data] = useState({
        description: '',
        announcement_date: '',
        link: '',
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
            description: '',
            announcement_date: '',
            link: '',
        })
    }

    const openDialog = (el) => {
        setdialogIsOpen(true);
        console.log({ el });
        if (el?.id > 0) {
            setstate_data({
                ...el,
                image_name: el.news_img
            });
        }
    };

    const [announcement_arr, set_announcement_arr] = useState([]);

    const get_announcement = () => {
        get_announcement_api().then((res) => {
            if (res.data.success) {

                set_announcement_arr(res.data.data);
            }
        }).catch((err) => {
            console.log({ err });
            OpenNotification('danger', 'Some error occurred!!')
        })
    };

    useEffect(get_announcement, []);

    return (
        <div className='w-full'>
            <div className='w-full flex justify-between items-center px-4 py-1'>
                {/* <b style={{ fontSize: '20px' }}>Announcement Table</b> */}
                {/* <div className='p-1 rounded border bg-white'>
                    <HiOutlinePlus
                        onClick={openDialog}
                        cursor={'pointer'}
                        size={25}
                    />
                </div> */}
            </div>
            {/* <div className='px-4 py-1'>
                <News_table
                    openDialog={openDialog}
                    db_name={db_name}
                    upd_state_data={upd_state_data}
                    news_arr={news_arr}
                    setnews_arr={setnews_arr}
                    get_news={get_news}
                />
            </div> */}
            <div className='px-4 py-1'>
                <Announcement_table
                    openDialog={openDialog}
                    db_name={db_name}
                    announcements={announcement_arr}
                    setAnnouncements={set_announcement_arr}
                    get_announcements={get_announcement}
                    update_announcementstatus_api={upd_state_data}

                />
            </div>
            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
                width={600}
                height={450}
                contentClassName="p-0 overflow-hidden"
                closable={false}
            >
                <div style={{ width: "100%" }}>
                    <div className='px-4 flex justify-between py-3 bg-slate-50  border-t-4'>
                        <h5 className="">{state_data?.id > 0 ? 'Update Announcement' : 'Add Announcement'}</h5>
                        <h5 className="flex items-center justify-center cursor-pointer">
                            <HiX onClick={onDialogClose} />
                        </h5>
                    </div>
                    <Announcement_form
                        state_data={state_data}
                        upd_state_data={upd_state_data}
                        onDialogClose={onDialogClose}
                        get_announcements={get_announcement}
                    />

                    {/* <News_form get_news={get_news} upd_state_data={upd_state_data} state_data={state_data} db_name={db_name} onDialogClose={onDialogClose} /> */}
                </div>
            </Dialog>
        </div>
    )
}

export default Announcement_component