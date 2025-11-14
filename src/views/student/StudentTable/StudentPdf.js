import React from "react";
import "../../PDF/pdf_print.css";
import Header from "views/PDF/Header";
import Title from "views/PDF/Title";
import Footer from "views/PDF/Footer";
import Content from "views/PDF/Content";
import { getFormattedDate } from "constants/app.constant";

// const Student_Pdf = ({ ref_p, data }) => {
//   const firstPageLimit = 50;
//   const otherPageLimit = 55;

//   let pages = [];
//   if (data.length > 0) {
//     pages.push(data.slice(0, firstPageLimit)); // First page (50 rows)
//     let remainingData = data.slice(firstPageLimit);
//     while (remainingData.length > 0) {
//       pages.push(remainingData.slice(0, otherPageLimit)); // Next pages (60 rows each)
//       remainingData = remainingData.slice(otherPageLimit);
//     }
//   }

//   return (
//     <div style={{ width: "100%", display: "none" }}>
//       <div
//         ref={ref_p}
//         style={{
//           width: "100%",
//           backgroundColor: "#fff",
//           minHeight: "100vh",
//           position: "relative",
//           paddingBottom: "60px",
//         }}
//       >
//         <Header />

//         {pages.map((pageData, pageIndex) => (
//           <div
//             key={pageIndex}
      
//           >
//             <table style={{ width: "100%" }}>
//               <thead>
//                 <tr>
//                   <th>
//                     <div>
//                       <Title title={"Student's List"} />
//                     </div>
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td>
//                     <Content>
//                       <div id="content_div" style={{ width: "100%", padding: "10px 0" }}>
//                         <div style={{ width: "100%" }}>
//                           <table style={{ width: "100%" }}>
//                             <thead>
//                               <tr
//                                 style={{
//                                   color: "#000",
//                                   borderTop: "1px dashed #000",
//                                   // borderBottom: "1px dashed #000",
//                                 }}
//                               >
//                                 <th style={{ paddingRight: "10px", textAlign: "end" }}>#</th>
//                                 <th style={{ paddingLeft: "10px", textAlign: "start" }}>RegNo</th>
//                                 <th style={{ paddingLeft: "10px", textAlign: "start" }}>DOA</th>
//                                 <th style={{ paddingRight: "10px", textAlign: "start" }}>Name</th>
//                                 <th style={{ paddingRight: "10px", textAlign: "start" }}>Father Name</th>
//                                 <th style={{ paddingRight: "10px", textAlign: "end" }}>Class</th>
//                                 <th style={{ paddingRight: "10px", textAlign: "end" }}>DOB</th>
//                                 <th style={{ paddingRight: "10px", textAlign: "end" }}>Phone</th>
//                               </tr>
//                             </thead>
//                             <tbody >
//                               {pageData.map((li, index) => (
//                                 <tr key={index} style={{ color: "#000", marginBottom: "10px" }}>
//                                   <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "center" }}>
//                                     {index + 1 + (pageIndex === 0 ? 0 : firstPageLimit + (pageIndex - 1) * otherPageLimit)}
//                                   </td>
//                                   <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "start" }}>
//                                     {li.st_id} / {li.scholar_no}
//                                   </td>
//                                   <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "start" }}>
//                                     {getFormattedDate(new Date(li.doa))}
//                                   </td>
//                                   <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "start" }}>
//                                     {li.name}
//                                   </td>
//                                   <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "start" }}>
//                                     {li.father_name}
//                                   </td>
//                                   <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "center" }}>
//                                     {li.promotion_table.class_name} / {li.promotion_table.section_name}
//                                   </td>
//                                   <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "end" }}>
//                                     {getFormattedDate(new Date(li.dob))}
//                                   </td>
//                                   <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "end" }}>
//                                     {li.primary_contact === 1
//                                       ? li.father_phone
//                                       : li.primary_contact === 2
//                                         ? li.mother_phone
//                                         : li.guardian_phone}
//                                   </td>
//                                 </tr>
//                               ))}
//                             </tbody>
//                           </table>
//                         </div>
//                       </div>
//                     </Content>
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         ))}

//         <div className="table-footer">
//           <Footer top={true} />
//         </div>
//       </div>
//     </div>
//   );
// };
const Student_Pdf = ({ ref_p, data }) => {
  const firstPageLimit = 51;
  const otherPageLimit = 56;

  let pages = [];

  if (data.length > 0) {
    if (data.length <= firstPageLimit) {
      pages.push(data);
    } else {
      pages.push(data.slice(0, firstPageLimit));
      let remainingData = data.slice(firstPageLimit);

      while (remainingData.length > 0) {
        const nextPage = remainingData.slice(0, otherPageLimit);
        if (nextPage.length > 0) {
          pages.push(nextPage);
        }
        remainingData = remainingData.slice(otherPageLimit);
      }
    }
  }

  return (
    <div style={{ width: "100%", display: "none" }}>
      <div
        ref={ref_p}
        style={{
          width: "100%",
          backgroundColor: "#fff",
        }}
      >
        <Header />

        {pages.map((pageData, pageIndex) => {
          const isLastPage = pageIndex === pages.length - 1;
          const globalIndexOffset =
            pageIndex === 0
              ? 0
              : firstPageLimit + (pageIndex - 1) * otherPageLimit;

          return (
            <div
              key={pageIndex}
              className="print-page"
              style={{
                breakAfter: isLastPage ? "auto" : "page",
                paddingBottom: isLastPage ? "80px" : "5px",
              }}
            >
              <table style={{ width: "100%" }}>
                <thead>
                  <tr>
                    <th>
                      <div>
                        <Title title={"Student's List"} />
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <Content>
                        <div
                          id="content_div"
                          style={{ width: "100%", padding: "10px 0" }}
                        >
                          <div style={{ width: "100%" }}>
                            <table style={{ width: "100%" }}>
                              <thead>
                                <tr
                                  style={{
                                    color: "#000",
                                    borderTop: "1px dashed #000",
                                    borderBottom: "1px dashed #000",

                                  }}
                                >
                                  <th style={{ paddingRight: "10px", textAlign: "end" }}>#</th>
                                  <th style={{ paddingLeft: "10px", textAlign: "start" }}>RegNo</th>
                                  <th style={{ paddingLeft: "10px", textAlign: "start" }}>DOA</th>
                                  <th style={{ paddingRight: "10px", textAlign: "start" }}>Name</th>
                                  <th style={{ paddingRight: "10px", textAlign: "start" }}>Father Name</th>
                                  <th style={{ paddingRight: "10px", textAlign: "end" }}>Class</th>
                                  <th style={{ paddingRight: "10px", textAlign: "end" }}>DOB</th>
                                  <th style={{ paddingRight: "5px", textAlign: "center" }}>Phone</th>
                                </tr>
                              </thead>
                              <tbody>
                                {pageData.map((li, index) => (
                                  <tr key={index} style={{ color: "#000" }}>
                                    <td style={{ fontSize: "10px", textAlign: "center" }}>
                                      {globalIndexOffset + index + 1}
                                    </td>
                                    <td style={{ fontSize: "10px", textAlign: "start" }}>
                                      {li.st_id} / {li.scholar_no}
                                    </td>
                                    <td style={{ fontSize: "10px", textAlign: "start" }}>
                                      {getFormattedDate(new Date(li.doa))}
                                    </td>
                                    <td style={{ fontSize: "10px", textAlign: "start" }}>
                                      {li.name}
                                    </td>
                                    <td style={{ fontSize: "10px", textAlign: "start" }}>
                                      {li.father_name}
                                    </td>
                                    <td style={{ fontSize: "10px", textAlign: "center" }}>
                                      {li.promotion_table.class_name} / {li.promotion_table.section_name}
                                    </td>
                                    <td style={{ fontSize: "10px", textAlign: "end" }}>
                                      {getFormattedDate(new Date(li.dob))}
                                    </td>
                                    <td style={{ fontSize: "10px", textAlign: "center" }}>
                                      {li.primary_contact === 1
                                        ? li.father_phone
                                        : li.primary_contact === 2
                                        ? li.mother_phone
                                        : li.guardian_phone}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </Content>
                    </td>
                  </tr>
                </tbody>
              </table>

              {isLastPage && (
                <div className="table-footer">
                  <Footer top={true} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};


export default Student_Pdf;
