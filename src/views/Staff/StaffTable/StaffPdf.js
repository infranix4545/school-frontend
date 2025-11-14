import React from "react";
import "../../PDF/pdf_print.css";
import Header from "views/PDF/Header";
import Title from "views/PDF/Title";
import Footer from "views/PDF/Footer";
import Content from "views/PDF/Content";

const Staff_Pdf = ({ ref_p, data }) => {
  function convertDateToYYMMDD(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear().toString();
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  // Function to split the data: first page = 50, remaining pages = 55
  const firstPageLimit = 50;
  const otherPageLimit = 55;

  let pages = [];
  if (data.length > 0) {
    pages.push(data.slice(0, firstPageLimit)); // First page (50 rows)

    let remainingData = data.slice(firstPageLimit);
    while (remainingData.length > 0) {
      pages.push(remainingData.slice(0, otherPageLimit)); // Next pages (55 rows each)
      remainingData = remainingData.slice(otherPageLimit);
    }
  }

  return (
    <div style={{ width: "100%", display: "none" }}>
      <div
        ref={ref_p}
        style={{
          width: "100%",
          backgroundColor: "#fff",
          minHeight: "100vh",
          position: "relative",
        }}
      >
        <Header />

        {pages.map((pageData, pageIndex) => (
          <div
            key={pageIndex}
            style={{
              pageBreakAfter: pageIndex < pages.length - 1 ? "always" : "auto",
            }}
          >
            <table style={{ width: "100%" }}>
              <thead>
                <tr>
                  <th>
                    <div>
                      <Title title={"Staff's List"} />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <Content>
                      <div id="content_div" style={{ width: "100%", padding: "10px 0" }}>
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
                                <th style={{ paddingLeft: "10px", textAlign: "start" }}>DOJ</th>
                                <th style={{ paddingRight: "10px", textAlign: "start" }}>Name</th>
                                <th style={{ paddingRight: "10px", textAlign: "start" }}>Father</th>
                                <th style={{ paddingRight: "10px", textAlign: "end" }}>Sex</th>
                                <th style={{ paddingRight: "10px", textAlign: "end" }}>DOB</th>
                                <th style={{ paddingRight: "10px", textAlign: "end" }}>Type</th>
                                <th style={{ paddingRight: "10px", textAlign: "end" }}>Desig</th>
                                <th style={{ paddingRight: "10px", textAlign: "end" }}>Phone</th>
                              </tr>
                            </thead>
                            <tbody>
                              {pageData.map((li, index) => (
                                <tr key={index} style={{ color: "#000", marginBottom: "10px" }}>
                                  <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "center" }}>
                                    {index + 1 + (pageIndex === 0 ? 0 : firstPageLimit + (pageIndex - 1) * otherPageLimit)}
                                  </td>
                                  <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "start" }}>
                                    {li.id} / {li.staff_id}
                                  </td>
                                  <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "start" }}>
                                    {convertDateToYYMMDD(li.doj)}
                                  </td>
                                  <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "start" }}>
                                    {li.name}
                                  </td>
                                  <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "start" }}>
                                    {li.father_name}
                                  </td>
                                  <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "center" }}>
                                    {li.gender == 1 ? "M" : li.gender == 2 ? "F" : "Other"}
                                  </td>
                                  <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "end" }}>
                                    {convertDateToYYMMDD(li.dob)}
                                  </td>
                                  <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "center" }}>
                                    {li.staff_type == 1 ? "T" : "NT"}
                                  </td>
                                  <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "center" }}>
                                    {li.m_designation?.designation}
                                  </td>
                                  <td style={{ paddingRight: "5px", fontSize: "10px", textAlign: "end" }}>
                                    {li.permanent_phone}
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
          </div>
        ))}

        <div className="table-footer">
          <Footer top={true} />
        </div>
      </div>
    </div>
  );
};


export default Staff_Pdf;
