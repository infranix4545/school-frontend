import { BASE_URL } from "constants/api.constant"; // Update the URL accordingly
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
// import passwordBg from "../../../assets/forget_password.png"; // Import the image
// import logo from "../../../assets/logo-light-full.png";
// import parsal_login from "../../../assets/parsal_login.png";
// import bg_building from "../../../assets/bg_building.png";
// import gradient1 from "../../../assets/gradient1.png";
// import leftarrow from "../../../assets/leftarrow.png";
import { useMediaQuery } from "@mui/material";
import OpenNotification from "utilities/ToastNotification";

const EmailVerification = () => {
  const [code, setCode] = useState(["", "", "", ""]);
  const [email, setEmail] = useState(""); // State for email
  const navigate = useNavigate();
  const location = useLocation(); // Use useLocation to get the state passed during navigation

  // Get email from location.state when component mounts
  useEffect(() => {
    if (location.state && location.state.email) {
      setEmail(location.state.email); // Set the email from location.state
    }
  }, [location]);

  // const handleChange = (e, index) => {
  //   const value = e.target.value;
  //   if (value.length <= 1) {
  //     const newCode = [...code];
  //     newCode[index] = value;
  //     setCode(newCode);

  //     // Move to the next input if the current one has a value
  //     if (value !== "" && index < 5) {
  //       document.getElementById(`code-${index + 1}`).focus();
  //     }
  //   }
  // };
  const handleChange = (e, index) => {
    const value = e.target.value;
    // Only allow numeric input
    if (!/^\d$/.test(value) && value !== "") return;
    if (value.length <= 1) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);
      // Move to the next input if the current one has a value
      if (value !== "" && index < 3) {
        document.getElementById(`code-${index + 1}`).focus();
      }
    }
  };
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      // If the current input is empty, move focus to the previous field
      if (code[index] === "" && index > 0) {
        document.getElementById(`code-${index - 1}`).focus();
        const newCode = [...code];
        newCode[index - 1] = ""; // Clear the previous input
        setCode(newCode);
      }
    }
  };

  // Handle form submission
  const handleClick = async (e) => {
    e.preventDefault(); // Prevent form submission

    const otpCode = code.join(""); // Combine OTP digits into a string

    if (location?.state?.otp == otpCode) {
      navigate("/reset-password", {
        state: { email: location?.state.email },
      });
      return;
    } else {
      OpenNotification("danger", "Incorrect OTP");
      return;
    }
    // try {
    //   // Make API request to verify OTP
    //   const response = await axios.post(BASE_URL + "admin/verify-email", {
    //     email,
    //     otp: otpCode, // OTP code to be sent
    //   });

    //   // Handle successful response
    //   if (response.status === 200) {
    //     alert("OTP verified successfully!");
    //     navigate("/reset-password", { state: { email } }); // Navigate to the next page after verification
    //   }
    // } catch (error) {
    //   // Handle error
    //   console.error("Error verifying OTP:", error);
    //   alert("Failed to verify OTP. Please try again.");
    // }
  };

  const handleBackup = () => {
    navigate("/forgot-password");
  };

  useEffect(() => {
    // When the component mounts, lock body scroll
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
    document.body.style.height = "100%";
    document.body.style.backgroundColor = "#320f92";

    // When the component unmounts, reset the body scroll
    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.height = "";
      document.body.style.backgroundColor = "";
    };
  }, []);

  const matches_1280 = useMediaQuery(`(min-width:1280px)`);
  console.log("location.state.", location.state.otp);

  return (
    // <>
    //   {matches_1280 ? (
    //     <div
    //     // className=" min-h-screen bg-cover bg-no-repeat bg-center bg-[#4D28B9] xxs:pt-10 xs:pt-5 lg:pt-0 relative flex flex-col lg:block gap-4"
    //     // style={{
    //     //   backgroundImage: `url(${bg_building})`, // Use the second image URL here
    //     // }}
    //     >
    //       <div className="lg:flex lg:flex-row lg:h-full lg:items-start lg:mt-5 xl:mt-0 xl:items-center items-center justify-between w-[100%] xxs:flex xxs:flex-col-reverse xlg:w-[90%] mx-auto">
    //         <div className="xxs:hidden xs:block lg:w-1/2 ">
    //           {/* <img
    //             src={parsal_login} // Image URL
    //             alt="Parsal"
    //             className="absolute xxs:bottom-[7%] xl:bottom-0 lg:bottom-[15%] xl:left-[40%]  lg:left-[28%] xxs:left-1/2 xxs:transform xxs:-translate-x-1/2 xxs:w-[70%] h-auto lg:max-h-[450px] lg:w-[44%] z-50"
    //             style={{ objectFit: "contain" }}
    //           /> */}
    //         </div>

    //         <div className="lg:w-1/2 xxs:w-full z-20">
    //           <div className="bg-white xxs:py-8 lg:py-6 xl:py-12 xxs:px-10 xl:px-12 rounded-xl mx-auto max-w-md">
    //             <div
    //               className="flex items-center gap-1 cursor-pointer"
    //               onClick={handleBackup}
    //             >
    //               {/* <img src={leftarrow} className="h-4 w-4 object-contain" /> */}
    //               <span className="font-bold">Back</span>
    //             </div>
    //             <div className="inter mb-6 lg:mb-4 xl:mb-6">
    //               {/* <img
    //                 src={logo}
    //                 alt="Parsal Logo"
    //                 className="mx-auto mb-4 h-[50px] w-[190px]"
    //               /> */}
    //               {/* <p className="text-[14px] text-[#232323] font-[400] pt-5">
    //                 Password Recovery
    //               </p> */}
    //               <h3
    //               // className="text-[28px] text-[#232323] font-[700] py-0.5"
    //               >
    //                 Email Verification
    //               </h3>
    //               <p className="text-[14px] text-[#777777] font-[400]">
    //                 Kindly enter the 4 digit code that has been sent to your
    //                 email address.
    //               </p>
    //             </div>
    //             <form>
    //               <div className="mb-6 flex justify-center space-x-2">
    //                 {code.map((digit, index) => (
    //                   <input
    //                     key={index}
    //                     id={`code-${index}`}
    //                     type="text"
    //                     maxLength="1"
    //                     value={digit}
    //                     onChange={(e) => handleChange(e, index)}
    //                     onKeyDown={(e) => handleKeyDown(e, index)}
    //                     className="w-12 h-12 border border-gray-300 rounded text-center text-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
    //                   />
    //                 ))}
    //               </div>

    //               <button
    //                 type="submit"
    //                 onClick={handleClick}
    //                 className="w-full bg-indigo-600 hover:bg-indigo-500 rounded-md my-3 text-white py-2 h-[44px] px-4 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
    //               >
    //                 Send
    //               </button>
    //               {/* <div className="mt-6 text-center">
    //                     <p className="text-sm">
    //                         Or{" "}
    //                         <a href="#" className="text-indigo-600 font-[700] hover:text-indigo-500">
    //                             Create an account
    //                         </a>
    //                     </p>
    //                 </div> */}
    //             </form>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   ) : (
    //     <div
    //       className="min-h-screen bg-cover bg-no-repeat bg-center bg-[#4D28B9] bg-gradient-to-b from-[#6538E8] to-[#220570] xxs:pt-10 xs:pt-10 xld:pt-0 relative flex flex-col xld:block gap-4"
    //       //   style={{
    //       //     backgroundImage: `url(${bg_building})`, // Use the second image URL here
    //       //   }}
    //     >
    //       <div className="xld:flex xld:flex-row xld:h-full xld:items-start xld:mt-5 xl:mt-0 xl:items-center items-center justify-between w-[100%] xxs:flex xxs:flex-col-reverse xlg:w-[90%] mx-auto">
    //         <div className="hidden landscape:device-md-lg:hidden sm:block xld:w-1/2">
    //           {/* <img
    //             src={parsal_login} // Image URL
    //             alt="Parsal"
    //             className="absolute xxs:bottom-[9%] xl:bottom-0 xld:bottom-[15%] xl:left-[40%]  xld:left-[28%] xxs:left-1/2 xxs:transform xxs:-translate-x-1/2 xxs:w-[70%] h-auto xld:max-h-[450px] lg:max-h-[400px] md:max-h-[350px] xld:w-[44%] z-50"
    //             style={{ objectFit: "contain" }}
    //           /> */}
    //         </div>

    //         <div className="xld:w-1/2 xxs:w-full z-20">
    //           <div className="bg-white xxs:py-8 xld:py-6 xl:py-12 xxs:px-10 xl:px-16 rounded-xl shadow-lg mx-auto max-w-md ">
    //             <div
    //               className="flex items-center gap-1 cursor-pointer"
    //               onClick={handleBackup}
    //             >
    //               {/* <img src={leftarrow} className="h-4 w-4 object-contain" /> */}
    //               <span className="font-bold">Back</span>
    //             </div>
    //             <div className="inter mb-6 lg:mb-4 xl:mb-6">
    //               {/* <img
    //                 src={logo}
    //                 alt="Parsal Logo"
    //                 className="mx-auto mb-4 h-[50px] w-[190px]"
    //               /> */}
    //               <p className="text-[14px] text-[#232323] font-[400] pt-5">
    //                 Password Recovery
    //               </p>
    //               <h2 className="text-[28px] text-[#232323] font-[700] py-0.5">
    //                 Email Verification
    //               </h2>
    //               <p className="text-[14px] text-[#777777] font-[400]">
    //                 Kindly enter the 4 digit code that has been sent to your
    //                 email address.
    //               </p>
    //             </div>
    //             <form>
    //               <div className="mb-6 flex justify-center space-x-2">
    //                 {code.map((digit, index) => (
    //                   <input
    //                     key={index}
    //                     id={`code-${index}`}
    //                     type="text"
    //                     maxLength="1"
    //                     value={digit}
    //                     onChange={(e) => handleChange(e, index)}
    //                     onKeyDown={(e) => handleKeyDown(e, index)}
    //                     className="w-12 h-12 border border-gray-300 rounded text-center text-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
    //                   />
    //                 ))}
    //               </div>

    //               <button
    //                 type="submit"
    //                 onClick={handleClick}
    //                 className="w-full bg-indigo-600 my-3 text-white py-3 px-4 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
    //               >
    //                 Send
    //               </button>
    //               {/* <div className="mt-6 text-center">
    //                     <p className="text-sm">
    //                         Or{" "}
    //                         <a href="#" className="text-indigo-600 font-[700] hover:text-indigo-500">
    //                             Create an account
    //                         </a>
    //                     </p>
    //                 </div> */}
    //             </form>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   )}
    // </>

    <div className="relative z-10">
      <div className="lg:flex lg:flex-row lg:h-full lg:items-start lg:mt-5 xl:mt-0 xl:items-center items-center justify-between w-[100%] xxs:flex xxs:flex-col-reverse xlg:w-[90%] mx-auto">
        <div className="xxs:hidden xs:block lg:w-1/2 ">
          {/* <img
                src={parsal_login} // Image URL
                alt="Parsal"
                className="absolute xxs:bottom-[7%] xl:bottom-0 lg:bottom-[15%] xl:left-[40%]  lg:left-[28%] xxs:left-1/2 xxs:transform xxs:-translate-x-1/2 xxs:w-[70%] h-auto lg:max-h-[450px] lg:w-[44%] z-50"
                style={{ objectFit: "contain" }}
              /> */}
        </div>

        <div className="lg:w-1/2 xxs:w-full z-20">
          <div className="bg-white xxs:py-8 lg:py-6 xl:py-12 xxs:px-10 xl:px-12 rounded-xl mx-auto max-w-md">
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={handleBackup}
            >
              {/* <img src={leftarrow} className="h-4 w-4 object-contain" /> */}
              <span className="font-bold">Back</span>
            </div>
            <div className="inter mb-6 lg:mb-4 xl:mb-6">
              {/* <img
                    src={logo}
                    alt="Parsal Logo"
                    className="mx-auto mb-4 h-[50px] w-[190px]"
                  /> */}
              {/* <p className="text-[14px] text-[#232323] font-[400] pt-5">
                    Password Recovery
                  </p> */}
              <h3
              // className="text-[28px] text-[#232323] font-[700] py-0.5"
              >
                Email Verification
              </h3>
              <p className="text-[14px] text-[#777777] font-[400]">
                Kindly enter the 4 digit code that has been sent to your email
                address.
              </p>
            </div>
            <form>
              <div className="mb-6 flex justify-center space-x-2">
                {code.map((digit, index) => (
                  <input
                    key={index}
                    id={`code-${index}`}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="w-12 h-12 border border-gray-300 rounded text-center text-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                ))}
              </div>

              <button
                type="submit"
                onClick={handleClick}
                className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-md mt-3 mb-6 text-white py-2 h-[44px] px-4 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Send
              </button>
              {/* <div className="mt-6 text-center">
                        <p className="text-sm">
                            Or{" "}
                            <a href="#" className="text-indigo-600 font-[700] hover:text-indigo-500">
                                Create an account
                            </a>
                        </p>
                    </div> */}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailVerification;
