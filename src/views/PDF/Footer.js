import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import React from "react";
import { useSelector } from "react-redux";
import CryptoJS from 'crypto-js';
const Footer = ({ pageNumber, top }) => {
  const today = new Date().toISOString().split("T");
	const { user } = useSelector((state) => state?.auth);
	const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
	const current_session = parsed_user_data.session_year;
  return (
    <>
      <div
        className="border-t border-b py-1 pt-[0px] mt-[0px] pdf_footer"
        style={{
          backgroundColor: "#f5f5f5",
          padding: "5px 20px",
          // position: "absolute",
          color: "#000",
          // bottom: "0px",
          position: top && "fixed",
          bottom: top && "0",
          width: "100%",
          fontSize: "10px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span className="pl-0">POWERED BY School Mantra</span>
        <span className='page_number'>{current_session}</span>
        <span>
          Printed on:{" "}
          {today[0] +
            " " +
            today[1].split(":")[0] +
            ":" +
            today[1].split(":")[1]}
        </span>
      </div>
      <div style={{ height: "20px", width: "100%" }}></div>
    </>
  );
};

export default Footer;
