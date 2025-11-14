// import { Button, Input, Select, Table } from "components/ui";
// import React, { useState } from "react";
// import AddFinePopup from "../PopUps/addFinePopup";
// import ExtraFee from "../PopUps/extraFeepopup";
// import FeeExemptionPopup from "../PopUps/feeExemptionPopup";
// import FeeStrcturePopup from "../PopUps/feesStructurePopup";
// import Table_Component from "./Table";
// const { Tr, Th, Td, THead, TBody } = Table;

// const Fee_Table = (props) => {
//   const {
//     matches,
//     reg_no,
//     student_profile,
//     student_fee_details,
//     setpaid_amt,
//     setstudent_fee_details,
//     extra_fee_data,
//     setextra_fee_data,
//     local_fee_details,
//     setlocal_fee_details,
//     setbalance_removed,
//     rebate,
//     settxn_id,
//     txn_id,
//     setvalue,
//     value,
//     flag,
//     setflag
//   } = props;
//   // console.log(student_profile);

//   const colourOptions = [
//     { value: 1, label: "Cash" },
//     { value: 2, label: "Online / QR" },
//     { value: 3, label: "Cheque" },
//   ];
//   return (
//     <div style={{ paddingRight: "25px" }}>
//       {matches && (
//         <div
//           className="absolute"
//           style={{
//             height: "inherit",
//             width: "1px",
//             height: "295px",
//             backgroundColor: "#c9c9c9",
//             left: "-27px",
//             top: "14px",
//           }}
//         ></div>
//       )}

//       <div className="w-full flex justify-between">
//         <div
//           className=" border"
//           style={{
//             width: "80%",
//             height: "330px",
//             backgroundColor: "#fff",
//             overflowY: "auto",
//           }}
//         >
//           <Table_Component
//             setbalance_removed={setbalance_removed}
//             student_profile={student_profile}
//             setpaid_amt={setpaid_amt}
//             setstudent_fee_details={setstudent_fee_details}
//             student_fee_details={student_fee_details}
//           />
//         </div>
//         <div style={{ width: "15%" }}>
//           <ExtraFee
//             student_profile={student_profile}
//             setpaid_amt={setpaid_amt}
//             setstudent_fee_details={setstudent_fee_details}
//             student_fee_details={student_fee_details}
//             widthPop={matches ? "130px" : ""}
//             extra_fee_data={extra_fee_data}
//             setextra_fee_data={setextra_fee_data}
//             local_fee_details={local_fee_details}
//             setlocal_fee_details={setlocal_fee_details}
//             reg_no={reg_no}
//             classPop={matches ? "mr-3" : "mr-2"}
//             rebate={rebate}
//             flag={flag}
//             setflag={setflag}
//           />
//           <AddFinePopup
//             setpaid_amt={setpaid_amt}
//             student_fee_details={student_fee_details}
//             setstudent_fee_details={setstudent_fee_details}
//             reg_no={reg_no}
//             student_profile={student_profile}
//             rebate={rebate}
//             widthPop={matches ? "130px" : ""}
//             classPop={matches ? "mr-3" : "mr-2"}
//           />
//           <FeeStrcturePopup
//             student_profile={student_profile}
//             widthPop={matches ? "130px" : ""}
//             classPop={matches ? "mr-3" : "mr-2"}

//           />
//           <FeeExemptionPopup
//             student_profile={student_profile}
//             widthPop={matches ? "130px" : ""}
//           />
//         </div>
//       </div>
//       <div className="mt-4">
//         {student_profile && (
//           <div className={`flex ${value == 1 ? 'w-[20%]' : 'w-[40%]'}  my-2 gap-2 `}>
//             <div className="flex flex-row items-center space-x-2">
//               <p className="whitespace-nowrap font-[600] text-[14px]">PAY MODE : </p>
//               <Select
//                 value={colourOptions?.find((item) => item?.value == value)}
//                 placeholder="Please Select"
//                 menuPlacement="top"
//                 onChange={(option) => {
//                   setvalue(option?.value);
//                 }}
//                 options={colourOptions}
//                 size="sm"
//                 className="w-[150px]"
//               />
//             </div>


//             {value != "1" && (
//               <div className="flex-1">
//                 <Input
//                   value={txn_id}
//                   onChange={(e) => {
//                     const value = e.target.value;
//                     settxn_id(value);
//                   }}
//                   placeholder="Txn-No."
//                   size="sm"
//                   className={"w-[230px]"}
//                 />
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Fee_Table;




import { Button, Input, Select, Table } from "components/ui";
import React, { useState } from "react";
import AddFinePopup from "../PopUps/addFinePopup";
import ExtraFee from "../PopUps/extraFeepopup";
import FeeExemptionPopup from "../PopUps/feeExemptionPopup";
import FeeStrcturePopup from "../PopUps/feesStructurePopup";
import Table_Component from "./Table";
const { Tr, Th, Td, THead, TBody } = Table;

const Fee_Table = (props) => {
  const {
    matches_1024,
    matches,
    matches_1280,
    reg_no,
    student_profile,
    student_fee_details,
    setpaid_amt,
    setstudent_fee_details,
    extra_fee_data,
    setextra_fee_data,
    local_fee_details,
    setlocal_fee_details,
    setbalance_removed,
    rebate,
    settxn_id,
    txn_id,
    setvalue,
    value,
    flag,
    setflag,
  } = props;

  const colourOptions = [
    { value: 1, label: "Cash" },
    { value: 2, label: "Online / QR" },
    { value: 3, label: "Cheque" },
  ];
  return (
    <div>
      {matches_1280 && (
        <div
          className="absolute"
          style={{
            height: "inherit",
            width: "1px",
            height: "295px",
            backgroundColor: "#c9c9c9",
            left: "-27px",
            top: "14px",
          }}
        ></div>
      )}

      <div className={`w-full flex ${matches ? " gap-4" : "flex-col-reverse"}`}>
        <div
          className={`border ${matches ? "w-[80%]" : "w-[100%]"}`}
          style={{
            // width: "80%",
            height: "330px",
            backgroundColor: "#fff",
            overflowY: "auto",
          }}
        >
          <Table_Component
            setbalance_removed={setbalance_removed}
            student_profile={student_profile}
            setpaid_amt={setpaid_amt}
            setstudent_fee_details={setstudent_fee_details}
            student_fee_details={student_fee_details}
          />
        </div>
        <div className={`${matches ? "w-[15%]" : "w-full"}`}>
          <div
            className={`${
              matches ? "w-[110px]" : " flex justify-between gap-1.5 mb-2"
            }`}
            // style={{ width: "15%" }}
          >
            <ExtraFee
              student_profile={student_profile}
              setpaid_amt={setpaid_amt}
              setstudent_fee_details={setstudent_fee_details}
              student_fee_details={student_fee_details}
              widthPop={matches ? "130px" : ""}
              extra_fee_data={extra_fee_data}
              setextra_fee_data={setextra_fee_data}
              local_fee_details={local_fee_details}
              setlocal_fee_details={setlocal_fee_details}
              reg_no={reg_no}
              classPop={matches ? "mr-3" : "mr-2"}
              rebate={rebate}
              flag={flag}
              setflag={setflag}
              matches={matches}
            />
            <AddFinePopup
              setpaid_amt={setpaid_amt}
              student_fee_details={student_fee_details}
              setstudent_fee_details={setstudent_fee_details}
              reg_no={reg_no}
              student_profile={student_profile}
              rebate={rebate}
              widthPop={matches ? "130px" : ""}
              classPop={matches ? "mr-3" : "mr-2"}
              matches={matches}
            />
            <FeeStrcturePopup
              student_profile={student_profile}
              widthPop={matches ? "130px" : ""}
              classPop={matches ? "mr-3" : "mr-2"}
              matches={matches}
            />
            <FeeExemptionPopup
              student_profile={student_profile}
              widthPop={matches ? "130px" : ""}
              matches={matches}
            />
          </div>
        </div>
      </div>
      <div className="mt-4">
        {student_profile && (
          <div
            className={`flex ${
              value == 1 ? "w-[20%]" : "w-[40%]"
            }  my-2 gap-2 `}
          >
            <div className="flex flex-row items-center space-x-2">
              <p className="whitespace-nowrap font-[600] text-[14px]">
                PAY MODE :{" "}
              </p>
              <Select
                value={colourOptions?.find((item) => item?.value == value)}
                placeholder="Please Select"
                menuPlacement="top"
                onChange={(option) => {
                  setvalue(option?.value);
                }}
                options={colourOptions}
                size="sm"
                className="w-[150px]"
              />
            </div>

            {value != "1" && (
              <div className="flex-1">
                <Input
                  value={txn_id}
                  onChange={(e) => {
                    const value = e.target.value;
                    settxn_id(value);
                  }}
                  placeholder="Txn-No."
                  size="sm"
                  className={"w-[230px]"}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Fee_Table;
