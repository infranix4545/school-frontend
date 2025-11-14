// import React, { cloneElement, useEffect, useState } from "react";
// import school_art from "assets/images/login_side_img.png";
// import classroom_pic from "assets/images/login_side_img_2.png";
// import bg from "assets/images/bg.png";

// import school_logo from "assets/images/graduate_cap.png";
// import logo_SM from "assets/images/logo_SM.png";
// import logo_infranix from "assets/images/logo_infranix.png";
// import { useSelector } from "react-redux";
// import { BASE_URL, IMG_PREFIX } from "constants/api.constant";

// const Side = ({ children, content, ...rest }) => {
//   const school_details = useSelector(
//     (state) => state?.base?.class_data?.schoolDbDetails
//   );

//   const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsLargeScreen(window.innerWidth >= 1024);
//     };

//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const bg_img =
//     BASE_URL +
//     IMG_PREFIX +
//     school_details?.db_name +
//     "/" +
//     school_details?.login_img;
//   const logo_img =
//     BASE_URL +
//     IMG_PREFIX +
//     school_details?.db_name +
//     "/" +
//     school_details?.logo_name;
//   return (
//     <div
//       className="container mx-auto"
//       // style={{ width: "100%", height: "100%", backgroundColor: "#F5F5FB" }}
//       style={{
//         width: window.innerWidth >= 1024 ? "100%" : "95%",
//         height: window.innerWidth >= 1024 ? "100%" : "95%",
//         padding: window.innerWidth >= 1024 ? "60px" : "60px",
//         backgroundColor: "#F5F5FB",
//       }}
//     >
//       <div className="grid lg:grid-cols-7 h-full ">
//         <div
//           // className="relative col-span-4 bg-no-repeat bg-cover py-6 flex flex-col items-start justify-start hidden lg:flex"
//           className="relative col-span-4 bg-no-repeat bg-cover py-6 flex flex-col items-start justify-start lg:flex"
//           style={{
//             backgroundImage: `url(${bg_img})`,
//             backgroundSize: "cover", // Use cover instead of stretched size
//             backgroundPosition: "center", // To ensure it's centered
//             // borderTopLeftRadius: "17px",
//             // borderBottomLeftRadius: "17px",
//             borderTopLeftRadius: window.innerWidth >= 1024 ? "17px" : "17px",
//             borderBottomLeftRadius: window.innerWidth >= 1024 ? "17px" : "17px",
//             borderTopRightRadius: window.innerWidth >= 1024 ? "0px" : "17px",
//             borderBottomRightRadius: window.innerWidth >= 1024 ? "0px" : "17px",
//           }}
//         >
//           {/* Background Color Overlay */}
//           <div className="absolute inset-0 bg-[#584FE8] opacity-70" style={{
//             borderTopLeftRadius: window.innerWidth >= 1024 ? "17px" : "17px",
//             borderBottomLeftRadius: window.innerWidth >= 1024 ? "17px" : "17px",
//             borderTopRightRadius: window.innerWidth >= 1024 ? "0px" : "17px",
//             borderBottomRightRadius: window.innerWidth >= 1024 ? "0px" : "17px",
//           }}></div>

//           {/* Logo & School Name (Stick to Top) */}
//           <div className="absolute top-4 left-0 w-full z-10 flex flex-row ">
//             {/* School Logo */}
//             <div className="h-[95px] w-[100px] ml-8 mt-4 rounded-md bg-white flex items-center justify-center mb-2">
//               <img
//                 src={logo_img}
//                 className="h-[85px] object-contain"
//                 alt="School Logo"
//               />
//             </div>

//             {/* School Name & Address in Column (Centered) */}
//             <div className="flex flex-1 flex-col text-center justify-center">
//               <span className="text-white text-4xl font-bold">
//                 {school_details?.name?.toLocaleUpperCase()}
//               </span>
//               <span className="text-white text-[16px] font-bold">
//                 {school_details?.state},{school_details?.city} | Affiliated to
//                 {' ' + school_details?.board_name?.toLocaleUpperCase()} BOARD
//               </span>
//             </div>
//           </div>

//           {/* Bottom Section */}
//           <div className="absolute bottom-0 z-10 h-[125px] w-full text-center text-white">

//             <img
//               src={bg}
//               className="absolute inset-0 object-stretched h-full w-full"
//               alt="Background"
//               // style={{ borderBottomRightRadius: "17px" }}
//               style={{ borderBottomRightRadius: window.innerWidth >= 1024 ? "0px" : "17px", }}
//             />


//             <div className="relative flex justify-between items-center h-full px-4">

//               <div className="text-left">
//                 <img
//                   src={logo_SM}
//                   className="object-contain h-[90px] w-[103px]"
//                 />
//               </div>


//               <div className="absolute right-4 bottom-[10px]">
//                 <img
//                   src={logo_infranix}
//                   className="object-contain h-[41px] w-[100px]"
//                   alt="Right Logo"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>

//         {
//           isLargeScreen ? (
//             <div
//               style={{
//                 backgroundColor: "#fff",
//                 boxShadow: "0px 4px 214px 0px rgba(0, 0, 0, 0.25)",
//               }}
//               className="col-span-3 flex flex-col justify-center items-center lg:rounded-r-[17px]"
//             >
//               <div className="xl:min-w-[450px] px-8">
//                 <div className="mb-8 bg-red-100">{content}</div>
//                 {children ? cloneElement(children, { ...rest }) : null}
//               </div>
//             </div>
//           ) : (
//             <div
//               style={{
//                 backgroundColor: "#fff",
//                 boxShadow: "0px 4px 214px 0px rgba(0, 0, 0, 0.25)",
//                 // overflow: "visible"
//                 borderRadius: "20px"
//               }}
//               className=" w-[60%]
//                         absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 "
//             >
//               <div className="xl:min-w-[450px] px-8">
//                 <div className="mb-8 bg-red-100">{content}</div>
//                 {children ? cloneElement(children, { ...rest }) : null}
//               </div>
//             </div>
//           )
//         }
//       </div>
//     </div>
//   );
// };

// export default Side;












import React, { cloneElement, useEffect, useState } from "react";
import school_art from "assets/images/login_side_img.png";
import classroom_pic from "assets/images/login_side_img_2.png";
import bg from "assets/images/bg.png";

import school_logo from "assets/images/graduate_cap.png";
import logo_SM from "assets/images/logo_SM.png";
import logo_infranix from "assets/images/logo_infranix.png";
import bg_doodle_86 from "assets/images/bg_doodle_90.jpg";

import { useSelector } from "react-redux";
import { BASE_URL, IMG_PREFIX } from "constants/api.constant";

const Side = ({ children, content, ...rest }) => {
  const school_details = useSelector(
    (state) => state?.base?.class_data?.schoolDbDetails
  );

  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const bg_img =
    BASE_URL +
    IMG_PREFIX +
    school_details?.db_name +
    "/" +
    school_details?.login_img;
  const logo_img =
    BASE_URL +
    IMG_PREFIX +
    school_details?.db_name +
    "/" +
    school_details?.logo_name;
  return (
    <div style={{
      width: "100%",
      height: "100%",
      backgroundImage: `url(${bg_doodle_86})`,
      backgroundRepeat: "repeat",
    }}>
      <div
        className=" "
        // style={{ width: "100%", height: "100%", backgroundColor: "#F5F5FB" }}
        style={{
          width: window.innerWidth >= 1024 ? "100%" : "100%",
          height: window.innerWidth >= 1024 ? "100%" : "92%",
          padding: window.innerWidth >= 1024 ? "60px" : "60px",
          // backgroundImage: `url(${bg_doodle_86})`,
          // backgroundRepeat: "repeat",


        }}
      >
        <div className="grid lg:grid-cols-7 h-full " style={{ paddingLeft: window.innerWidth >= 1024 ? "70px" : "0px", paddingRight: window.innerWidth >= 1024 ? "70px" : "0px" }}>
          <div
            // className="relative col-span-4 bg-no-repeat bg-cover py-6 flex flex-col items-start justify-start hidden lg:flex"
            className="relative col-span-4 bg-no-repeat bg-cover  flex flex-col items-start justify-start lg:flex"
            style={{
              backgroundImage: `url(${bg_img})`,
              backgroundSize: "cover", // Use cover instead of stretched size
              backgroundPosition: "center", // To ensure it's centered
              // borderTopLeftRadius: "17px",
              // borderBottomLeftRadius: "17px",
              borderTopLeftRadius: window.innerWidth >= 1024 ? "17px" : "17px",
              borderBottomLeftRadius: window.innerWidth >= 1024 ? "17px" : "17px",
              borderTopRightRadius: window.innerWidth >= 1024 ? "0px" : "17px",
              borderBottomRightRadius: window.innerWidth >= 1024 ? "0px" : "17px",
            }}
          >
            {/* Background Color Overlay */}
            <div className="absolute inset-0 bg-[#584FE8] opacity-70" style={{
              borderTopLeftRadius: window.innerWidth >= 1024 ? "17px" : "17px",
              borderBottomLeftRadius: window.innerWidth >= 1024 ? "17px" : "17px",
              borderTopRightRadius: window.innerWidth >= 1024 ? "0px" : "17px",
              borderBottomRightRadius: window.innerWidth >= 1024 ? "0px" : "17px",
            }}></div>

            {/* Logo & School Name (Stick to Top) */}
            <div className="absolute top-4 left-0 w-full z-10 flex flex-row ">
              {/* School Logo */}
              <div className="h-[95px] w-[100px] ml-8 mt-4 rounded-md bg-white hidden lg:flex items-center justify-center mb-2">
                <img
                  src={logo_img}
                  className="h-[85px] object-contain"
                  alt="School Logo"
                />
              </div>

              {/* School Name & Address in Column (Centered) */}
              <div className="flex flex-1 flex-col text-center justify-center">
                <span className="text-white text-4xl font-bold">
                  {school_details?.name?.toLocaleUpperCase()}
                </span>
                <span className="text-white text-[16px] font-bold">
                  {school_details?.state},{school_details?.city} | Affiliated to
                  {' ' + school_details?.board_name?.toLocaleUpperCase()} BOARD
                </span>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="absolute bottom-0 z-10 h-[125px] w-full text-center text-white">

              <img
                src={bg}
                className="absolute inset-0 object-stretched h-full w-full"
                alt="Background"
                // style={{ borderBottomRightRadius: "17px" }}
                style={{ borderBottomRightRadius: window.innerWidth >= 1024 ? "0px" : "17px", }}
              />


              <div className="relative flex justify-between items-center h-full px-4">

                <div className="text-left pl-2">
                  <img
                    src={logo_SM}
                    className="object-cover h-[95px] "
                  />
                </div>


                <div className="absolute right-4 bottom-[10px]">
                  <img
                    src={logo_infranix}
                    className="object-contain h-[41px] w-[100px]"
                    alt="Right Logo"
                  />
                </div>
              </div>
            </div>
          </div>

          {
            isLargeScreen ? (
              <div
                style={{
                  backgroundColor: "#fff",
                  boxShadow: "0px 4px 21px 0px rgba(0, 0, 0, 0.05)",
                }}
                className="col-span-3 flex flex-col justify-center items-center lg:rounded-r-[17px]"
              >
                <div className="xl:min-w-[450px] px-8">
                  <div className="mb-8 bg-red-100">{content}</div>
                  {children ? cloneElement(children, { ...rest }) : null}
                </div>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "#fff",
                  // boxShadow: "0px 4px 214px 0px rgba(0, 0, 0, 0.25)",
                  borderRadius: "20px",
                }}
                className="w-[60%] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              >
                <div className="xl:min-w-[450px] px-8">
                  <div className="mb-8 bg-red-100">{content}</div>
                  {children ? cloneElement(children, { ...rest }) : null}
                </div>

                {/* School Logo Div */}
                <div
                  className="h-[95px] w-[100px] rounded-md bg-white flex lg:hidden items-center justify-center absolute"
                  style={{ top: "-50px", left: "50%", transform: "translateX(-50%)" }}  // ✅ Arbitrary value directly style me
                >
                  <img src={logo_img} className="h-[85px]" alt="School Logo" />
                </div>
              </div>

            )
          }
        </div>
      </div>
    </div>
  );
};

export default Side;
