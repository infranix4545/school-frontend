import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import Header from "../Header";
import Title from "../Title";
import Footer from "../Footer";
import "../pdf_print.css";
import Content from "../Content";
import PDF_filter from "../PDF_filter";
import { Button, DatePicker, Input } from "components/ui";
import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
import { borderColors } from "utilities/color";
import { HiOutlinePrinter } from "react-icons/hi";
import Get_rounded_num, { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { useDispatch, useSelector } from "react-redux";
import {
  SCHOOL_DATA_ENCRYPTION_KEY,
  getFormattedDate,
} from "constants/app.constant";
import CryptoJS from "crypto-js";
import calc_pic from "assets/ui/fee_exemption.png"
import { MdOutlineCurrencyRupee, MdQrCode2, MdSendToMobile } from "react-icons/md";
import { IoMdCash } from "react-icons/io";

const Daily_fee_collection = ({
  subNav,
  component_part,
  data,
  show_text,
  st_date,
  ed_date,
  onClick,
  ref_p
}) => {
  const [fee_arr, setfee_arr] = useState(data);
  const [start_date, setstart_date] = useState(st_date);
  const [end_date, setend_date] = useState(ed_date);
  const [date_changed, setdate_changed] = useState(false);
  const { user } = useSelector((state) => state?.auth);
  const [reg_no, setreg_no] = useState("");


  const get_daily_fee_collection = (onDialogClose) => {

  };

  const chunkFeeArray = (arr) => {
    if (!arr || arr.length === 0) return [];

    const firstPageLimit = 37;
    const otherPageLimit = 41;
    const summaryReservedRows = 20;

    const pages = [];

    // Handle first page
    if (arr.length <= firstPageLimit) {
      return [arr];
    }

    pages.push(arr.slice(0, firstPageLimit));
    let remainingData = arr.slice(firstPageLimit);

    // Push full middle pages (max 40 rows each)
    while (remainingData.length > otherPageLimit) {
      pages.push(remainingData.slice(0, otherPageLimit));
      remainingData = remainingData.slice(otherPageLimit);
    }

    // Handle last chunk
    const lastChunk = remainingData;

    if (pages.length === 1) {
      // Only first + last
      pages.push(lastChunk);
    } else {
      // Check if second-last page can take more to reduce last page length
      const prev = pages[pages.length - 1];
      const prevCapacity = otherPageLimit - prev.length;

      // Try to move data from last chunk to previous page if there's capacity
      if (lastChunk.length <= summaryReservedRows && prevCapacity > 0) {
        const canMove = Math.min(prevCapacity, lastChunk.length);
        const moved = lastChunk.slice(0, canMove);
        pages[pages.length - 1] = [...prev, ...moved];
        const remaining = lastChunk.slice(canMove);
        if (remaining.length > 0) {
          pages.push(remaining);
        }
      } else {
        pages.push(lastChunk);
      }
    }

    return pages;
  };

  const feeChunks = chunkFeeArray(data);
  function calculateTotals(data) {
    // Initialize totals object
    const totals = {
      Cash: 0, // pay_mode 1
      Online: 0, // pay_mode 2
      DD_Cheque: 0, // pay_mode 3
      App: 0, // pay_mode 4
      Prospectus: 0,
      Total: 0,
    };

    // Map pay_mode to categories
    const payModeMap = {
      1: "Cash",
      2: "Online",
      3: "DD_Cheque",
      4: "App", // Include pay_mode 4 as Online
    };

    // Process each transaction
    data.forEach((transaction) => {
      let payMode = transaction.pay_mode;
      const paidAmt = transaction.paid_amt;

      // Check if pay_mode is an empty string and categorize it as "Prospectus"
      const category = payMode === "" ? "Prospectus" : payModeMap[payMode];

      if (category) {
        totals[category] += paidAmt;
      }

      totals.Total += paidAmt; // Always add to Total
    });

    return totals;
  }
  // console.log("feeChunks",feeChunks);
  function getFormattedDates(date) {
    const options = { day: "2-digit", month: "short" }; // e.g., "28 Jul"
    return new Intl.DateTimeFormat("en-GB", options).format(date);
  }

  function extractStudentNumber(stId) {
    if (!stId) return "";
    return stId.replace(/^ST0+/, ""); // Remove "ST" followed by leading zeros
  }
  // console.log("feeChunks",feeChunks);

  const abbreviateClassName = (className) => {
    let result = className;

    if (/science/i.test(result)) {
      result = result.replace(/science/i, "SCI.");
    }

    if (/commerce/i.test(result)) {
      result = result.replace(/commerce/i, "COM.");
    }

    if (/humanities/i.test(result)) {
      result = result.replace(/humanities/i, "HUM.");
    }

    return result.toUpperCase(); // Ensure final output is in uppercase
  };
  return (
    <>
      {component_part && !show_text && (
        <div
          style={{
            padding: "5px",
            borderRadius: "8px",
            border: "1px solid " + borderColors.gray,
            cursor: "pointer",
          }}
          onClick={onClick}
        >
          <HiOutlinePrinter size={24} />
        </div>
      )}
      {show_text && (
        <div
          className="cursor-pointer hover:bg-gray-200 transition-colors duration-200 rounded"
          onClick={onClick}
        >
          <p
            className="font-semibold text-center w-full py-2"
          >
            PDF
          </p>
        </div>
      )}

      {!component_part && (
        <PDF_filter func={get_daily_fee_collection} subNav={subNav}>
          <h5 className="mb-4">Daily fee collection</h5>
          <Input
            className="mb-2"
            type="number"
            placeholder="Enter reg number here.."
            value={reg_no}
            onChange={(e) => {
              setreg_no(e.target.value);
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 4,
            }}
          >
            <DatePicker
              value={start_date}
              clearable={false}
              onChange={(e) => {
                setdate_changed(true);
                setstart_date(e);
              }}
            />
            <DatePicker
              value={end_date}
              clearable={false}
              onChange={(e) => {
                setdate_changed(true);
                setend_date(e);
              }}
            />
          </div>
        </PDF_filter>
      )}
      {data?.length != 0 && <div className="w-full hidden">
        <div
          ref={ref_p}
          style={{
            width: "100%",
            backgroundColor: "#fff",
            minHeight: "100vh",
            position: "relative",
          }}
        >
          <Header img_ml={"5px"} div_pl={"90px"} />
          {/* {feeChunks.map((chunk, pageIndex) => {
            const isLastPage = pageIndex == feeChunks.length - 1;
            return (
              <div
                key={pageIndex}
                className={isLastPage ? "last-page print-page" : "print-page"}
                style={{
                  pageBreakAfter: isLastPage ? "auto" : "always",
                  breakInside: isLastPage ? "avoid" : "auto",
                  minHeight: "auto",

                  position: isLastPage ? "relative" : "static",
                }}
              >
                <table className="print-component" style={{ width: "100%" }}>
                  <thead>
                    <tr>
                      <th>
                        <Title
                          title={"Daily Fee Collection"}
                          subtitle={
                            <div className="w-full flex justify-center items-center relative">
                              <div className="absolute left-4">
                                Records ({data?.length})
                              </div>
                              {"From " + FormatDateToDDMMYYYY(new Date(st_date)) + " to " + FormatDateToDDMMYYYY(new Date(ed_date))}
                            </div>
                          }
                          border_b_null={true}
                        />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <Content>
                          <div className="w-full">
                            <table style={{ width: "100%" }}>
                              <thead>
                                <tr style={{ borderTop: "1px dashed #000", borderBottom: "1px dashed #000", color: "#000" }}>
                                  <th className="pl-3" style={{ textAlign: "start" }}>#</th>
                                  <th className="pl-3" style={{ textAlign: "center" }}>Date</th>
                                  <th className="pl-3" style={{ textAlign: "start" }}>RCT No.</th>
                                  <th className="pl-3" style={{ textAlign: "start" }}>RegNo</th>
                                  <th className="pl-3" style={{ textAlign: "start" }}>Name</th>
                                  <th className="pl-3" style={{ textAlign: "start" }}>Class</th>
                                  <th className="pr-3" style={{ textAlign: "end" }}>Transport</th>
                                  <th className="pr-3" style={{ textAlign: "end" }}>Amount</th>
                                </tr>
                              </thead>
                              <tbody>
                                {chunk.map((li, index) => (
                                  <tr key={index} style={{ color: "#000" }}>
                                    <td className="pl-3" style={{ textAlign: "start" }}>
                                      {index + 1 + (pageIndex === 0 ? 0 : 35 + (pageIndex - 1) * 40)}
                                    </td>
                                    <td className="pl-3" style={{ textAlign: "center" }}>
                                      {getFormattedDates(new Date(li.txn_date))}
                                    </td>
                                    <td className="pl-3" style={{ textAlign: "start" }}>{li.rct_id}</td>
                                    <td className="pl-3" style={{ textAlign: "start" }}>
                                      {li.promotion_table?.student?.st_id?.replace("ST-", "")?.split(" ")[0]
                                        ?.replace(/^0+/, "")}
                                    </td>
                                    <td className="pl-3" style={{ textAlign: "start" }}>
                                      {li.promotion_table?.student?.name}
                                    </td>
                                    <td className="pl-3" style={{ textAlign: "start" }}>
                                      {li.promotion_table.class_name + " / " + li.promotion_table.section_name}
                                    </td>
                                    <td className="pr-3" style={{ textAlign: "end" }}>
                                      {Get_rounded_num(li?.transaction_detail_tables[0]?.amount || 0, 2)}
                                    </td>
                                    <td className="pr-3" style={{ textAlign: "end" }}>
                                      {Get_rounded_num(li.paid_amt, 2)}
                                    </td>
                                    <td>
                                      {li?.pay_mode == 1 && (
                                        <MdOutlineCurrencyRupee size={18} />
                                      )}
                                      {li?.pay_mode == 2 && (
                                        <MdQrCode2 size={18} />
                                      )}
                                      {li?.pay_mode == 3 && (
                                        <IoMdCash size={18} />
                                      )}
                                      {li?.pay_mode == 4 && (
                                        <MdSendToMobile size={18} />
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </Content>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )
          })} */}
          {feeChunks.map((chunk, pageIndex) => {
            const isLastPage = pageIndex === feeChunks.length - 1;

            return (
              <div
                key={pageIndex}
                className="print-page"
                style={{
                  pageBreakAfter: isLastPage ? "auto" : "always",
                  breakInside: "avoid",
                  position: "relative",
                }}
              >
                {/* Your existing table and content for the page */}
                <table className="print-component" style={{ width: "100%" }}>
                  <thead>
                    <tr>
                      <th>
                        <Title
                          title={"Daily Fee Collection"}
                          subtitle={
                            <div className="w-full flex justify-center items-center relative">
                              <div className="absolute left-4">
                                Records ({data?.length})
                              </div>
                              {"From " + FormatDateToDDMMYYYY(new Date(st_date)) + " to " + FormatDateToDDMMYYYY(new Date(ed_date))}
                            </div>
                          }
                          border_b_null={true}
                        />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <Content>
                          <div className="w-full">
                            <table style={{ width: "100%" }}>
                              <thead>
                                <tr style={{ borderTop: "1px dashed #000", borderBottom: "1px dashed #000", color: "#000" }}>
                                  <th className="pl-3" style={{ textAlign: "start" }}>#</th>
                                  <th className="pl-3" style={{ textAlign: "center" }}>Date</th>
                                  <th className="pl-3" style={{ textAlign: "start" }}>RCT No.</th>
                                  <th className="pl-3" style={{ textAlign: "start" }}>RegNo</th>
                                  <th className="pl-3" style={{ textAlign: "start" }}>Name</th>
                                  <th className="pl-3" style={{ textAlign: "start" }}>Class</th>
                                  <th className="pr-3" style={{ textAlign: "end" }}>Transport</th>
                                  <th className="pr-3" style={{ textAlign: "end" }}>Amount</th>
                                </tr>
                              </thead>
                              <tbody>
                                {chunk.map((li, index) => (
                                  <tr key={index} style={{ color: "#000" }}>
                                    <td className="pl-3" style={{ textAlign: "start" }}>
                                      {index + 1 + (pageIndex === 0 ? 0 : 37 + (pageIndex - 1) * 41)}
                                    </td>
                                    <td className="pl-3" style={{ textAlign: "center" }}>
                                      {getFormattedDates(new Date(li.txn_date))}
                                    </td>
                                    <td className="pl-3" style={{ textAlign: "start" }}>{li.rct_id}</td>
                                    <td className="pl-3" style={{ textAlign: "start" }}>
                                      {li.promotion_table?.student?.st_id &&
                                        li.promotion_table.student.st_id
                                          .replace("ST-", "")
                                          .replace(/^0+/, "") +
                                        (li.promotion_table?.student?.scholar_no !== 0
                                          ? " / " + li.promotion_table.student.scholar_no
                                          : "")
                                      }


                                    </td>
                                    <td className="pl-3" style={{ textAlign: "start" }}>
                                      {li.promotion_table?.student?.name}
                                    </td>
                                    <td className="pl-3" style={{ textAlign: "start" }}>
                                      {abbreviateClassName(li.promotion_table.class_name) + " / " + li.promotion_table.section_name}
                                    </td>
                                    <td className="pr-3" style={{ textAlign: "end" }}>
                                      {Get_rounded_num(li?.transaction_detail_tables[0]?.amount || 0, 2)}
                                    </td>
                                    <td className="pr-3" style={{ textAlign: "end" }}>
                                      {Get_rounded_num(li.paid_amt, 2)}
                                    </td>
                                    <td>
                                      {li?.pay_mode == 1 && (
                                        <MdOutlineCurrencyRupee size={18} />
                                      )}
                                      {li?.pay_mode == 2 && (
                                        <MdQrCode2 size={18} />
                                      )}
                                      {li?.pay_mode == 3 && (
                                        <IoMdCash size={18} />
                                      )}
                                      {li?.pay_mode == 4 && (
                                        <MdSendToMobile size={18} />
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </Content>
                      </td>
                    </tr>
                  </tbody>
                  {isLastPage &&
                    <div className="w-full flex justify-between items-center border border-1 py-2 text-black px-5">
                      <b className="text-lg"></b>
                      <b className="text-lg">Total</b>
                      {/* <b className="text-lg"></b> */}
                      <b className="ml-auto text-right mr-4">
                        {parseFloat(
                          data.reduce((x, y) => x + parseInt(y.transaction_detail_tables[0]?.amount || 0), 0)
                        )}
                      </b>
                      <b className="ml-1 text-right mr-4">
                        {parseFloat(
                          data.reduce((x, y) => x + parseInt(y.paid_amt), 0)
                        )}
                      </b>
                    </div>
                  }
                </table>
                {/* ✅ Only show on the LAST page, inside flow — not fixed */}
                {isLastPage && (
                  <div
                    className="py-1 pt-[0px] mt-[0px] pdf_footer"
                    style={{
                      backgroundColor: "#fff",
                      padding: "0px 0px",
                      // position: "absolute",
                      color: "#000",
                      // bottom: "0px",
                      // position: "fixed",
                      bottom: "10",
                      width: "100%",
                      top: "10"

                    }}
                  >
                    <div
                      className="pt-8 border-t border-b bg-red-500 px-6 py-6"
                      style={{
                        backgroundColor: "#fff",
                        // pageBreakInside: "avoid",

                      }}
                    >

                      <div className="flex justify-between mx-6">
                        <div style={{ width: "40%", textAlign: "right" }}>
                          <img
                            src={calc_pic}
                            alt="Summary"
                            style={{
                              height: '290px',
                              filter: 'grayscale(100%)',
                            }}
                          />
                        </div>
                        <div
                          style={{
                            width: "45%",
                            padding: "6px",
                            fontSize: "14px",
                            color: "#000",
                          }}
                        >
                          <div
                            style={{
                              borderBottom: "1px solid #000",
                              paddingBottom: "4px",
                              marginBottom: "5px",
                            }}
                          >
                            <p style={{ fontSize: "16px", fontWeight: "600", marginBottom: "4px" }}>
                              Transaction Summary
                            </p>
                            <p style={{ fontSize: "12px" }}>
                              {`as on ${FormatDateToDDMMYYYY(new Date(st_date))} to ${FormatDateToDDMMYYYY(new Date(ed_date))}`}
                            </p>
                          </div>

                          {/* {[{ label: "Cash", value: calculateTotals(data)?.Cash },
                          { label: "DD/Cheque", value: calculateTotals(data)?.DD_Cheque },
                          { label: "Online/QR", value: calculateTotals(data)?.Online },
                          { label: "App", value: calculateTotals(data)?.App },
                          { label: "Prospectus", value: calculateTotals(data)?.Prospectus },
                          ].map((item, idx) => (
                            <div
                              key={idx}
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                padding: "4px 0",
                              }}
                            >
                              <span style={{ fontWeight: 600 }}>{item.label}:</span>
                              <span style={{ fontWeight: 600 }}>
                                ₹{Get_rounded_num_inr(item.value)}
                              </span>
                            </div>
                          ))}

                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              padding: "4px 0",
                              fontWeight: "bold",
                              fontSize: "16px",
                              borderBottom: "1px solid #000",
                              borderTop: "1px solid #000",
                            }}
                          >
                            <span>Total:</span>
                            <span>₹{Get_rounded_num_inr(calculateTotals(data)?.Total)}</span>
                          </div> */}
                          {[
                            { label: "Cash", value: calculateTotals(data)?.Cash },
                            { label: "DD/Cheque", value: calculateTotals(data)?.DD_Cheque },
                            { label: "Online/QR", value: calculateTotals(data)?.Online },
                            { label: "App", value: calculateTotals(data)?.App },
                            { label: "Prospectus", value: calculateTotals(data)?.Prospectus },
                          ].map((item, idx) => (
                            <div
                              key={idx}
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                padding: "4px 0",
                              }}
                            >
                              <span style={{ fontWeight: 600 }}>{item.label}:</span>
                              <span style={{ fontWeight: 600 }}>
                                ₹{Get_rounded_num_inr(item.value)}
                              </span>
                            </div>
                          ))}

                          {/* Total */}
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              padding: "4px 0",
                              fontWeight: "bold",
                              fontSize: "16px",
                              borderBottom: "1px solid #000",
                              borderTop: "1px solid #000",
                              marginTop: "6px",
                            }}
                          >
                            <span>Total:</span>
                            <span>₹{Get_rounded_num_inr(calculateTotals(data)?.Total)}</span>
                          </div>

                          {/* Transport Fee */}
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              padding: "4px 0",
                            }}
                          >
                            <span style={{ fontWeight: 600 }}>Transport Fee:</span>
                            <span style={{ fontWeight: 600 }}>
                              ₹{Get_rounded_num_inr(
                                data.reduce((x, y) => x + parseInt(y.transaction_detail_tables[0]?.amount || 0), 0)
                              )}
                            </span>
                          </div>

                          {/* Academics Fee */}
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              padding: "4px 0",
                            }}
                          >
                            <span style={{ fontWeight: 600 }}>Academics Fee:</span>
                            <span style={{ fontWeight: 600 }}>
                              ₹{Get_rounded_num_inr(
                                data.reduce((acc, item) => {
                                  const amt = Number(item.paid_amt || 0);
                                  return acc + amt;
                                }, 0) -
                                data.reduce((acc, item) => {
                                  const amt = Number(item.transaction_detail_tables?.[0]?.amount || 0);
                                  return acc + amt;
                                }, 0)
                              )}

                            </span>
                          </div>

                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* 

          <div
            className="border-t border-b py-1 pt-[0px] mt-[0px] pdf_footer"
            style={{
              backgroundColor: "#fff",
              position: "fixed",
              bottom: "15px",
              width: "100%",
            }}
          >
            <div className="pdf_footer flex justify-between  mt-10 mx-4">
              <div style={{ width: "35%", textAlign: "right" }}>

                <img
                  src={calc_pic}
                  alt="Summary"
                  style={{
                    height: '190px',
                    filter: 'grayscale(100%)',
                  }}
                />

              </div>
              <div
                style={{
                  width: "45%",
                  padding: "6px",
                  fontSize: "14px",
                  color: "#000",
                }}
              >
                <div
                  style={{
                    borderBottom: "1px solid #000",
                    paddingBottom: "4px",
                    marginBottom: "5px",
                  }}
                >
                  <p style={{ fontSize: "16px", fontWeight: "600", marginBottom: "4px" }}>
                    {"Transaction Summary"}
                  </p>
                  <p style={{ fontSize: "12px" }}>
                    {`as on ${FormatDateToDDMMYYYY(new Date(st_date))} to ${FormatDateToDDMMYYYY(new Date(ed_date))}`}
                  </p>
                </div>
                {[
                  { label: "Cash", value: calculateTotals(data)?.Cash },
                  { label: "DD/Cheque", value: calculateTotals(data)?.DD_Cheque },
                  { label: "Online/QR", value: calculateTotals(data)?.Online },
                  { label: "App", value: calculateTotals(data)?.App },
                  { label: "Prospectus", value: calculateTotals(data)?.Prospectus },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "4px 0",
                    }}
                  >
                    <span style={{ fontWeight: 600 }}>{item.label}:</span>
                    <span style={{ fontWeight: 600 }}>
                      ₹{Get_rounded_num_inr(item.value)}
                    </span>
                  </div>
                ))}

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "4px 0",
                    fontWeight: "bold",
                    fontSize: "16px",
                    borderBottom: "1px solid #000",
                    borderTop: "1px solid #000",

                  }}
                >
                  <span>Total:</span>
                  <span>₹{Get_rounded_num_inr(calculateTotals(data)?.Total)}</span>
                </div>
              </div>


            </div>
          </div> */}

          <Footer top={true} />
        </div>
      </div>
      }


    </>
  );
};

export default Daily_fee_collection;
