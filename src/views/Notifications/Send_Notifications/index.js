import React, { useEffect, useState } from 'react'
import NavHeading from 'utilities/NavHeading'
import Notification_form from './Components/Notification_form'
import reducer from './store'
import { injectReducer } from 'store'
import Notifications_table from './Components/Notifications_table'
import { get_sent_notifications_api } from 'services/SchoolService'
injectReducer('studentList_noti', reducer)

const Send_Notifications = () => {

  const [notification_arr, setnotification_arr] = useState([]);

  const get_notifications = () => {
    get_sent_notifications_api().then((res) => {
      setnotification_arr(res.data.result)
    }).catch((err) => {
      console.log(err);
    })
  };

  useEffect(get_notifications, []);

  return (
    <>
      <NavHeading heading="Send Notifications" />
      {/* <div className='w-full grid grid-cols-5'>
        <div className='col-span-2'>
          <Notification_form notification_arr={notification_arr} setnotification_arr={setnotification_arr} />
        </div>
        <div className='col-span-3'>
          <Notifications_table notification_arr={notification_arr} />
        </div>
      </div> */}
      <div className='grid grid-cols-2 gap-5 px-5'>
        <div className=''>
          <Notification_form notification_arr={notification_arr} setnotification_arr={setnotification_arr} />
        </div>
        <div className=''>
          <Notifications_table notification_arr={notification_arr} />
        </div>
      </div>
    </>
  )
}

export default Send_Notifications