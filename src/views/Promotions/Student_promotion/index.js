// import React, { useEffect, useState } from "react";
// import Filter_comp from "./Components/Filter_comp";
// import Promotion_Box from "./Components/Promotion_Box";
// import Demotion_box from "./Components/Demotion_box";
// import {
//   get_demotion_list_api,
//   get_promotion_list_api,
// } from "services/SchoolService";
// import { useSelector } from "react-redux";
// import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
// import CryptoJS from 'crypto-js';
// import OpenNotification from "utilities/ToastNotification";
// const Student_promotion = () => {
//   const [promotion_list, setpromotion_list] = useState([]);
//   const [demotion_list, setdemotion_list] = useState([]);
//   const { session_list } = useSelector(state => state?.base)
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
//   const current_session = parsed_user_data.session_year;
//   const [filterData, setfilterData] = useState({
//     text: "",
//     class_id: 0,
//     section_id: 0,
//     m_class_id: 0,
//     all_students: false,
//   });
//   const sessionOptions = session_list?.session_options || [];

//   const sortedSessions = sessionOptions
//     .map((item) => item?.value)
//     .filter(Boolean)
//     .sort((a, b) => {
//       const [aStart] = a.split('-').map(Number);
//       const [bStart] = b.split('-').map(Number);
//       return aStart - bStart;
//     });

//   const currentIndex = sortedSessions.findIndex((val) => val === current_session);
//   const nextSession = sortedSessions[currentIndex + 1] || null;
//   const get_promotion_list = () => {
//     if (filterData?.class_id != 0 && filterData?.section_id != 0)
//       get_promotion_list_api({ filterData, nextSession, demoted_flag: true })
//         .then((res) => {
//           if (res.data.status == 0) {
//             setpromotion_list([]);
//           } else {
//             setpromotion_list(res.data.response);
//             setdemotion_list(res?.data?.demoted_students)
//           }
//         })
//         .catch((err) => {
//           console.log(err);
//         });
//   };

//   const get_demotion_list = () => {
//     // if (filterData?.class_id != 0 && filterData?.section_id != 0)
//     // if (filterData?.class_id != 0 && filterData?.section_id != 0)

//     get_demotion_list_api({ filterData })
//       .then((res) => {
//         if (res.data.status == 0) {
//           setdemotion_list([]);
//         } else {
//           get_promotion_list()
//           setdemotion_list(res.data.response);
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   useEffect(() => {
//     get_promotion_list();
//   }, [filterData]);

//   const is_new_filter_created = session_list?.session_options?.filter((item) => item?.value != current_session)
//   // useEffect(() => {
//   //   if (is_new_filter_created?.length == 0) {
//   //     OpenNotification("danger", "No session found. Please create a new session first.");
//   //   }
//   // }, [])
//   const d_ids = demotion_list.length > 0 && promotion_list.length > 0
//     ? promotion_list
//       .filter(el => el?.is_promoted === true)
//       .map(el => el?.s_reg_no)
//     : [];

//   // demotion_list.length > 0
//   //   ? demotion_list.map((el) => {
//   //     return el.s_reg_no;
//   //   })
//   //   : [];

//   const p_list =
//     promotion_list?.length
//       ? promotion_list.filter(el => !d_ids.includes(el.s_reg_no))
//       : promotion_list;

//   const d_list = demotion_list.length > 0
//     ? promotion_list.length > 0
//       ? promotion_list?.filter((el) => {
//         return el?.is_promoted == true;
//       })
//       : ""
//     : promotion_list;

//   return (
//     <div className="w-full">
//       <Filter_comp is_new_filter_created={is_new_filter_created} filterData={filterData} setfilterData={setfilterData} />
//       <div className="grid grid-cols-2 gap-4 mt-3 px-2">
//         <Promotion_Box
//           setfilterData={setfilterData}
//           filterData={filterData}
//           is_new_filter_created={is_new_filter_created}
//           setdemotion_list={setdemotion_list}
//           demotion_list={demotion_list}
//           get_demotion_list={get_demotion_list}
//           p_list={p_list}
//           setpromotion_list={setpromotion_list}
//           get_promotion_list={get_promotion_list}
//         />
//         <Demotion_box
//           setfilterData={setfilterData}
//           filterData={filterData}
//           demotion_list={demotion_list}
//           d_list={d_list}
//           setdemotion_list={setdemotion_list}
//           is_new_filter_created={is_new_filter_created}
//           get_promotion_list={get_promotion_list}
//           get_demotion_list={get_demotion_list}
//         />
//       </div>
//     </div>
//   );
// };

// export default Student_promotion;



import React, { useEffect, useState } from "react";
import NavHeading from "utilities/NavHeading";
import Filter_comp from "./Components/Filter_comp";
import Promotion_Box from "./Components/Promotion_Box";
import Demotion_box from "./Components/Demotion_box";
import {
  get_demotion_list_api,
  get_promotion_list_api,
} from "services/SchoolService";
import { useSelector } from "react-redux";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import OpenNotification from "utilities/ToastNotification";
const Student_promotion = () => {
  const [promotion_list, setpromotion_list] = useState([]);
  const [demotion_list, setdemotion_list] = useState([]);
  const { session_list } = useSelector((state) => state?.base);
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
        CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
          CryptoJS.enc.Utf8
        )
      )
    : {};
  const current_session = parsed_user_data.session_year;
  const [filterData, setfilterData] = useState({
    text: "",
    class_id: 0,
    section_id: 0,
    m_class_id: 0,
    all_students: false,
  });
  const sessionOptions = session_list?.session_options || [];

  const sortedSessions = sessionOptions
    .map((item) => item?.value)
    .filter(Boolean)
    .sort((a, b) => {
      const [aStart] = a.split("-").map(Number);
      const [bStart] = b.split("-").map(Number);
      return aStart - bStart;
    });

  const currentIndex = sortedSessions.findIndex(
    (val) => val === current_session
  );
  const nextSession = sortedSessions[currentIndex + 1] || null;
  const get_promotion_list = () => {
    if (filterData?.class_id != 0 && filterData?.section_id != 0)
      get_promotion_list_api({ filterData, nextSession, demoted_flag: true })
        .then((res) => {
          if (res.data.status == 0) {
            setpromotion_list([]);
          } else {
            setpromotion_list(res.data.response);
            setdemotion_list(res?.data?.demoted_students);
          }
        })
        .catch((err) => {
          console.log(err);
        });
  };

  const get_demotion_list = () => {
    // if (filterData?.class_id != 0 && filterData?.section_id != 0)
    // if (filterData?.class_id != 0 && filterData?.section_id != 0)

    get_demotion_list_api({ filterData })
      .then((res) => {
        if (res.data.status == 0) {
          setdemotion_list([]);
        } else {
          get_promotion_list();
          setdemotion_list(res.data.response);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    get_promotion_list();
  }, [filterData]);

  const is_new_filter_created = session_list?.session_options?.filter(
    (item) => item?.value != current_session
  );
  // useEffect(() => {
  //   if (is_new_filter_created?.length == 0) {
  //     OpenNotification("danger", "No session found. Please create a new session first.");
  //   }
  // }, [])
  const d_ids =
    demotion_list.length > 0 && promotion_list.length > 0
      ? promotion_list
          .filter((el) => el?.is_promoted === true)
          .map((el) => el?.s_reg_no)
      : [];

  // demotion_list.length > 0
  //   ? demotion_list.map((el) => {
  //     return el.s_reg_no;
  //   })
  //   : [];

  const p_list = promotion_list?.length
    ? promotion_list.filter((el) => !d_ids.includes(el.s_reg_no))
    : promotion_list;

  const d_list =
    demotion_list.length > 0
      ? promotion_list.length > 0
        ? promotion_list?.filter((el) => {
            return el?.is_promoted == true;
          })
        : ""
      : promotion_list;

  return (
    <div className="w-full">
      <NavHeading heading="PROMOTION" />
      <Filter_comp
        is_new_filter_created={is_new_filter_created}
        filterData={filterData}
        setfilterData={setfilterData}
      />
      <div className="grid grid-cols-2 gap-4 mt-3 px-2">
        <Promotion_Box
          setfilterData={setfilterData}
          filterData={filterData}
          is_new_filter_created={is_new_filter_created}
          setdemotion_list={setdemotion_list}
          demotion_list={demotion_list}
          get_demotion_list={get_demotion_list}
          p_list={p_list}
          setpromotion_list={setpromotion_list}
          get_promotion_list={get_promotion_list}
        />
        <Demotion_box
          setfilterData={setfilterData}
          filterData={filterData}
          demotion_list={demotion_list}
          d_list={d_list}
          setdemotion_list={setdemotion_list}
          is_new_filter_created={is_new_filter_created}
          get_promotion_list={get_promotion_list}
          get_demotion_list={get_demotion_list}
        />
      </div>
    </div>
  );
};

export default Student_promotion;
