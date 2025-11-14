// import React, { useState } from 'react'
// import { Button, Dialog, FormContainer, FormItem, Select, Input } from 'components/ui'
// import { Field, Formik, Form } from 'formik'
// import useMediaQuery from '@mui/material/useMediaQuery';
// // import VirtualizedRows from './extrafeesTable';
// import RowSelection from './Tables/extrafeesTable';
// import { get_extra_fee_api } from 'services/SchoolService';
// import Extra_Fee_Table from './Extra_Fee_Table';
// import extra_fee_pic from "../../../../../assets/ui/Vector.png"
// import { HiX } from 'react-icons/hi';
// // import ExtraFeesTable from './extrafeesTable';

// const ExtraFee = (props) => {
//     const { local_fee_details, reg_no, setlocal_fee_details, widthPop, classPop, student_profile, setpaid_amt, student_fee_details, setstudent_fee_details,
//         extra_fee_data, setextra_fee_data, rebate, flag,
//         setflag
//     } = props;
//     const [dialogIsOpen, setIsOpen] = useState(false)
//     const matches = useMediaQuery('(max-width:1023px)');
//     const [extra_fee_arr, setextra_fee_arr] = useState([]);

//     const get_extra_fee = () => {

//         if (!flag)
//             get_extra_fee_api({
//                 class_id: student_profile?.class_id,
//                 reg_no
//             }).then((res) => {
//                 setflag(true)
//                 if (res?.data?.length > 0) {
//                     setIsOpen(true)
//                     setextra_fee_arr(res.data)
//                 }
//             }).catch((err) => {
//                 console.log(err);
//             })
//     };

//     const openDialog = () => {
//         if (extra_fee_arr?.length > 0) {
//             setIsOpen(true)
//             return
//         }
//         get_extra_fee();
//         setlocal_fee_details(student_fee_details)
//     };

//     const onDialogClose = e => {
//         console.log('onDialogClose', e)
//         setIsOpen(false)
//     }

//     const onDialogOk = e => {
//         console.log('onDialogOk', e);
//         confirm_add();
//         setIsOpen(false)
//     }
//     // const [local_fee_details, setlocal_fee_details] = useState(student_fee_details);

//     const confirm_add = () => {
//         setstudent_fee_details(local_fee_details);
//         setpaid_amt(local_fee_details.reduce((x, el) => x + parseInt(el.exemption > 0 ? el.amount - (el.amount * el.exemption / 100) : el.amount), 0) - (rebate || 0));
//     }
//     // console.log(flag)

//     return (
//         <div style={{ width: "100%" }}>
//             {/*<Button
//                 disabled={student_profile.length == 0}
//                 size="sm" className={classPop} variant="solid"
//                 style={{ fontSize: "13px", width: widthPop }}
//             onClick={() => openDialog()}>EXTRA FEE</Button>*/}
//             <Button
//                 disabled={student_profile.length == 0}
//                 onClick={() => openDialog()}
//                 style={{ height: "70px", alignItems: "center", width: "100%", backgroundColor: "#5247E2" }}
//             >
//                 <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
//                     <img src={extra_fee_pic} style={{ height: "24px" }} />
//                 </div>
//                 <div className='mt-1' style={{ width: "100%", fontSize: "10px", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
//                     OTHER FEE
//                 </div>
//             </Button>
//             <Dialog
//                 contentClassName="p-0 overflow-hidden"
//                 closable={false}
//                 isOpen={dialogIsOpen}
//                 onClose={onDialogClose}
//                 onRequestClose={onDialogClose}
//                 width={700}

//             >
//                 <div className='px-4 flex justify-between py-3 bg-slate-50  border-t-4'>
//                     <h5 className="">Other Fee</h5>
//                     <h5 className="flex items-center justify-center cursor-pointer"><HiX onClick={onDialogClose} /></h5>
//                 </div>
//                 <div className='border' style={{ height: '350px', overflowY: 'auto' }}>
//                     <Extra_Fee_Table
//                         extra_fee_arr={extra_fee_arr}
//                         setpaid_amt={setpaid_amt}
//                         setstudent_fee_details={setstudent_fee_details}
//                         student_fee_details={student_fee_details}
//                         local_fee_details={local_fee_details}
//                         setlocal_fee_details={setlocal_fee_details}
//                         extra_fee_data={extra_fee_data}
//                         setextra_fee_data={setextra_fee_data}
//                     />
//                 </div>

//                 <div className="text-right mt-6 mb-4 pr-4">
//                     <Button className="ltr:mr-2 rtl:ml-2" variant="plain" onClick={onDialogClose}>Cancel</Button>
//                     <Button variant="solid" onClick={onDialogOk}>Add</Button>
//                 </div>
//             </Dialog>
//         </div>
//     )
// }

// export default ExtraFee





import React, { useState } from "react";
import {
  Button,
  Dialog,
  FormContainer,
  FormItem,
  Select,
  Input,
} from "components/ui";
import { Field, Formik, Form } from "formik";
import useMediaQuery from "@mui/material/useMediaQuery";
// import VirtualizedRows from './extrafeesTable';
import RowSelection from "./Tables/extrafeesTable";
import { get_extra_fee_api } from "services/SchoolService";
import Extra_Fee_Table from "./Extra_Fee_Table";
import extra_fee_pic from "../../../../../assets/ui/Vector.png";
import { HiX } from "react-icons/hi";
// import ExtraFeesTable from './extrafeesTable';

const ExtraFee = (props) => {
  const {
    local_fee_details,
    reg_no,
    setlocal_fee_details,
    widthPop,
    classPop,
    student_profile,
    setpaid_amt,
    student_fee_details,
    setstudent_fee_details,
    extra_fee_data,
    setextra_fee_data,
    rebate,
    flag,
    setflag,
    matches,
  } = props;
  const [dialogIsOpen, setIsOpen] = useState(false);
  // const matches = useMediaQuery('(max-width:1023px)');
  const [extra_fee_arr, setextra_fee_arr] = useState([]);

  const get_extra_fee = () => {
    if (!flag)
      get_extra_fee_api({
        class_id: student_profile?.class_id,
        reg_no,
      })
        .then((res) => {
          setflag(true);
          if (res?.data?.length > 0) {
            setIsOpen(true);
            setextra_fee_arr(res.data);
          }
        })
        .catch((err) => {
          console.log(err);
        });
  };

  const openDialog = () => {
    if (extra_fee_arr?.length > 0) {
      setIsOpen(true);
      return;
    }
    get_extra_fee();
    setlocal_fee_details(student_fee_details);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    confirm_add();
    setIsOpen(false);
  };
  // const [local_fee_details, setlocal_fee_details] = useState(student_fee_details);

  const confirm_add = () => {
    setstudent_fee_details(local_fee_details);
    setpaid_amt(
      local_fee_details.reduce(
        (x, el) =>
          x +
          parseInt(
            el.exemption > 0
              ? el.amount - (el.amount * el.exemption) / 100
              : el.amount
          ),
        0
      ) - (rebate || 0)
    );
  };
  console.log(flag);

  return (
    <div>
      {/*<Button
                disabled={student_profile.length == 0}
                size="sm" className={classPop} variant="solid"
                style={{ fontSize: "13px", width: widthPop }}
            onClick={() => openDialog()}>EXTRA FEE</Button>*/}
      <Button
        disabled={student_profile.length == 0}
        onClick={() => openDialog()}
        className={`mt-3 ${
          matches ? "h-[70px] w-[100%]" : "h-[40px] w-[90px]"
        }`}
        style={{
          //   height: "70px",
          alignItems: "center",
          //   width: "100%",
          backgroundColor: "#5247E2",
        }}
      >
        {matches && (
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img src={extra_fee_pic} style={{ height: "24px" }} />
          </div>
        )}
        <div
          className="mt-1"
          style={{
            width: "100%",
            fontSize: "10px",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          OTHER FEE
        </div>
      </Button>
      <Dialog
        contentClassName="p-0 overflow-hidden"
        closable={false}
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={700}
      >
        <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
          <h5 className="">Other Fee</h5>
          <h5 className="flex items-center justify-center cursor-pointer">
            <HiX onClick={onDialogClose} />
          </h5>
        </div>
        <div className="border" style={{ height: "350px", overflowY: "auto" }}>
          <Extra_Fee_Table
            extra_fee_arr={extra_fee_arr}
            setpaid_amt={setpaid_amt}
            setstudent_fee_details={setstudent_fee_details}
            student_fee_details={student_fee_details}
            local_fee_details={local_fee_details}
            setlocal_fee_details={setlocal_fee_details}
            extra_fee_data={extra_fee_data}
            setextra_fee_data={setextra_fee_data}
          />
        </div>

        <div className="text-right mt-6 mb-4 pr-4">
          <Button
            className="ltr:mr-2 rtl:ml-2"
            variant="plain"
            onClick={onDialogClose}
          >
            Cancel
          </Button>
          <Button variant="solid" onClick={onDialogOk}>
            Add
          </Button>
        </div>
      </Dialog>
    </div>
  );
};

export default ExtraFee;
