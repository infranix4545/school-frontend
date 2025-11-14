// import React, { useEffect, useState } from 'react'
// import FeeProfile from './feeProfile'
// import FeeProfileTable from './feeProfileTable'
// import useMediaQuery from '@mui/material/useMediaQuery';
// import NavHeading from 'utilities/NavHeading';
// import { get_fee_installments_api } from 'services/SchoolService';
// import OpenNotification from 'utilities/ToastNotification';
// const Fee_Installments = ({ stored_arr, installment_arr, setinstallment_arr, get_fee_installments }) => {
//     const matches = useMediaQuery('(max-width:1023px)');

//     const [update_data, setupdate_data] = useState('')
//     const [month_arr, setmonth_arr] = useState(update_data?.id ? update_data.installment_months.split(',') : []);
//     const [deposit_month, setdeposit_month] = useState(update_data?.id ? update_data.deposit_month : '');

//     return (
//         <div>
//             <div className='grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 px-2  ' >
//                 <div className='pt-4 pl-1 lg:col-span-2 xl:col-span-2 col-span-2 lg:pr-5 ' style={!matches ? { borderRight: '1px dashed  #e5e7eb' } : {}} >
//                     {
//                         update_data?.id &&
//                         <FeeProfile
//                             stored_arr={stored_arr}
//                             installment_arr={installment_arr}
//                             setinstallment_arr={setinstallment_arr}
//                             update_data={update_data}
//                             setupdate_data={setupdate_data}
//                             get_fee_installments={get_fee_installments}
//                             month_arr={month_arr}
//                             setmonth_arr={setmonth_arr}
//                             deposit_month={deposit_month}
//                             setdeposit_month={setdeposit_month}
//                         />
//                     }
//                     {
//                         !update_data?.id &&
//                         <FeeProfile
//                             stored_arr={stored_arr}
//                             installment_arr={installment_arr}
//                             setinstallment_arr={setinstallment_arr}
//                             update_data={update_data}
//                             setupdate_data={setupdate_data}
//                             get_fee_installments={get_fee_installments}
//                             month_arr={month_arr}
//                             setmonth_arr={setmonth_arr}
//                             deposit_month={deposit_month}
//                             setdeposit_month={setdeposit_month}
//                         />
//                     }
//                 </div>
//                 <div className='xl:col-span-3 lg:col-span-2 col-span-2 lg:pl-5 ' style={!matches ? { borderLeft: '1px dashed  #e5e7eb' } : {}}>
//                     <div>
//                         <FeeProfileTable
//                             stored_arr={stored_arr}
//                             installment_arr={installment_arr}
//                             setinstallment_arr={setinstallment_arr}
//                             update_data={update_data}
//                             setupdate_data={setupdate_data}
//                             get_fee_installments={get_fee_installments}
//                             month_arr={month_arr}
//                             setmonth_arr={setmonth_arr}
//                             deposit_month={deposit_month}
//                             setdeposit_month={setdeposit_month}
//                         />
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }
// export default Fee_Installments



import React, { useEffect, useState } from "react";
import FeeProfile from "./feeProfile";
import FeeProfileTable from "./feeProfileTable";
import useMediaQuery from "@mui/material/useMediaQuery";
import NavHeading from "utilities/NavHeading";
import { get_fee_installments_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
const Fee_Installments = ({
  stored_arr,
  installment_arr,
  setinstallment_arr,
  get_fee_installments,
}) => {
  const matches = useMediaQuery("(max-width:1023px)");

  const [update_data, setupdate_data] = useState("");
  const [month_arr, setmonth_arr] = useState(
    update_data?.id ? update_data.installment_months.split(",") : []
  );
  const [deposit_month, setdeposit_month] = useState(
    update_data?.id ? update_data.deposit_month : ""
  );

  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 px-2  ">
        <div
          className="pt-4 pl-1 lg:col-span-2 xl:col-span-2 col-span-2 lg:pr-5 max-h-[80vh] overflow-y-auto"
          style={!matches ? { borderRight: "1px dashed  #e5e7eb" } : {}}
        >
          {update_data?.id && (
            <FeeProfile
              stored_arr={stored_arr}
              installment_arr={installment_arr}
              setinstallment_arr={setinstallment_arr}
              update_data={update_data}
              setupdate_data={setupdate_data}
              get_fee_installments={get_fee_installments}
              month_arr={month_arr}
              setmonth_arr={setmonth_arr}
              deposit_month={deposit_month}
              setdeposit_month={setdeposit_month}
            />
          )}
          {!update_data?.id && (
            <FeeProfile
              stored_arr={stored_arr}
              installment_arr={installment_arr}
              setinstallment_arr={setinstallment_arr}
              update_data={update_data}
              setupdate_data={setupdate_data}
              get_fee_installments={get_fee_installments}
              month_arr={month_arr}
              setmonth_arr={setmonth_arr}
              deposit_month={deposit_month}
              setdeposit_month={setdeposit_month}
            />
          )}
        </div>
        <div
          className="xl:col-span-3 lg:col-span-2 col-span-2 lg:pl-5 max-h-[80vh] overflow-y-auto"
          style={!matches ? { borderLeft: "1px dashed  #e5e7eb" } : {}}
        >
          <div className="">
            <FeeProfileTable
              stored_arr={stored_arr}
              installment_arr={installment_arr}
              setinstallment_arr={setinstallment_arr}
              update_data={update_data}
              setupdate_data={setupdate_data}
              get_fee_installments={get_fee_installments}
              month_arr={month_arr}
              setmonth_arr={setmonth_arr}
              deposit_month={deposit_month}
              setdeposit_month={setdeposit_month}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Fee_Installments;
