import React from "react";
import Header from "../Header";
import Title from "../Title";
import Content from "../Content";
import Footer from "../Footer";
import print_icon from "assets/images/print_icon.png";
import { getFormattedDate } from "constants/app.constant";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { useSelector } from "react-redux";

const Fee_rct_comp = (props) => {
  const {
    show_footer,
    student_profile,
    fee_data,
    row_data,
    generatepdf,
    dialog,
    double_flag
  } = props;
  const tableCellStyle = {
    border: "1px solid #000",
    padding: "2px",
    paddingRight: "4px",
    color: "#000",
  };

  const tableStyle = {
    border: "1px solid #000",
    borderCollapse: "collapse",
    width: "100%",
  };

  const thStyle = {
    border: "1px solid #000",
    padding: "2px",
    textAlign: "left",
    paddingLeft: "12px",
    color: "#000",
  };

  const tdStyle = {
    border: "1px solid #000",
    padding: "1px",
    fontSize: "12px",
    paddingLeft: "12px",
    color: "#000",
  };

  const month_options = [
    {
      value: "1",
      label: "Jan",
    },
    {
      value: "2",
      label: "Feb",
    },
    {
      value: "3",
      label: "Mar",
    },
    {
      value: "4",
      label: "Apr",
    },
    {
      value: "5",
      label: "May",
    },
    {
      value: "6",
      label: "Jun",
    },
    {
      value: "7",
      label: "Jul",
    },
    {
      value: "8",
      label: "Aug",
    },
    {
      value: "9",
      label: "Sept",
    },
    {
      value: "10",
      label: "Oct",
    },
    {
      value: "11",
      label: "Nov",
    },
    {
      value: "12",
      label: "Dec",
    },
  ];
  const sortedFeeData = fee_data[0]?.result
  const stId = student_profile[0]?.st_id || row_data?.st_id;
  const scholarNo = student_profile[0]?.scholar_no || row_data?.scholar_no;
// console.log(student_profile);
// console.log(row_data);

  // console.log(fee_data[0]?.exemption_amt);
  const { session_start } = useSelector((state) => state?.base?.session_list);
  // console.log("session_start", session_start);


  return (
    <>
      <div
        style={{
          position: "relative",
          width: "100%",
          backgroundColor: "white",
          height: show_footer && "100vh",
        }}
      >
        {!show_footer && (
          <img
            style={{
              zIndex: "20",
              height: "15px",
              right: "17px",
              top: "8px",
              cursor: "pointer",
              position: "absolute",
            }}
            onClick={() => {
              if (generatepdf) {
                generatepdf();
              }
            }}
            src={print_icon}
          />
        )}
        {!dialog && (
          <div
            style={{ width: "100%", backgroundColor: "#000", height: "10px" }}
          ></div>
        )}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "white",
            zIndex: 0,
          }}
        ></div>

        <div className="px-2" style={{ position: "relative", zIndex: 0 }}>
          <Header dialog={dialog} img_ml={"5px"} div_pl={"90px"} />
          <Title title={"Fee Reciept"} />
        </div>
        <Content>

          {fee_data[0]?.cancel_status && (
            <div
              style={{
                position: "absolute", // Positioned relative to the parent container
                top: !show_footer ? "35%" : "14%",
                left: 0,
                width: "100%", // Match the width of the parent
                height: !show_footer ? "40%" : "20%", // Match the height of the parent
                zIndex: 1000, // Below the content but above the background
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                opacity: 0.1, // Light opacity for watermark effect
                fontSize: !show_footer ? "80px" : "100px", // Large font size for watermark
                fontWeight: "bold",
                color: "red", // Watermark color
                transform: "rotate(-10deg)", // Diagonal rotation for watermark style
                pointerEvents: "none", // Prevent interaction with the watermark
                userSelect: "none", // Disable text selection
              }}
            >
              CANCELLED
            </div>
          )}

          <div className="px-8" style={{ position: "relative", zIndex: 1 }}>
            <div
              style={{ color: "#000" }}
              className="flex justify-between mt-2 mb-2 w-full"
            >
              <div className="flex flex-col mt-1">
                <table>
                  <tbody>
                    <tr>
                      <td className="pl-2 min-w-[40%] text-[12px] ">
                        Receipt No
                      </td>
                      <td className="text-[12px] font-semibold  pl-2">:</td>
                      <td className="text-[12px] font-semibold    pl-2">
                        {row_data?.rct_id}
                      </td>
                    </tr>
                    <tr>
                      <td className="pl-2 min-w-[40%] text-[12px]">
                        Deposit Date
                      </td>
                      <td className="text-[12px] font-semibold  pl-2">:</td>
                      <td className="text-[12px] font-semibold   pl-2">
                        {getFormattedDate(new Date(row_data?.txn_date))}
                      </td>
                    </tr>
                    <tr>
                      <td className="pl-2 min-w-[40%] text-[12px]">Session</td>
                      <td className="text-[12px] font-semibold  pl-2">:</td>
                      <td className="text-[12px] font-semibold    pl-2">
                        {row_data?.session}
                      </td>
                    </tr>
                    {row_data?.installments != '' && <tr>
                      <td className="pl-2 min-w-[40%] text-[12px]">
                        Installments
                      </td>
                      <td className="text-[12px]  pl-2">:</td>
                      <td className="text-[12px] pl-2">
                        <div className="flex flex-wrap items-center">
                          <span className="font-semibold  text-[12px]">
                            {row_data?.installments}
                          </span>

                        </div>
                      </td>
                    </tr>}
                    {row_data?.installments != '' && <tr>
                      <td></td>
                      <td></td>
                      <td
                        className="text-[12px]  pl-2 max-w-[160px]"
                        style={{ wordBreak: "break-word" }}
                      >
                        <div className="text-[11px] leading-3">
                          {row_data?.installment_months?.trim()
                            ? (() => {
                              // Convert to array of selected months
                              const selectedMonths = row_data.installment_months
                                .split(",")
                                .map((m) => m.trim());

                              // Assume you have session_start_month (e.g., "4" for April)
                              const startMonth = Number(session_start);

                              // Sort the month_options based on academic session cycle
                              const sortedMonthOptions = [...month_options].sort((a, b) => {
                                const aVal = Number(a.value);
                                const bVal = Number(b.value);

                                // Shift months so session_start_month comes first
                                const aShift = (aVal - startMonth + 12) % 12;
                                const bShift = (bVal - startMonth + 12) % 12;

                                return aShift - bShift;
                              });

                              // Filter only selected months and map to labels
                              return (
                                sortedMonthOptions
                                  ?.filter((el) => selectedMonths.includes(el.value))
                                  ?.map((li) => li.label)
                                  ?.join(", ") || "-"
                              );
                            })()
                            : "-"}


                        </div>
                      </td>
                    </tr>}
                  </tbody>
                </table>
              </div>

              <div className="mr-1">
                <table>
                  <tbody>
                    <tr>
                      <td
                        style={{ ...tableCellStyle, paddingLeft: "4px" }}
                        className="pl-2 w-[60px] text-[12px]"
                      >
                        Reg/SR
                      </td>
                      <td
                        style={{ ...tableCellStyle, paddingLeft: "4px" }}
                        className="text-[12px] font-semibold min-w-[170px] pl-2"
                      >
                        {stId ? `${stId}${scholarNo ? `/${scholarNo}` : ''}` : scholarNo || ''}
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{ ...tableCellStyle, paddingLeft: "4px" }}
                        className="pl-2 w-[60px] text-[12px]"
                      >
                        Name
                      </td>
                      <td
                        style={{ ...tableCellStyle, paddingLeft: "4px" }}
                        className="text-[12px] font-semibold min-w-[170px] pl-2"
                      >
                        {row_data?.name}
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{ ...tableCellStyle, paddingLeft: "4px" }}
                        className="pl-2 w-[60px] text-[12px]"
                      >
                        Father
                      </td>
                      <td
                        style={{ ...tableCellStyle, paddingLeft: "4px" }}
                        className="text-[12px] font-semibold min-w-[160px] pl-2"
                      >
                        {row_data?.father_name}
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{ ...tableCellStyle, paddingLeft: "4px" }}
                        className="pl-2 w-[60px] text-[12px]"
                      >
                        Class
                      </td>
                      <td
                        style={{ ...tableCellStyle, paddingLeft: "4px" }}
                        className="text-[12px] font-semibold min-w-[160px] pl-2"
                      >
                        {row_data?.class_name
                          ? `${row_data.class_name}${row_data.section_name ? "/" + row_data.section_name : ""}`
                          : row_data?.section_name || ""}

                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div>

            </div>
            <div className="mt-2 px-1">
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th
                      style={thStyle}
                      className="text-[13px] text-center w-[5%] px-2 pl-3"
                    >
                      {"   "}#
                    </th>
                    <th
                      style={thStyle}
                      className="text-[13px] min-w-[88%] pl-4 p-4"
                    >
                      {" "}
                      Particulars
                    </th>
                    <th
                      style={{
                        ...thStyle,
                        textAlign: "right",
                        paddingRight: "4px",
                      }}
                      className="text-[13px]  w-[110px] "
                    >
                      {" "}
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedFeeData?.length > 0 &&
                    sortedFeeData?.map((el, index) => {
                      return (
                        <tr>
                          <td style={tdStyle} className="">
                            {index + 1}
                          </td>
                          <td style={tdStyle}>
                            <div className="flex justify-between">
                              <span className="">{el.fee_head_name?.split("~")[0]}</span>
                              {el.exemption > 0 && (
                                <span className="mr-16">
                                  {"@" + el.exemption + "%"}
                                </span>
                              )}
                            </div>
                          </td>
                          <td
                            style={{ ...tdStyle, paddingRight: "4px" }}
                            className="text-right pr-2"
                          >
                            {Get_rounded_num_inr(el.amount)}
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
            <div
              className="flex justify-between px-1 pb-1"
              style={{ alignItems: "end" }}
            >
              <div className="flex align-bottom text-[12px] text-black font-bold ">
                <p>Counter Signature...</p>
              </div>

              <div className="text-right flex justify-end">
                <table>
                  {fee_data[0]?.result?.length > 0 && (
                    <tbody>
                      <tr>
                        <td
                          className="text-[13px] font-semibold pr-1 border-b border-l border-r border-black w-[110px]"
                          style={{
                            padding: "2px",
                            paddingRight: "4px",
                            color: "#000",
                          }}
                        >
                          Total
                        </td>
                        <td
                          style={{
                            padding: "2px",
                            paddingRight: "4px",
                            color: "#000",
                          }}
                          className="text-[13px] font-semibold w-[110px] border-b border-l border-r border-black "
                        >
                          {Get_rounded_num_inr(fee_data[0]?.result
                            .reduce((x, y) => x + parseFloat(y.amount), 0)
                          )}
                        </td>
                      </tr>
                      {fee_data[0]?.rebate == 0 ? (
                        <></>
                      ) : (
                        <tr>
                          <td
                            style={tableCellStyle}
                            className="text-[13px] pr-1 "
                          >
                            (-) Rebate
                          </td>
                          <td
                            style={tableCellStyle}
                            className="text-[13px]  w-[75px] pr-2"
                          >
                            {Get_rounded_num_inr(fee_data[0]?.rebate)}
                          </td>
                        </tr>
                      )}

                      {fee_data[0]?.exemption_amt == 0 || fee_data[0]?.exemption_amt == null ? (
                        <></>
                      ) : (
                        <tr>
                          <td style={tableCellStyle} className="text-[13px] pr-1">
                            Exemption
                          </td>
                          <td
                            style={tableCellStyle}
                            className="text-[13px]  w-[75px] pr-2"
                          >
                            {Get_rounded_num_inr(fee_data[0]?.exemption_amt)}

                          </td>
                        </tr>
                      )}
                      {row_data?.balance == undefined ||
                        row_data?.balance == 0 ? (
                        <></>
                      ) : (
                        <tr>
                          <td
                            style={tableCellStyle}
                            className="text-[13px] pr-1 font-semibold"
                          >
                            Balance
                          </td>
                          <td
                            style={tableCellStyle}
                            className="text-[13px]  w-[75px] pr-2 font-semibold"
                          >
                            {Get_rounded_num_inr(row_data?.balance)}

                          </td>
                        </tr>
                      )}
                      <tr>
                        <td
                          style={tableCellStyle}
                          className="text-[13px] pr-1 font-semibold"
                        >
                          TOTAL PAID
                        </td>
                        <td
                          style={tableCellStyle}
                          className="text-[13px] font-semibold pr-2"
                        >
                          {Get_rounded_num_inr(fee_data[0]?.paid_amt)}
                        </td>
                      </tr>
                    </tbody>
                  )}
                </table>
              </div>
            </div>

            {show_footer && <Footer />}
          </div>
        </Content>
        {/* <hr/> */}
        <div className="border-t h-1 border-gray-400 border-dashed my-4" />

        {double_flag && <div className="px-2" style={{ position: "relative", zIndex: 0 }}>
          <Header dialog={dialog} img_ml={"5px"} div_pl={"90px"} />
          <Title title={"Fee Reciept"} />
        </div>}
        {double_flag &&
          <Content>

            {fee_data[0]?.cancel_status && (
              <div
                style={{
                  position: "absolute", // Positioned relative to the parent container
                  top: !show_footer ? "35%" : "14%",
                  left: 0,
                  width: "100%", // Match the width of the parent
                  height: !show_footer ? "40%" : "20%", // Match the height of the parent
                  zIndex: 1000, // Below the content but above the background
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  opacity: 0.1, // Light opacity for watermark effect
                  fontSize: !show_footer ? "80px" : "100px", // Large font size for watermark
                  fontWeight: "bold",
                  color: "red", // Watermark color
                  transform: "rotate(-10deg)", // Diagonal rotation for watermark style
                  pointerEvents: "none", // Prevent interaction with the watermark
                  userSelect: "none", // Disable text selection
                }}
              >
                CANCELLED
              </div>
            )}

            <div className="px-8" style={{ position: "relative", zIndex: 1 }}>
              <div
                style={{ color: "#000" }}
                className="flex justify-between mt-2 mb-2 w-full"
              >
                <div className="flex flex-col mt-1">
                  <table>
                    <tbody>
                      <tr>
                        <td className="pl-2 min-w-[40%] text-[12px] ">
                          Receipt No
                        </td>
                        <td className="text-[12px] font-semibold  pl-2">:</td>
                        <td className="text-[12px] font-semibold    pl-2">
                          {row_data?.rct_id}
                        </td>
                      </tr>
                      <tr>
                        <td className="pl-2 min-w-[40%] text-[12px]">
                          Deposit Date
                        </td>
                        <td className="text-[12px] font-semibold  pl-2">:</td>
                        <td className="text-[12px] font-semibold   pl-2">
                          {getFormattedDate(new Date(row_data?.txn_date))}
                        </td>
                      </tr>
                      <tr>
                        <td className="pl-2 min-w-[40%] text-[12px]">Session</td>
                        <td className="text-[12px] font-semibold  pl-2">:</td>
                        <td className="text-[12px] font-semibold    pl-2">
                          {row_data?.session}
                        </td>
                      </tr>
                      {row_data?.installments != '' && <tr>
                        <td className="pl-2 min-w-[40%] text-[12px]">
                          Installments
                        </td>
                        <td className="text-[12px]  pl-2">:</td>
                        <td className="text-[12px] pl-2">
                          <div className="flex flex-wrap items-center">
                            <span className="font-semibold  text-[12px]">
                              {row_data?.installments}
                            </span>

                          </div>
                        </td>
                      </tr>}
                      {row_data?.installments != '' && <tr>
                        <td></td>
                        <td></td>
                        <td
                          className="text-[12px]  pl-2 max-w-[160px]"
                          style={{ wordBreak: "break-word" }}
                        >
                          <div className="text-[11px] leading-3">
                            {row_data?.installment_months
                              ? month_options
                                ?.filter((el) =>
                                  row_data.installment_months
                                    .split(",")
                                    .includes(el?.value)
                                )
                                ?.map((li) => " " + li?.label)
                                ?.join(", ") || "-"
                              : "-"}
                          </div>
                        </td>
                      </tr>}
                    </tbody>
                  </table>
                </div>

                <div className="mr-1">
                  <table>
                    <tbody>
                      <tr>
                        <td
                          style={{ ...tableCellStyle, paddingLeft: "4px" }}
                          className="pl-2 w-[60px] text-[12px]"
                        >
                          Reg/SR
                        </td>
                        <td
                          style={{ ...tableCellStyle, paddingLeft: "4px" }}
                          className="text-[12px] font-semibold min-w-[170px] pl-2"
                        >
                          {stId ? `${stId}${scholarNo ? `/${scholarNo}` : ''}` : scholarNo || ''}
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{ ...tableCellStyle, paddingLeft: "4px" }}
                          className="pl-2 w-[60px] text-[12px]"
                        >
                          Name
                        </td>
                        <td
                          style={{ ...tableCellStyle, paddingLeft: "4px" }}
                          className="text-[12px] font-semibold min-w-[170px] pl-2"
                        >
                          {row_data?.name}
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{ ...tableCellStyle, paddingLeft: "4px" }}
                          className="pl-2 w-[60px] text-[12px]"
                        >
                          Father
                        </td>
                        <td
                          style={{ ...tableCellStyle, paddingLeft: "4px" }}
                          className="text-[12px] font-semibold min-w-[160px] pl-2"
                        >
                          {row_data?.father_name}
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{ ...tableCellStyle, paddingLeft: "4px" }}
                          className="pl-2 w-[60px] text-[12px]"
                        >
                          Class
                        </td>
                        <td
                          style={{ ...tableCellStyle, paddingLeft: "4px" }}
                          className="text-[12px] font-semibold min-w-[160px] pl-2"
                        >
                          {row_data?.class_name
                            ? `${row_data.class_name}${row_data.section_name ? "/" + row_data.section_name : ""}`
                            : row_data?.section_name || ""}

                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>

              </div>
              <div className="mt-2 px-1">
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th
                        style={thStyle}
                        className="text-[13px] text-center w-[5%] px-2 pl-3"
                      >
                        {"   "}#
                      </th>
                      <th
                        style={thStyle}
                        className="text-[13px] min-w-[88%] pl-4 p-4"
                      >
                        {" "}
                        Particulars
                      </th>
                      <th
                        style={{
                          ...thStyle,
                          textAlign: "right",
                          paddingRight: "4px",
                        }}
                        className="text-[13px]  w-[110px] "
                      >
                        {" "}
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedFeeData?.length > 0 &&
                      sortedFeeData?.map((el, index) => {
                        return (
                          <tr>
                            <td style={tdStyle} className="">
                              {index + 1}
                            </td>
                            <td style={tdStyle}>
                              <div className="flex justify-between">
                                <span className="">{el.fee_head_name?.split("~")[0]}</span>
                                {el.exemption > 0 && (
                                  <span className="mr-16">
                                    {"@" + el.exemption + "%"}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td
                              style={{ ...tdStyle, paddingRight: "4px" }}
                              className="text-right pr-2"
                            >
                              {Get_rounded_num_inr(el.amount)}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
              <div
                className="flex justify-between px-1 pb-1"
                style={{ alignItems: "end" }}
              >
                <div className="flex align-bottom text-[12px] text-black font-bold ">
                  <p>Counter Signature...</p>
                </div>

                <div className="text-right flex justify-end">
                  <table>
                    {fee_data[0]?.result?.length > 0 && (
                      <tbody>
                        <tr>
                          <td
                            className="text-[13px] font-semibold pr-1 border-b border-l border-r border-black w-[110px]"
                            style={{
                              padding: "2px",
                              paddingRight: "4px",
                              color: "#000",
                            }}
                          >
                            Total
                          </td>
                          <td
                            style={{
                              padding: "2px",
                              paddingRight: "4px",
                              color: "#000",
                            }}
                            className="text-[13px] font-semibold w-[110px] border-b border-l border-r border-black "
                          >
                            {Get_rounded_num_inr(fee_data[0]?.result
                              .reduce((x, y) => x + parseFloat(y.amount), 0)
                            )}
                          </td>
                        </tr>
                        {fee_data[0]?.rebate == 0 ? (
                          <></>
                        ) : (
                          <tr>
                            <td
                              style={tableCellStyle}
                              className="text-[13px] pr-1 "
                            >
                              (-) Rebate
                            </td>
                            <td
                              style={tableCellStyle}
                              className="text-[13px]  w-[75px] pr-2"
                            >
                              {Get_rounded_num_inr(fee_data[0]?.rebate)}
                            </td>
                          </tr>
                        )}

                        {fee_data[0]?.exemption_amt == 0 || fee_data[0]?.exemption_amt == null ? (
                          <></>
                        ) : (
                          <tr>
                            <td style={tableCellStyle} className="text-[13px] pr-1">
                              Exemption
                            </td>
                            <td
                              style={tableCellStyle}
                              className="text-[13px]  w-[75px] pr-2"
                            >
                              {Get_rounded_num_inr(fee_data[0]?.exemption_amt)}

                            </td>
                          </tr>
                        )}
                        {row_data?.balance == undefined ||
                          row_data?.balance == 0 ? (
                          <></>
                        ) : (
                          <tr>
                            <td
                              style={tableCellStyle}
                              className="text-[13px] pr-1 font-semibold"
                            >
                              Balance
                            </td>
                            <td
                              style={tableCellStyle}
                              className="text-[13px]  w-[75px] pr-2 font-semibold"
                            >
                              {Get_rounded_num_inr(row_data?.balance)}

                            </td>
                          </tr>
                        )}
                        <tr>
                          <td
                            style={tableCellStyle}
                            className="text-[13px] pr-1 font-semibold"
                          >
                            TOTAL PAID
                          </td>
                          <td
                            style={tableCellStyle}
                            className="text-[13px] font-semibold pr-2"
                          >
                            {Get_rounded_num_inr(fee_data[0]?.paid_amt)}
                          </td>
                        </tr>
                      </tbody>
                    )}
                  </table>
                </div>
              </div>

              {show_footer && <Footer />}
            </div>
          </Content>
        }
      </div>

    </>
  );
};

export default Fee_rct_comp;
{
  /* <div className='border-t border-b py-3 pdf_footer' style={{
                backgroundColor: "#f5f5f5",
                padding: "5px 10px",
                // position: "absolute",
                color: "#000",
                // bottom: "0px",
                // position: "fixed",
                // bottom: "0",
                width: "100%", fontSize: "12px", display: "flex", justifyContent: "space-between", alignItems: "center"
            }}>
                <span>POWERED BY Infraschool</span>
                <span className='page_number'>Page</span>
                <span>Printed on: {today[0] + " " + today[1].split(":")[0] + ":" + today[1].split(":")[1]}</span>
            </div> */
}
