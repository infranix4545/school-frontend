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
//     matches_1024,
//     matches,
//     matches_1280,
//     reg_no,
//     student_profile,
//     student_fee_details,
//     fee_months,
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
//     setflag,
//   } = props;

//   const colourOptions = [
//     { value: 1, label: "Cash" },
//     { value: 2, label: "Online / QR" },
//     { value: 3, label: "Cheque" },
//   ];

//   function getMonthName(monthNumber) {
//     const date = new Date(2000, monthNumber - 1, 1); // Year 2000, month (0-indexed), day 1
//     const options = { month: "short" };
//     return date.toLocaleString("en-US", options).toUpperCase();
//   }

//   const f_months = fee_months
//     .toString()
//     .split(",")
//     ?.filter((el) => {
//       return el !== null && el !== undefined && el !== "";
//     })
//     .sort();

//   const installments_Selected = student_profile?.installments?.filter((el) => {
//     return fee_months.includes(el.installment_months);
//   });

//   function sortFromSessionStart(arr, sessionStart = 4) {
//     // Convert to numbers
//     const numericArr = arr.map(Number);

//     // Sort numerically
//     const sorted = numericArr.slice().sort((a, b) => a - b);

//     // Find index of sessionStart
//     const startIndex = sorted.indexOf(sessionStart);
//     if (startIndex === -1) return sorted; // fallback

//     // Rotate array starting from sessionStart
//     const rotated = [
//       ...sorted.slice(startIndex),
//       ...sorted.slice(0, startIndex),
//     ];

//     return rotated;
//   }

//   return (
//     <div>
//       {matches_1280 && (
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

//       <div
//         className={`w-full flex ${
//           matches ? " gap-3" : matches_1024 ? "flex-col-reverse" : "gap-3"
//         }`}
//       >
//         <div
//           className={`border ${
//             matches ? "w-[80%]" : matches_1024 ? "w-[100%]" : "w-[80%]"
//           }`}
//           style={{
//             // width: "80%",
//             height: matches ? "330px" : "300px",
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
//         {student_profile && !matches && (
//           <div
//             style={{
//               backgroundColor: "#E8E6F3",
//               padding: "5px 0px",
//               border: "1px solid rgb(205, 199, 237)",
//               borderRight: "0px",
//               borderLeft: "0px",
//             }}
//             className="hidden lg:flex w-100% justify-center items-center mt-1"
//           >
//             <span
//               className="mx-2"
//               style={{
//                 fontSize: "12px",
//                 fontWeight: "600",
//               }}
//             >
//               {installments_Selected?.length > 0
//                 ? "Fee to be paid"
//                 : "No monthly fee selected"}
//             </span>
//             <span style={{ fontSize: "12px" }}>
//               {sortFromSessionStart(f_months)?.map((el, index) => {
//                 if (index == f_months.length - 1) {
//                   return getMonthName(el);
//                 } else {
//                   return getMonthName(el) + ", ";
//                 }
//               })}
//             </span>
//           </div>
//         )}
//         <div
//           className={`${
//             matches
//               ? "w-[15%]"
//               : matches_1024
//               ? "w-full"
//               : "max-w-[20%] min:w-[110px]"
//           }`}
//         >
//           <div
//             className={`${
//               matches
//                 ? "w-[90px] flex flex-col justify-between h-full gap-1"
//                 : matches_1024
//                 ? " flex justify-between gap-1.5 mb-0"
//                 : "flex flex-col justify-between h-full gap-1 w-full"
//             }`}
//             // style={{ width: "15%" }}
//           >
//             <ExtraFee
//               student_profile={student_profile}
//               setpaid_amt={setpaid_amt}
//               setstudent_fee_details={setstudent_fee_details}
//               student_fee_details={student_fee_details}
//               widthPop={matches ? "130px" : ""}
//               extra_fee_data={extra_fee_data}
//               setextra_fee_data={setextra_fee_data}
//               local_fee_details={local_fee_details}
//               setlocal_fee_details={setlocal_fee_details}
//               reg_no={reg_no}
//               classPop={matches ? "mr-3" : "mr-2"}
//               rebate={rebate}
//               flag={flag}
//               setflag={setflag}
//               matches={matches}
//               matches_1024={matches_1024}
//             />
//             <AddFinePopup
//               setpaid_amt={setpaid_amt}
//               student_fee_details={student_fee_details}
//               setstudent_fee_details={setstudent_fee_details}
//               reg_no={reg_no}
//               student_profile={student_profile}
//               rebate={rebate}
//               widthPop={matches ? "130px" : ""}
//               classPop={matches ? "mr-3" : "mr-2"}
//               matches={matches}
//               matches_1024={matches_1024}
//             />
//             <FeeStrcturePopup
//               student_profile={student_profile}
//               widthPop={matches ? "130px" : ""}
//               classPop={matches ? "mr-3" : "mr-2"}
//               matches={matches}
//               matches_1024={matches_1024}
//             />
//             <FeeExemptionPopup
//               student_profile={student_profile}
//               widthPop={matches ? "130px" : ""}
//               matches={matches}
//               matches_1024={matches_1024}
//             />
//           </div>
//         </div>
//       </div>
//       <div className={`mt-4 ${matches ? "block" : "hidden"}`}>
//         {student_profile && (
//           <div
//             className={`flex ${
//               value == 1 ? "w-[20%]" : "w-[40%]"
//             }  my-2 gap-2 `}
//           >
//             <div className="flex flex-row items-center space-x-2">
//               {matches && (
//                 <p className="whitespace-nowrap font-[600] text-[14px]">
//                   PAY MODE :{" "}
//                 </p>
//               )}
//               <Select
//                 value={colourOptions?.find((item) => item?.value == value)}
//                 placeholder="Please Select"
//                 menuPlacement="top"
//                 onChange={(option) => {
//                   setvalue(option?.value);
//                 }}
//                 options={colourOptions}
//                 size="sm"
//                 className="w-[140px]"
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
//                   className="w-[160px] h-full"
//                   // style={{ width: "160px" }}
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
    fee_months,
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
    { value: 3, label: "Cheque / DD" },
  ];

  function getMonthName(monthNumber) {
    const date = new Date(2000, monthNumber - 1, 1); // Year 2000, month (0-indexed), day 1
    const options = { month: "short" };
    return date.toLocaleString("en-US", options).toUpperCase();
  }

  const f_months = fee_months
    .toString()
    .split(",")
    ?.filter((el) => {
      return el !== null && el !== undefined && el !== "";
    })
    .sort();

  const installments_Selected = student_profile?.installments?.filter((el) => {
    return fee_months.includes(el.installment_months);
  });

  function sortFromSessionStart(arr, sessionStart = 4) {
    // Convert to numbers
    const numericArr = arr.map(Number);

    // Sort numerically
    const sorted = numericArr.slice().sort((a, b) => a - b);

    // Find index of sessionStart
    const startIndex = sorted.indexOf(sessionStart);
    if (startIndex === -1) return sorted; // fallback

    // Rotate array starting from sessionStart
    const rotated = [
      ...sorted.slice(startIndex),
      ...sorted.slice(0, startIndex),
    ];

    return rotated;
  }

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

      <div
        className={`w-full flex ${matches ? " gap-3" : matches_1024 ? "flex-col-reverse" : "gap-3"
          }`}
      >
        <div
          className={`border ${matches ? "w-[80%]" : matches_1024 ? "w-[100%]" : "w-[80%]"
            }`}
          style={{
            // width: "80%",
            height: matches ? "330px" : matches_1024 ? "262px" : "300px",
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
        {student_profile && !matches && (
          <div
            style={{
              backgroundColor: "#E8E6F3",
              padding: "5px 0px",
              border: "1px solid rgb(205, 199, 237)",
              borderRight: "0px",
              borderLeft: "0px",
            }}
            className="hidden lg:flex w-100% justify-center items-center mt-1"
          >
            <span
              className="mx-2"
              style={{
                fontSize: "12px",
                fontWeight: "600",
              }}
            >
              {installments_Selected?.length > 0
                ? ""
                : "No monthly fee selected"}
            </span>
            <span style={{ fontSize: "12px" }}>
              {sortFromSessionStart(f_months)?.map((el, index) => {
                if (index == f_months.length - 1) {
                  return getMonthName(el);
                } else {
                  return getMonthName(el) + ", ";
                }
              })}
            </span>
          </div>
        )}
        <div
          className={`${matches
              ? "w-[20%]"
              : matches_1024
                ? "w-full"
                : "max-w-[20%] min:w-[110px]"
            }`}
        >
          <div
            className={`${matches
                ? "w-[94px] flex flex-col justify-between h-full gap-1"
                : matches_1024
                  ? " flex gap-1.5 mb-0"
                  : "flex flex-col justify-between h-full gap-1 w-full"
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
              matches_1024={matches_1024}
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
              matches_1024={matches_1024}
            />
            <FeeStrcturePopup
              student_profile={student_profile}
              widthPop={matches ? "130px" : ""}
              classPop={matches ? "mr-3" : "mr-2"}
              matches={matches}
              matches_1024={matches_1024}
            />
            <FeeExemptionPopup
              student_profile={student_profile}
              widthPop={matches ? "130px" : ""}
              matches={matches}
              matches_1024={matches_1024}
            />
          </div>
        </div>
      </div>
      <div className={`mt-4 ${matches ? "block" : "hidden"}`}>
        {student_profile && (
          <div
            className={`flex ${value == 1 ? "w-[20%]" : "w-[40%]"
              }  my-2 gap-2 `}
          >
            <div className="flex flex-row items-center space-x-2">
              {matches && (
                <p className="whitespace-nowrap font-[600] text-[14px]">
                  PAY MODE :{" "}
                </p>
              )}
              <Select
                value={colourOptions?.find((item) => item?.value == value)}
                placeholder="Please Select"
                menuPlacement="top"
                onChange={(option) => {
                  setvalue(option?.value);
                }}
                options={colourOptions}
                size="sm"
                className="w-[140px]"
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
                  placeholder={value == 3 ? colourOptions?.[value - 1]?.label : "Txn-No."}
                  size="sm"
                  className="w-[160px] h-full"
                // style={{ width: "160px" }}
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