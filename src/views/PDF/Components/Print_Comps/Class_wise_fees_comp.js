import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
// import "../../pdf_print.css";
import Content from "../../Content";
import Get_rounded_num from "utilities/GetRoundedNum";
import { get_arr_sum } from "utilities/Get_arr_sum";
import "../../student_print.css";

// const Class_wise_fees_comp = ({ fee_arr, start_date, end_date, ref_p }) => {
//   const getFormattedDate = (date) => {
//     return new Intl.DateTimeFormat("en-GB", {
//       day: "2-digit",
//       month: "2-digit",
//       year: "numeric",
//     }).format(new Date(date));
//   };

//   const splitPages = (data) => {
//     const result = [];
//     if (data.length <= 2) {
//       result.push(data);
//     } else {
//       result.push(data.slice(0, 2));
//       for (let i = 2; i < data.length; i += 2) {
//         result.push(data.slice(i, i + 2));
//       }
//     }
//     return result;
//   };

//   const paginatedData = splitPages(fee_arr);

//   return (
//     <div className="w-full hidden">
//       <div
//         ref={ref_p}
//         className="w-full "
//         style={{
//           width: "100%",
//           backgroundColor: "#fff",
//           minHeight: "100%",
//           position: "relative",
//         }}
//       >

//         <div className="print-component-container">
//           {paginatedData.map((pageData, pageIndex) => {
//             const isLastPage = pageIndex === paginatedData.length - 1;
//             const globalIndexOffset = paginatedData
//               .slice(0, pageIndex)
//               .reduce((acc, curr) => acc + curr.length, 0);

//             return (
//               <div
//                 key={pageIndex}
//                 className="print-page"
//                 style={{
//                   minHeight: "auto",
//                   backgroundColor: "#fff",
//                 }}
//               >
//                 {pageIndex === 0 &&
//                   <div className="print-header">
//                     <Header />
//                   </div>
//                 }
//                 <table className="print-component" style={{ width: "100%" }}>
//                   <thead>
//                     <tr>
//                       <th>
//                         <Title title={`Student-wise Collection`} />
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     <tr>
//                       <td>
//                         <Content>
//                           <div className="w-full">
//                             {pageData.map((el, index) => (
//                               <div
//                                 key={index}
//                                 className="w-full page-break"
//                                 style={{ breakInside: "avoid" }}
//                               >
//                                 {/* Class Header */}
//                                 <div
//                                   className="w-full flex justify-between items-center px-3"
//                                   style={{ color: "#000" }}
//                                 >
//                                   <span style={{ fontSize: "16px", fontWeight: "600" }}>
//                                     <span style={{ fontSize: "12px" }}>CLASS</span>:{" "}
//                                     {el.class_name}
//                                   </span>
//                                 </div>

//                                 {/* Table */}
//                                 <table style={{ width: "100%", marginTop: "6px" }}>
//                                   <thead>
//                                     <tr
//                                       style={{
//                                         color: "#000",
//                                         borderTop: "1px dashed #000",
//                                         borderBottom: "1px dashed #000",
//                                       }}
//                                     >
//                                       <th style={{ textAlign: "end" }}>#</th>
//                                       <th style={{ textAlign: "center" }}>Date</th>
//                                       <th style={{ textAlign: "start" }}>Reg#</th>
//                                       <th style={{ textAlign: "start" }}>Name</th>
//                                       <th style={{ textAlign: "end" }}>Fee Due</th>
//                                       <th style={{ textAlign: "end" }}>Rebate</th>
//                                       <th style={{ textAlign: "end" }}>Exempt</th>
//                                       <th style={{ textAlign: "end" }}>Balance</th>
//                                       <th style={{ textAlign: "end", paddingRight: "12px" }}>Paid</th>
//                                     </tr>
//                                   </thead>
//                                   <tbody className="border-b">
//                                     {el.fee_data.map((li, i) => (
//                                       <tr key={i} style={{ color: "#000" }}>
//                                         <td style={{ textAlign: "end" }}>{i + 1}</td>
//                                         <td style={{ textAlign: "center" }}>
//                                           {getFormattedDate(li?.txn_date)}
//                                         </td>
//                                         <td style={{ textAlign: "start" }}>
//                                           {li?.st_id
//                                             ?.replace("ST-", "")
//                                             .split(" ")[0]
//                                             .replace(/^0+/, "")}
//                                         </td>
//                                         <td style={{ textAlign: "start" }}>{li.name}</td>
//                                         <td style={{ textAlign: "end" }}>
//                                           {Get_rounded_num(li.amt_due, 2)}
//                                         </td>
//                                         <td style={{ textAlign: "end" }}>
//                                           {Get_rounded_num(li.rebate, 2)}
//                                         </td>
//                                         <td style={{ textAlign: "end" }}>
//                                           {Get_rounded_num(li.exemption_amt, 2)}
//                                         </td>
//                                         <td style={{ textAlign: "end" }}>
//                                           {Get_rounded_num(li.balance, 2)}
//                                         </td>
//                                         <td style={{ textAlign: "end", paddingRight: "12px" }}>
//                                           {Get_rounded_num(li.paid_amt, 2)}
//                                         </td>
//                                       </tr>
//                                     ))}

//                                     {/* Totals Row */}
//                                     <tr style={{ color: "#000", fontWeight: "600" }}>
//                                       <td></td>
//                                       <td>Total</td>
//                                       <td></td>
//                                       <td></td>
//                                       <td style={{ textAlign: "end" }}>
//                                         {Get_rounded_num(
//                                           get_arr_sum(el.fee_data, "amt_due"),
//                                           2
//                                         )}
//                                       </td>
//                                       <td style={{ textAlign: "end" }}>
//                                         {Get_rounded_num(
//                                           get_arr_sum(el.fee_data, "rebate"),
//                                           2
//                                         )}
//                                       </td>
//                                       <td style={{ textAlign: "end" }}>
//                                         {Get_rounded_num(
//                                           get_arr_sum(el.fee_data, "exemption_amt"),
//                                           2
//                                         )}
//                                       </td>
//                                       <td style={{ textAlign: "end" }}>
//                                         {Get_rounded_num(get_arr_sum(el.fee_data, "balance"), 2)}
//                                       </td>
//                                       <td style={{ textAlign: "end", paddingRight: "12px" }}>
//                                         {Get_rounded_num(get_arr_sum(el.fee_data, "paid_amt"), 2)}
//                                       </td>
//                                     </tr>
//                                   </tbody>
//                                 </table>
//                               </div>
//                             ))}
//                           </div>
//                         </Content>
//                       </td>
//                     </tr>
//                   </tbody>

//                 </table>
//                 {isLastPage && (
//                   <Footer top={true} />
//                 )}
//               </div>
//             );
//           })}

//         </div>
//       </div>
//     </div>

//   );
// };
const Class_wise_fees_comp = ({ fee_arr, start_date, end_date, ref_p }) => {
  const RECORDS_PER_PAGE = 39; // Limit records per page

  const getFormattedDate = (date) => {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date(date));
  };

  // Helper function to chunk fee data into pages
  const chunkFeeData = (feeData, chunkSize) => {
    const chunks = [];
    for (let i = 0; i < feeData.length; i += chunkSize) {
      chunks.push(feeData.slice(i, i + chunkSize));
    }
    return chunks;
  };

  // Process fee_arr to create paginated structure
  const createPaginatedData = (fee_arr) => {
    const result = [];

    fee_arr.forEach((classData) => {
      const feeDataChunks = chunkFeeData(classData.fee_data, RECORDS_PER_PAGE);

      feeDataChunks.forEach((chunk, pageIndex) => {
        result.push({
          ...classData,
          fee_data: chunk,
          pageIndex: pageIndex,
          totalPages: feeDataChunks.length,
          originalFeeData: classData.fee_data // Keep reference to original data for totals
        });
      });
    });

    return result;
  };

  const paginatedData = createPaginatedData(fee_arr);

  // Split paginated data into groups of 2 classes per print page (as original logic)
  const splitPages = (data) => {
    const result = [];
    if (data.length <= 2) {
      result.push(data);
    } else {
      result.push(data.slice(0, 2));
      for (let i = 2; i < data.length; i += 2) {
        result.push(data.slice(i, i + 2));
      }
    }
    return result;
  };

  const finalPaginatedData = splitPages(paginatedData);

  return (
    <div className="w-full hidden">
      <div
        ref={ref_p}
        className="w-full "
        style={{
          width: "100%",
          backgroundColor: "#fff",
          minHeight: "100%",
          position: "relative",
        }}
      >
        <div className="print-component-container">
          {finalPaginatedData.map((pageData, pageIndex) => {
            const isLastPage = pageIndex === finalPaginatedData.length - 1;
            const globalIndexOffset = finalPaginatedData
              .slice(0, pageIndex)
              .reduce((acc, curr) => acc + curr.length, 0);

            return (
              <div
                key={pageIndex}
                className="print-page"
                style={{
                  minHeight: "auto",
                  backgroundColor: "#fff",
                }}
              >
                {pageIndex === 0 && (
                  <div className="print-header">
                    <Header />
                  </div>
                )}
                <table className="print-component" style={{ width: "100%" }}>
                  <thead>
                    <tr>
                      <th>
                        <Title title={`Student-wise Collection`} />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <Content>
                          <div className="w-full">
                            {pageData.map((el, index) => (
                              <div
                                key={`${el.class_name}-${el.pageIndex}-${index}`}
                                className="w-full page-break"
                                style={{ breakInside: "avoid" }}
                              >
                                {/* Class Header */}
                                <div
                                  className="w-full flex justify-between items-center px-3"
                                  style={{ color: "#000" }}
                                >
                                  <span style={{ fontSize: "16px", fontWeight: "600" }}>
                                    <span style={{ fontSize: "12px" }}>CLASS</span>:{" "}
                                    {el.class_name}
                                    {el.totalPages > 1 && (
                                      <span style={{ fontSize: "12px", fontWeight: "400", marginLeft: "8px" }}>
                                        (Page {el.pageIndex + 1} of {el.totalPages})
                                      </span>
                                    )}
                                  </span>
                                </div>

                                {/* Table */}
                                <table style={{ width: "100%", marginTop: "6px" }}>
                                  <thead>
                                    <tr
                                      style={{
                                        color: "#000",
                                        borderTop: "1px dashed #000",
                                        borderBottom: "1px dashed #000",
                                      }}
                                    >
                                      <th style={{ textAlign: "end" }}>#</th>
                                      <th style={{ textAlign: "center" }}>Date</th>
                                      <th style={{ textAlign: "start" }}>Reg#</th>
                                      <th style={{ textAlign: "start" }}>Name</th>
                                      <th style={{ textAlign: "end" }}>Fee Due</th>
                                      <th style={{ textAlign: "end" }}>Rebate</th>
                                      <th style={{ textAlign: "end" }}>Exempt</th>
                                      <th style={{ textAlign: "end" }}>Balance</th>
                                      <th style={{ textAlign: "end", paddingRight: "12px" }}>Paid</th>
                                    </tr>
                                  </thead>
                                  <tbody className="border-b">
                                    {el.fee_data.map((li, i) => {
                                      // Calculate actual record number across all pages
                                      const actualRecordNumber = (el.pageIndex * RECORDS_PER_PAGE) + i + 1;

                                      return (
                                        <tr key={i} style={{ color: "#000" }}>
                                          <td style={{ textAlign: "end" }}>{actualRecordNumber}</td>
                                          <td style={{ textAlign: "center" }}>
                                            {getFormattedDate(li?.txn_date)}
                                          </td>
                                          <td style={{ textAlign: "start" }}>
                                            {li?.st_id
                                              ?.replace("ST-", "")
                                              .split(" ")[0]
                                              .replace(/^0+/, "")}
                                          </td>
                                          <td style={{ textAlign: "start" }}>{li.name}</td>
                                          <td style={{ textAlign: "end" }}>
                                            {Get_rounded_num(li.amt_due, 2)}
                                          </td>
                                          <td style={{ textAlign: "end" }}>
                                            {Get_rounded_num(li.rebate, 2)}
                                          </td>
                                          <td style={{ textAlign: "end" }}>
                                            {Get_rounded_num(li.exemption_amt, 2)}
                                          </td>
                                          <td style={{ textAlign: "end" }}>
                                            {Get_rounded_num(li.balance, 2)}
                                          </td>
                                          <td style={{ textAlign: "end", paddingRight: "12px" }}>
                                            {Get_rounded_num(li.paid_amt, 2)}
                                          </td>
                                        </tr>
                                      );
                                    })}

                                    {/* Totals Row - Show on last page of each class or if single page */}
                                    {(el.pageIndex === el.totalPages - 1) && (
                                      <tr style={{ color: "#000", fontWeight: "600" }}>
                                        <td></td>
                                        <td>Total</td>
                                        <td></td>
                                        <td></td>
                                        <td style={{ textAlign: "end" }}>
                                          {Get_rounded_num(
                                            get_arr_sum(el.originalFeeData, "amt_due"),
                                            2
                                          )}
                                        </td>
                                        <td style={{ textAlign: "end" }}>
                                          {Get_rounded_num(
                                            get_arr_sum(el.originalFeeData, "rebate"),
                                            2
                                          )}
                                        </td>
                                        <td style={{ textAlign: "end" }}>
                                          {Get_rounded_num(
                                            get_arr_sum(el.originalFeeData, "exemption_amt"),
                                            2
                                          )}
                                        </td>
                                        <td style={{ textAlign: "end" }}>
                                          {Get_rounded_num(get_arr_sum(el.originalFeeData, "balance"), 2)}
                                        </td>
                                        <td style={{ textAlign: "end", paddingRight: "12px" }}>
                                          {Get_rounded_num(get_arr_sum(el.originalFeeData, "paid_amt"), 2)}
                                        </td>
                                      </tr>
                                    )}
                                  </tbody>
                                </table>
                              </div>
                            ))}
                          </div>
                        </Content>
                      </td>
                    </tr>
                  </tbody>
                </table>
                {isLastPage && <Footer top={true} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Class_wise_fees_comp;
