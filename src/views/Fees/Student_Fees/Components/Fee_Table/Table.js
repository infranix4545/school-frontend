// import { Table } from "components/ui";
// import React, { useState } from "react";
// import { HiPencil, HiX } from "react-icons/hi";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import UpdateFinePopup from "../PopUps/update_fine_popup";
// import Fee_reciept from "views/PDF/Components/Fee_reciept";
// import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// const { Tr, Th, Td, THead, TBody } = Table;

// const Table_Component = ({
//   setbalance_removed,
//   setstudent_fee_details,
//   student_fee_details,
//   setpaid_amt,
//   student_profile,
// }) => {
//   const [dialogIsOpen, setIsOpen] = useState(false);
//   const [amount, setamount] = useState(0);
//   const [fine_id, setfine_id] = useState(0);

//   const remove_fee = (item) => {
//     // console.log({ item });
//     if (item.fee_head == -1) {
//       setbalance_removed(true);
//     }
//     const new_fees = student_fee_details.filter((el, index) => {
//       return index != student_fee_details.indexOf(item);
//     });
//     setstudent_fee_details(new_fees);
//     setpaid_amt(
//       new_fees.reduce(
//         (x, el) =>
//           x +
//           parseInt(
//             el.exemption > 0
//               ? el.amount - (el.amount * el.exemption) / 100
//               : el.amount
//           ),
//         0
//       )
//     );
//   };

//   const openDialog = () => {
//     setIsOpen(true);
//   };

//   const [row_data, setrow_data] = useState({});
//   const [fee_data, setfee_data] = useState([]);
//   const sortedData = student_fee_details?.sort((a, b) => {
//     // Check if `fee_head_name` contains a `~`
//     const hasTildeA = a.fee_head_name.includes("~");
//     const hasTildeB = b.fee_head_name.includes("~");

//     if (hasTildeA && hasTildeB) {
//       // Sort by the number after `~` if both have it
//       const numA = parseInt(a.fee_head_name.split("~")[1], 10);
//       const numB = parseInt(b.fee_head_name.split("~")[1], 10);
//       return numA - numB;
//     } else if (hasTildeA) {
//       // Keep entries with `~` before those without
//       return -1;
//     } else if (hasTildeB) {
//       return 1;
//     } else {
//       // If neither has `~`, maintain original order
//       return 0;
//     }
//   });

//   return (
//     <>
//       <Table
//         className=""
//         style={{ fontSize: "13px", borderBottom: "1px solid #e5e7eb" }}
//       >
//         <THead>
//           <Tr style={{ fontWeight: "bold", fontSize: "11px" }}>
//             <Th
//               style={{
//                 textAlign: "center",
//                 padding: "12px 6px", //7px 14px
//                 fontSize: "12px",
//               }}
//             >
//               <b>#</b>
//             </Th>
//             <Th
//               style={{
//                 textAlign: "start",
//                 padding: "12px 5px",
//                 fontSize: "12px",
//               }}
//             >
//               {" "}
//               <b>Fee Header</b>
//             </Th>
//             <Th
//               style={{
//                 textAlign: "center",
//                 padding: "12px 5px",
//                 fontSize: "12px",
//               }}
//             >
//               {" "}
//               <b>Amount</b>
//             </Th>
//             <Th
//               style={{
//                 textAlign: "center",
//                 padding: "12px 5px",
//                 fontSize: "12px",
//               }}
//             >
//               {" "}
//               <b>Exemption %</b>
//             </Th>
//           </Tr>
//         </THead>
//         {sortedData.length > 0 && (
//           <TBody>
//             {sortedData?.map((item, index) => {
//               const red_flag =
//                 item.fee_type == 1 || item.fee_type == 2 || item.fee_type == 3;
//               return (
//                 <Tr
//                   className={red_flag ? "bg-red-50" : ""}
//                   style={{
//                     cursor: item.fee_type == 2 ? "pointer" : "",
//                     fontSize: "13px",
//                     fontWeight: red_flag ? "600" : "",
//                     // color: red_flag ? "red" : "",
//                     borderLeft: red_flag
//                       ? "1px solid rgb(248 113 113/var(--tw-bg-opacity))"
//                       : "",
//                     borderRight: red_flag
//                       ? "1px solid rgb(248 113 113/var(--tw-bg-opacity))"
//                       : "",
//                   }}
//                 >
//                   <Td
//                     style={{
//                       margin: "0px",
//                       padding: "8px 0px",
//                       textAlign: "center",
//                     }}
//                   >
//                     {index + 1}
//                   </Td>
//                   <Td
//                     style={{
//                       margin: "0px",
//                       padding: "0px 0px 0px 5px",
//                       textAlign: "start",
//                     }}
//                   >
//                     {item.fee_type == 1 && (
//                       <Fee_reciept
//                         setrow_data={setrow_data}
//                         row_data={row_data}
//                         row={{
//                           id: student_profile?.last_receipt_no,
//                         }}
//                         student_profile={student_profile}
//                         fee_data={fee_data}
//                         setfee_data={setfee_data}
//                       >
//                         <span className="hover:underline">
//                           {item.fee_head_name?.split("~")?.[0]}
//                         </span>
//                       </Fee_reciept>
//                     )}
//                     {item.fee_type != 1 && (
//                       <span>{item.fee_head_name?.split("~")?.[0]}</span>
//                     )}
//                   </Td>
//                   <Td
//                     style={{
//                       margin: "0px",
//                       padding: "0px",
//                       textAlign: "center",
//                     }}
//                   >
//                     {Get_rounded_num_inr(item.payable_amt)}
//                   </Td>
//                   <Td
//                     style={{
//                       margin: "0px",
//                       padding: "0px",
//                       textAlign: "center",
//                       position: "relative",
//                     }}
//                   >
//                     {item.exemption + "%"}
//                     {(item.fee_type == "2" ||
//                       item.fee_type == 1 ||
//                       item.fee_type == 3 ||
//                       item.fee_type == 6) && (
//                       <HiX
//                         size={15}
//                         onClick={() => remove_fee(item)}
//                         style={{
//                           cursor: "pointer",
//                           position: "absolute",
//                           top: "10px",
//                           right: "8px",
//                         }}
//                       />
//                     )}
//                     {item.fee_type == 2 && (
//                       <HiPencil
//                         size={15}
//                         onClick={() => {
//                           setamount(item.payable_amt);
//                           openDialog();
//                         }}
//                         style={{
//                           cursor: "pointer",
//                           position: "absolute",
//                           top: "10px",
//                           right: "25px",
//                         }}
//                       />
//                     )}
//                   </Td>
//                 </Tr>
//               );
//             })}
//           </TBody>
//         )}
//       </Table>
//       <UpdateFinePopup
//         dialogIsOpen={dialogIsOpen}
//         setIsOpen={setIsOpen}
//         openDialog={openDialog}
//         amount={amount}
//         setamount={setamount}
//         setpaid_amt={setpaid_amt}
//         student_fee_details={student_fee_details}
//         setstudent_fee_details={setstudent_fee_details}
//         student_profile={student_profile}
//       />
//     </>
//   );
// };

// export default Table_Component;



import { Table } from "components/ui";
import React, { useState } from "react";
import { HiPencil, HiX } from "react-icons/hi";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import UpdateFinePopup from "../PopUps/update_fine_popup";
import Fee_reciept from "views/PDF/Components/Fee_reciept";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
const { Tr, Th, Td, THead, TBody } = Table;

const Table_Component = ({
  setbalance_removed,
  setstudent_fee_details,
  student_fee_details,
  setpaid_amt,
  student_profile,
}) => {
  const [dialogIsOpen, setIsOpen] = useState(false);
  const [amount, setamount] = useState(0);
  const [fine_id, setfine_id] = useState(0);

  const remove_fee = (item) => {
    // console.log({ item });
    if (item.fee_head == -1) {
      setbalance_removed(true);
    }
    const new_fees = student_fee_details.filter((el, index) => {
      return index != student_fee_details.indexOf(item);
    });
    setstudent_fee_details(new_fees);
    setpaid_amt(
      new_fees.reduce(
        (x, el) =>
          x +
          parseInt(
            el.exemption > 0
              ? el.amount - (el.amount * el.exemption) / 100
              : el.amount
          ),
        0
      )
    );
  };

  const openDialog = () => {
    setIsOpen(true);
  };

  const [row_data, setrow_data] = useState({});
  const [fee_data, setfee_data] = useState([]);
  const sortedData = student_fee_details?.filter(item => !item.student_id || item.student_id === student_profile?.id)?.sort((a, b) => {
    // Check if `fee_head_name` contains a `~`
    const hasTildeA = a?.fee_head_name?.includes("~");
    const hasTildeB = b?.fee_head_name?.includes("~");

    if (hasTildeA && hasTildeB) {
      // Sort by the number after `~` if both have it
      const numA = parseInt(a?.fee_head_name?.split("~")?.[1], 10);
      const numB = parseInt(b?.fee_head_name?.split("~")?.[1], 10);
      return numA - numB;
    } else if (hasTildeA) {
      // Keep entries with `~` before those without
      return -1;
    } else if (hasTildeB) {
      return 1;
    } else {
      // If neither has `~`, maintain original order
      return 0;
    }
  });

  return (
    <>
      <Table
        className=""
        style={{ fontSize: "13px", borderBottom: "1px solid #e5e7eb" }}
      >
        <THead>
          <Tr style={{ fontWeight: "bold", fontSize: "11px" }}>
            <Th
              style={{
                textAlign: "center",
                padding: "12px 6px", //7px 14px
                fontSize: "12px",
              }}
            >
              <b>#</b>
            </Th>
            <Th
              style={{
                textAlign: "start",
                padding: "12px 5px",
                fontSize: "12px",
              }}
            >
              {" "}
              <b>Fee Header</b>
            </Th>
            <Th
              style={{
                textAlign: "center",
                padding: "12px 5px",
                fontSize: "12px",
              }}
            >
              {" "}
              <b>Amount</b>
            </Th>
            <Th
              style={{
                textAlign: "center",
                padding: "12px 5px",
                fontSize: "12px",
              }}
            >
              {" "}
              <b>Exempt %</b>
            </Th>
          </Tr>
        </THead>
        {sortedData.length > 0 && (
          <TBody>
            {sortedData?.map((item, index) => {
              
              const red_flag =
                item.fee_type == 1 || item.fee_type == 2 || item.fee_type == 3;
              return (
                <Tr
                  className={red_flag ? "bg-red-50" : ""}
                  style={{
                    cursor: item.fee_type == 2 ? "pointer" : "",
                    fontSize: "13px",
                    fontWeight: red_flag ? "600" : "",
                    // color: red_flag ? "red" : "",
                    borderLeft: red_flag
                      ? "1px solid rgb(248 113 113/var(--tw-bg-opacity))"
                      : "",
                    borderRight: red_flag
                      ? "1px solid rgb(248 113 113/var(--tw-bg-opacity))"
                      : "",
                  }}
                >
                  <Td
                    style={{
                      margin: "0px",
                      padding: "8px 0px",
                      textAlign: "center",
                    }}
                  >
                    {index + 1}
                  </Td>
                  <Td
                    style={{
                      margin: "0px",
                      padding: "0px 0px 0px 5px",
                      textAlign: "start",
                    }}
                  >
                    {item.fee_type == 1 && (
                      <Fee_reciept
                        setrow_data={setrow_data}
                        row_data={row_data}
                        row={{
                          id: student_profile?.last_receipt_no,
                        }}
                        student_profile={student_profile}
                        fee_data={fee_data}
                        setfee_data={setfee_data}
                      >
                        <span className="hover:underline">
                          {item.fee_head_name?.split("~")?.[0]}
                        </span>
                      </Fee_reciept>
                    )}
                    {item.fee_type != 1 && (
                      <span>{item.fee_head_name?.split("~")?.[0]}</span>
                    )}
                  </Td>
                  <Td
                    style={{
                      margin: "0px",
                      padding: "0px",
                      textAlign: "center",
                    }}
                  >
                    {Get_rounded_num_inr(item.payable_amt)}
                  </Td>
                  <Td
                    style={{
                      margin: "0px",
                      padding: "0px",
                      textAlign: "center",
                      position: "relative",
                    }}
                  >
                    {item.exemption + "%"}
                    {(item.fee_type == "2" ||
                      item.fee_type == 1 ||
                      item.fee_type == 3 ||
                      item.fee_type == 6) && (
                        <HiX
                          size={15}
                          onClick={() => remove_fee(item)}
                          style={{
                            cursor: "pointer",
                            position: "absolute",
                            top: "10px",
                            right: "8px",
                          }}
                        />
                      )}
                    {item.fee_type == 2 && (
                      <HiPencil
                        size={15}
                        onClick={() => {
                          setamount(item.payable_amt);
                          openDialog();
                        }}
                        style={{
                          cursor: "pointer",
                          position: "absolute",
                          top: "10px",
                          right: "25px",
                        }}
                      />
                    )}
                  </Td>
                </Tr>
              );
            })}
          </TBody>
        )}
      </Table>
      <UpdateFinePopup
        dialogIsOpen={dialogIsOpen}
        setIsOpen={setIsOpen}
        openDialog={openDialog}
        amount={amount}
        setamount={setamount}
        setpaid_amt={setpaid_amt}
        student_fee_details={student_fee_details}
        setstudent_fee_details={setstudent_fee_details}
        student_profile={student_profile}
      />
    </>
  );
};

export default Table_Component;