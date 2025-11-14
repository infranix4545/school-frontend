// import React, { useEffect, useState } from 'react'
// import ActivityPage_1 from './ActivityPage_1'
// import ActivityTable_1 from './ActivityTable_1'
// import { get_school_activity_api } from 'services/SchoolService'
// import OpenNotification from 'utilities/ToastNotification'
// import NavHeading from 'utilities/NavHeading'

// const School_activity = () => {

//   const [activity_arr, setactivity_arr] = useState([]);
//   const [upd_data, setupd_data] = useState('')
//   const [render_flag, setrender_flag] = useState(false);
//   const [filterData, setfilterData] = useState({
//     text: ''
//   });

//   const get_school_activity = (values, create_school_activity) => {
//     get_school_activity_api(filterData).then((res) => {
//       setactivity_arr(res.data)
//     }).catch((err) => {
//       console.log(err);
//       OpenNotification('danger', 'Some error occured!')
//     })
//   }
//   useEffect(() => {
//     // Check if the filter is based on `text`. Debounce only for text changes.
//     if (filterData.text) {
//       const debounceTimeout = setTimeout(() => {
//         get_school_activity(); // Call the function after the 1 second delay
//       }, 1000); // 1-second debounce for text filter

//       return () => {
//         clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
//       };
//     } else {
//       // Call immediately if there is no text filter (page reload or other conditions)
//       get_school_activity();
//     }
//   }, [filterData.text]);

//   return (
//     <>
//       <NavHeading heading="SCHOOL ACTIVITY" />
//       <div className='grid sm:grid-cols-1  gap-4 w-full mt-6 md:grid-cols-1 lg:grid-cols-2  '>
//         {render_flag && <ActivityPage_1
//           get_school_activity={get_school_activity}
//           render_flag={render_flag}
//           setrender_flag={setrender_flag}
//           initialData={upd_data}
//           setupd_data={setupd_data}
//         />}
//         {!render_flag && <ActivityPage_1
//           get_school_activity={get_school_activity}
//           render_flag={render_flag}
//           setrender_flag={setrender_flag}
//           initialData={upd_data}
//           setupd_data={setupd_data} />}
//         <ActivityTable_1
//           get_school_activity={get_school_activity}
//           activity_arr={activity_arr} setactivity_arr={activity_arr} setupd_data={setupd_data}
//           filterData={filterData}
//           setfilterData={setfilterData}
//           render_flag={render_flag}
//           setrender_flag={setrender_flag} />
//       </div>
//     </>
//   )
// }

// export default School_activity

import React, { useEffect, useState } from "react";
import ActivityPage_1 from "./ActivityPage_1";
import ActivityTable_1 from "./ActivityTable_1";
import { get_school_activity_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import NavHeading from "utilities/NavHeading";

const School_activity = () => {
  const [activity_arr, setactivity_arr] = useState([]);
  const [upd_data, setupd_data] = useState("");
  const [render_flag, setrender_flag] = useState(false);
  const [filterData, setfilterData] = useState({
    text: "",
  });

  const get_school_activity = (values, create_school_activity) => {
    get_school_activity_api(filterData)
      .then((res) => {
        setactivity_arr(res.data);
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured!");
      });
  };
  useEffect(() => {
    get_school_activity();
  }, []);

  return (
    <>
      <NavHeading heading="SCHOOL ACTIVITY" />
      <div className="grid sm:grid-cols-1  gap-4 w-full mt-6 md:grid-cols-1 lg:grid-cols-2  ">
        {render_flag && (
          <ActivityPage_1
            get_school_activity={get_school_activity}
            render_flag={render_flag}
            setrender_flag={setrender_flag}
            initialData={upd_data}
            setactivity_arr={setactivity_arr}
            setupd_data={setupd_data}
          />
        )}
        {!render_flag && (
          <ActivityPage_1
            get_school_activity={get_school_activity}
            render_flag={render_flag}
            setrender_flag={setrender_flag}
            initialData={upd_data}
            setupd_data={setupd_data}
            setactivity_arr={setactivity_arr}
          />
        )}
        <ActivityTable_1
          get_school_activity={get_school_activity}
          activity_arr={activity_arr}
          setactivity_arr={setactivity_arr}
          setupd_data={setupd_data}
          filterData={filterData}
          setfilterData={setfilterData}
          render_flag={render_flag}
          setrender_flag={setrender_flag}
        />
      </div>
    </>
  );
};

export default School_activity;




