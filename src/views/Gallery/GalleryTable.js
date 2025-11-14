// // import React, { useState, useEffect } from "react";

// // import {
// //   Button,
// //   Dialog,
// //   Dropdown,
// //   Input,
// //   InputGroup,
// //   Pagination,
// //   Select,
// //   Tooltip,
// // } from "components/ui";
// // import {
// //   HiCheck,
// //   HiOutlineDotsVertical,
// //   HiOutlineEye,
// //   HiOutlineEyeOff,
// //   HiOutlinePencilAlt,
// //   HiOutlinePlus,
// //   HiOutlineSearch,
// //   HiOutlineTrash,
// //   HiOutlineUpload,
// //   HiX,
// // } from "react-icons/hi";
// // import { GrSend } from "react-icons/gr";
// // import { useLocation, useNavigate } from "react-router-dom";
// // import { useSelector } from "react-redux";

// // import { useTranslation } from "react-i18next";
// // import DocumentDialog from "./DocumentDialog";
// // import { MdOutlineLocationOn } from "react-icons/md";
// // import { BASE_URL, IMG_PREFIX } from "constants/api.constant";
// // import {
// //   delete_event_gallery_api,
// //   delete_event_media,
// //   update_gallery_event_status,
// // } from "services/SchoolService";
// // import OpenNotification from "utilities/ToastNotification";
// // import Openconfirm_dialog from "utilities/Confirm_Dialog";
// // import {
// //   ACTIVE_INACTIVE,
// //   DELETE,
// //   EDIT,
// //   SCHOOL_DATA_ENCRYPTION_KEY,
// //   check_permission,
// //   getFormattedDate,
// //   getPermissionsByPath,
// //   get_table_index,
// //   page_options,
// // } from "constants/app.constant";
// // import CryptoJS from "crypto-js";
// // import { subtract_days } from "utilities/Inc_dec_days";
// // import {
// //   FaChevronLeft,
// //   FaChevronRight,
// //   FaTimes,
// //   FaTrash,
// // } from "react-icons/fa";
// // import { ImCross } from "react-icons/im";

// // const GalleryTable = ({
// //   table_props,
// //   total,
// //   settotal,
// //   setmedia_dialog,
// //   setIsOpen,
// //   handleDeletedFiles,
// //   event_arr,
// //   setevent_arr,
// //   get_event_gallery,
// //   setupd_data,
// //   setfilterData,
// //   filterData,
// // }) => {
// //   const { pageIndex, setpageIndex, pageSize, setpageSize } = table_props;
// //   const { user } = useSelector((state) => state?.auth);
// //   const parsed_user_data = user
// //     ? JSON.parse(
// //       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
// //         CryptoJS.enc.Utf8
// //       )
// //     )
// //     : [{}];
// //   const db_name = parsed_user_data?.db_name;
// //   const lngselector = useSelector((state) => state.theme.locale);
// //   const navigate = useNavigate();
// //   const { t } = useTranslation();
// //   const [finallang, setFinallang] = useState(null);
// //   const base_lang = useSelector((state) => state?.base?.common?.base_lang);

// //   const locale = useSelector((state) => state.theme.locale);

// //   useEffect(() => {
// //     const interval = setTimeout(() => {
// //       try {
// //         const data = localStorage?.getItem("admin");
// //         if (data) {
// //           const localdata = JSON.parse(data);
// //           const conlang = localdata?.invice
// //             ? JSON.parse(localdata.invice)
// //             : null;
// //           const initialFinallang = conlang?.languges?.Languges || [];

// //           setFinallang(initialFinallang);
// //         }
// //       } catch (error) {
// //         console.error("Error parsing JSON from localStorage", error);
// //         setFinallang([]); // Set to an empty array or handle the error as needed
// //       }
// //     }, 300);

// //     return () => {
// //       clearTimeout(interval);
// //     };
// //   }, [locale]); // Only runs once on component mount



// //   const delete_event_gallery = (item) => {
// //     const deleted_files = item.event_media.map((li) => {
// //       return li.media_name?.replaceAll(" ", "");
// //     });
// //     delete_event_gallery_api({
// //       event_id: item.id,
// //       deleted_files,
// //       event_title: item?.title,
// //     })
// //       .then((res) => {
// //         if (res.data.status == 1) {
// //           OpenNotification("success", "Deleted successfully!");
// //           setevent_arr(
// //             event_arr.filter((li) => {
// //               return li.id != item.id;
// //             })
// //           );
// //           settotal(total - 1);
// //         }
// //       })
// //       .catch((err) => {
// //         console.log(err);
// //         OpenNotification("danger", "Some error occured!");
// //       });
// //   };
// //   const update_event_status = (item) => {
// //     update_gallery_event_status({
// //       eventGalleryId: item?.id,
// //       newStatus: item?.status == 0 ? 1 : 0,
// //     })
// //       .then((res) => {
// //         get_event_gallery();
// //       })
// //       .catch((err) => {
// //         console.error(err);
// //       });
// //   };
// //   const [dialogIsOpenlight, setIsOpenlight] = useState(false);

// //   const openDialog = () => {
// //     setIsOpenlight(true);
// //   };

// //   const onDialogClose = (e) => {
// //     console.log("onDialogClose", e);
// //     setIsOpenlight(false);
// //   };

// //   const onDialogOk = (e) => {
// //     console.log("onDialogOk", e);
// //     setIsOpenlight(false);
// //   };
// //   const [current_id, setcurrent_id] = useState(0);

// //   const [lightboxdata, setlightboxdatadummy] = useState([]);
// //   // const lightboxdata = event_arr?.filter((item) => {
// //   //   return item?.id == current_id;
// //   // });
// //   const [currentImageIndex, setCurrentImageIndex] = useState(0);
// //   const lightbox_img =
// //     BASE_URL +
// //     IMG_PREFIX +
// //     db_name +
// //     "/Website/Events/" +
// //     lightboxdata[0]?.id +
// //     "_" +
// //     lightboxdata[0]?.title?.replaceAll(/\s+/g, "") +
// //     "/" +
// //     lightboxdata[0]?.event_media?.[currentImageIndex]?.media_name.replaceAll(
// //       " ",
// //       ""
// //     );
// //   const handleNext = () => {
// //     if (lightboxdata[0]?.event_media?.length - 1 == currentImageIndex) {
// //       return;
// //     }
// //     setCurrentImageIndex((prevIndex) => prevIndex + 1);
// //   };

// //   // Handle previous image
// //   const handlePrev = () => {
// //     setCurrentImageIndex((prevIndex) =>
// //       prevIndex === 0 ? lightboxdata[0]?.event_media?.length - 1 : prevIndex - 1
// //     );
// //   };
// //   function removeMediaById(eventData, mediaId) {
// //     return {
// //       ...eventData,
// //       event_media: eventData.event_media.filter(
// //         (media) => media.id !== mediaId
// //       ),
// //     };
// //   }
// //   function removeMediaByEventId(eventList, eventId, mediaId) {
// //     return eventList.map((event) => {
// //       if (event.id === eventId) {
// //         return {
// //           ...event,
// //           event_media: event.event_media.filter(
// //             (media) => media.id !== mediaId
// //           ),
// //           total_media: (event.event_media.length - 1).toString(), // Update total_media count
// //         };
// //       }
// //       return event;
// //     });
// //   }

// //   const handleDelete = () => {
// //     Openconfirm_dialog("Alert", "Do you want to Delete this Image", () => {
// //       const params = {
// //         event_id: lightboxdata[0]?.id,
// //         media_id: lightboxdata[0]?.event_media?.[currentImageIndex]?.id,
// //         media_name: lightboxdata[0]?.event_media?.[
// //           currentImageIndex
// //         ]?.media_name.replaceAll(" ", ""),
// //         title: lightboxdata[0]?.title?.replaceAll(/\s+/g, ""),
// //       };
// //       delete_event_media(params)
// //         .then((res) => {
// //           if (res) {
// //             OpenNotification("success", "Delete Successfully");
// //             const updatedData = removeMediaById(
// //               lightboxdata[0],
// //               lightboxdata[0]?.event_media?.[currentImageIndex]?.id
// //             );

// //             // Ensure at least one image remains
// //             if (updatedData.event_media.length === 0) {
// //               setlightboxdatadummy([{ ...updatedData }]);
// //               setCurrentImageIndex(0); // Reset index since no images are left
// //               return;
// //             }

// //             // Adjust index if deleting the last image
// //             const newIndex =
// //               currentImageIndex >= updatedData.event_media.length
// //                 ? updatedData.event_media.length - 1
// //                 : currentImageIndex;

// //             setlightboxdatadummy([{ ...updatedData }]);
// //             setCurrentImageIndex(newIndex);
// //             const updatedEventList = removeMediaByEventId(
// //               event_arr,
// //               lightboxdata[0]?.id,
// //               lightboxdata[0]?.event_media?.[currentImageIndex]?.id
// //             );
// //             setevent_arr(updatedEventList);
// //             console.log(updatedEventList);
// //           }
// //         })
// //         .catch((err) => {
// //           console.error(err);
// //         });
// //     });

// //     // OpenNotification("danger", "Enter correct amount to be paid!");

// //     // Implement image deletion logic here
// //   };
// //   const { pathname } = useLocation();
// //   const permissions = getPermissionsByPath(pathname);
// //   return (
// //     <>
// //       <div className="flex flex-col">
// //         <div className=" flex justify-between pt-2 px-2 bg-white">
// //           <span style={{ fontSize: "20px", color: "#6E7176" }}>
// //             {"Records " + (total > 0 ? "(" + total + ")" : "")}
// //           </span>
// //           <div>
// //             <InputGroup className="mb-2">
// //               <Input
// //                 placeholder="search here"
// //                 className="h-[30px]"
// //                 onChange={(e) => {
// //                   setfilterData({
// //                     ...filterData,
// //                     text: e.target.value.toLowerCase(),
// //                   });
// //                 }}
// //               />
// //               <Button
// //                 className="h-[30px]"
// //                 icon={<HiOutlineSearch className="text-base " />}
// //               />
// //               <Button
// //                 className="h-[30px]"
// //                 onClick={() => {
// //                   setIsOpen(true);
// //                 }}
// //                 icon={<HiOutlinePlus className="text-base " />}
// //               />
// //             </InputGroup>
// //           </div>
// //         </div>

// //         <div className="table-wrp block h-[600px] bg-white overflow-auto mx-2 mt-2">
// //           <table className="w-full">
// //             <thead
// //               className="  border sticky -top-1 "
// //               style={{ backgroundColor: "#f9fafb", zIndex: "10" }}
// //             >
// //               <tr>
// //                 <th
// //                   scope="col"
// //                   className="pl-3 text-[13px]   px-2 py-[9px] text-left"
// //                 >
// //                   {"#"}
// //                 </th>
// //                 <th
// //                   scope="col"
// //                   className="pl-3 text-[13px]   px-2 py-[9px] text-left"
// //                 >
// //                   {"EVENT"}
// //                   {/* {t("Table.Company_Reg")} */}
// //                 </th>
// //                 {/* <th
// //                   scope="col"
// //                   className="text-[13px]   px-2 py-[5px] text-left"
// //                 >
// //                   {"DATE"}
// //                 </th>
// //                 <th
// //                   scope="col"
// //                   className="text-[13px]   px-2 py-[5px] text-left"
// //                 >
// //                   {"TIME"}
// //                 </th> */}
// //                 {/* <th
// //                   scope="col"
// //                   className="text-[13px]   px-2 py-[5px] text-left"
// //                 >
// //                   {"DESC"}
// //                 </th> */}
// //                 <th
// //                   scope="col"
// //                   className="text-[13px]   px-2 py-[5px] text-left"
// //                 >
// //                   {"HOST"}
// //                   {/* {t("Table.Company_Name")} */}
// //                 </th>
// //                 <th
// //                   scope="col"
// //                   className="text-[13px]   py-[5px] text-left"
// //                 >
// //                   {"GUEST"}
// //                   {/* {t("Table.Company_Name")} */}
// //                 </th>

// //                 <th
// //                   scope="col"
// //                   className="text-[13px]   px-2 py-[5px] text-left"
// //                 >
// //                   {"ACTION"}
// //                 </th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {event_arr?.length > 0 &&
// //                 event_arr?.map((li, index) => {
// //                   const cover_pic =
// //                     BASE_URL +
// //                     IMG_PREFIX +
// //                     db_name +
// //                     "/Website/Events/" +
// //                     li?.id +
// //                     "_" +
// //                     li?.title?.replaceAll(/\s+/g, "") +
// //                     "/" +
// //                     "100x100_" +
// //                     li.cover_photo;

// //                   return (
// //                     <tr className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100">
// //                       <td className="pl-3">
// //                         {get_table_index(pageSize, pageIndex, index)}
// //                       </td>
// //                       <td className="pl-3 font-normal text-[13px]  px-2 py-[6px] text-left">
// //                         <div className="flex">
// //                           <div
// //                             onClick={() => {
// //                               if (li?.event_media?.length != 0) {
// //                                 setlightboxdatadummy([li]);
// //                                 openDialog();
// //                               }
// //                             }}
// //                             className="flex justify-center"
// //                           >
// //                             <div className="w-[120px]">
// //                               <img
// //                                 src={cover_pic}
// //                                 alt=""
// //                                 style={{ objectFit: "cover", width: "140px" }}
// //                               />
// //                             </div>
// //                           </div>
// //                           <div className="mt-3 ml-4 w-[350px]">
// //                             <span className="mt-3">
// //                               {/* <DocumentDialog title={li.title} /> */}
// //                               <span className="mt-3 text-[14px] font-[600]">
// //                                 {li?.title?.length > 100 ? `${li?.title?.substring(0, 100)?.toLocaleUpperCase()}...` : li?.title?.toLocaleUpperCase()}
// //                               </span>
// //                             </span>
// //                             <span className="flex items-center">
// //                               <span>
// //                                 <MdOutlineLocationOn className=" text-green-500" />
// //                               </span>
// //                               <span className="text-xs text-[12px]">{li.location}</span>
// //                             </span>
// //                             <span className="flex items-center">
// //                               <p className="mb-1">{li.desc}</p>
// //                             </span>
// //                           </div>
// //                         </div>
// //                       </td>
// //                       {/* <td className="font-normal text-[13px] px-2 py-[6px] text-left w-[350px]">
// //                         <DocumentDialog title={li.desc} />
// //                       </td> */}
// //                       {/* <td className="font-normal text-[13px] px-2 py-[6px] text-left">
// //                         <DocumentDialog
// //                           title={getFormattedDate(new Date(li.event_date))}
// //                         />
// //                       </td>
// //                       <td className="font-normal text-[13px] px-2 py-[6px] text-left">
// //                         <DocumentDialog title={li.event_time} />
// //                       </td> */}
// //                       <td className="font-normal text-[13px] px-2 py-[6px] text-left w-[250px]">
// //                         <p className="mb-1 font-semibold ">{li.host_name}</p>
// //                         <p className="flex items-center gap-2">
// //                           {getFormattedDate(new Date(li.event_date))} | {li.event_time}
// //                         </p>
// //                       </td>

// //                       <td className="font-normal text-[13px] px-2 py-[6px] text-left">
// //                         {/* <DocumentDialog title={li.total_participants} /> */}
// //                         <span>
// //                           {li.total_participants}

// //                         </span>
// //                       </td>
// //                       {/* <td className="font-normal text-[13px] px-2 py-[6px] text-left w-[350px]">
// //                         <DocumentDialog title={li.desc} />
// //                       </td> */}
// //                       <td className=" font-normal  px-2 py-[6px] text-left pb-0">
// //                         {check_permission(permissions, EDIT) && <Tooltip title={"Edit"}>
// //                           <span
// //                             className={`cursor-pointer  hover:text-blue-500 border p-[1px]`}
// //                           >
// //                             <HiOutlinePencilAlt
// //                               className="text-lg"
// //                               onClick={() => {
// //                                 setupd_data([]);
// //                                 const time_event = li.event_time.split(":");
// //                                 setTimeout(() => {
// //                                   setupd_data([
// //                                     {
// //                                       ...li,
// //                                       event_date: new Date(
// //                                         new Date(
// //                                           subtract_days(li.event_date, 1)
// //                                         ).setHours(0, 0, 0, 0)
// //                                       ),
// //                                       event_time: new Date(
// //                                         new Date().setHours(
// //                                           time_event[0],
// //                                           time_event[1],
// //                                           0
// //                                         )
// //                                       ).toString(),
// //                                     },
// //                                   ]);
// //                                   setIsOpen(true);
// //                                 }, 5);
// //                               }}
// //                             />
// //                           </span>
// //                         </Tooltip>}
// //                         {check_permission(permissions, ACTIVE_INACTIVE) &&
// //                           <Tooltip
// //                             title={li?.status == 0 ? "Active" : "Inactive"}
// //                           >
// //                             <span
// //                               className={`ml-1 cursor-pointer  hover:text-blue-500 border p-[1px]`}
// //                             >
// //                               {li?.status == 0 ? (
// //                                 <HiOutlineEyeOff
// //                                   className="text-lg"
// //                                   onClick={() => {
// //                                     update_event_status(li);
// //                                   }}
// //                                 />
// //                               ) : (
// //                                 <HiOutlineEye
// //                                   className="text-lg"
// //                                   onClick={() => {
// //                                     update_event_status(li);
// //                                   }}
// //                                 />
// //                               )}
// //                             </span>
// //                           </Tooltip>
// //                         }
// //                         {check_permission(permissions, DELETE) && <Tooltip title={"Delete"}>
// //                           <span
// //                             className={`ml-1 cursor-pointer  hover:text-red-500 border p-[1px]`}
// //                           >
// //                             <HiOutlineTrash
// //                               className="text-lg"
// //                               onClick={() => {
// //                                 Openconfirm_dialog(
// //                                   "Delete",
// //                                   "Do you want to delete this event?",
// //                                   () => {
// //                                     delete_event_gallery(li);
// //                                   }
// //                                 );
// //                               }}
// //                             />
// //                           </span>
// //                         </Tooltip>}
// //                         {check_permission(permissions, EDIT) && <Tooltip title={"Upload"}>
// //                           <span
// //                             className={`ml-1 cursor-pointer  hover:text-blue-500 border p-[1px]`}
// //                           >
// //                             <HiOutlineUpload
// //                               className="text-lg"
// //                               onClick={() => {
// //                                 setupd_data([]);
// //                                 const time_event = li.event_time.split(":");
// //                                 setTimeout(() => {
// //                                   setupd_data([
// //                                     {
// //                                       ...li,
// //                                       event_date: new Date(li.event_date),
// //                                       event_time: new Date(
// //                                         new Date().setHours(
// //                                           time_event[0],
// //                                           time_event[1],
// //                                           0
// //                                         )
// //                                       ).toString(),
// //                                     },
// //                                   ]);
// //                                   setIsOpen(true);
// //                                   setmedia_dialog(true);
// //                                 }, 5);
// //                               }}
// //                             />
// //                           </span>
// //                         </Tooltip>}
// //                       </td>
// //                     </tr>
// //                   );
// //                 })}
// //             </tbody>
// //           </table>
// //         </div>
// //         <Dialog
// //           isOpen={dialogIsOpenlight}
// //           bodyOpenClassName="overflow-hidden"
// //           onClose={onDialogClose}
// //           onRequestClose={onDialogClose}
// //           closable={false}
// //           width={700}
// //         >
// //           {/* Title with Close Button */}
// //           <div className="flex items-center  border-b justify-between mb-4 ">
// //             <h3 className="text-center flex-1 pb-2">
// //               {lightboxdata[0]?.title}
// //             </h3>

// //             {/* Close Button */}
// //             {/* <button
// //               className="p-1 bg-gray-700 text-white rounded-full shadow-md hover:bg-gray-900"
// //               onClick={onDialogClose}
// //             >
// //               <FaTimes size={10} />
// //             </button> */}
// //             <ImCross
// //               className="cursor-pointer"
// //               size={10}
// //               onClick={onDialogClose}
// //             />
// //           </div>

// //           {/* Image with Navigation and Delete */}
// //           <div className="relative flex items-center justify-center">
// //             {/* Left Arrow */}
// //             {lightboxdata.length > 0 && (
// //               <button
// //                 className="absolute left-0 p-2 bg-gray-700 text-white  hover:bg-gray-900"
// //                 onClick={handlePrev}
// //               >
// //                 &#10094;
// //               </button>
// //             )}

// //             {/* Image */}
// //             <img src={lightbox_img} className="h-[400px] w-[100%] object-cover" />

// //             {/* Delete Button (Top Right Corner of Image) */}
// //             <button
// //               className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-full shadow-md hover:bg-red-800"
// //               onClick={handleDelete}
// //             >
// //               <FaTrash size={15} />
// //             </button>

// //             {/* Right Arrow */}
// //             {lightboxdata.length > 0 && (
// //               <button
// //                 className="absolute right-0 p-2 bg-gray-700 text-white  hover:bg-gray-900"
// //                 onClick={handleNext}
// //               >
// //                 {/* <FaChevronRight size={24} />
// //                  */}
// //                 &#10095;
// //               </button>
// //             )}
// //           </div>
// //         </Dialog>
// //         <div className="w-full flex items-center justify-between pt-2 px-2">
// //           <Pagination
// //             total={total}
// //             pageSize={pageSize}
// //             onChange={(e) => {
// //               setpageIndex(e);
// //             }}
// //           />
// //           <div style={{ maxWidth: 120 }}>
// //             <Select
// //               size="sm"
// //               isSearchable={false}
// //               options={page_options}
// //               menuPlacement="top"
// //               onChange={(selected) => setpageSize(selected.value)}
// //             />
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default GalleryTable;





// import React, { useState, useEffect } from "react";

// import {
//   Button,
//   Dialog,
//   Dropdown,
//   Input,
//   InputGroup,
//   Pagination,
//   Select,
//   Tooltip,
// } from "components/ui";
// import {
//   HiCheck,
//   HiOutlineDotsVertical,
//   HiOutlineEye,
//   HiOutlineEyeOff,
//   HiOutlinePencilAlt,
//   HiOutlinePlus,
//   HiOutlineSearch,
//   HiOutlineTrash,
//   HiOutlineUpload,
//   HiX,
// } from "react-icons/hi";
// import { GrSend } from "react-icons/gr";
// import { useLocation, useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// import { useTranslation } from "react-i18next";
// import DocumentDialog from "./DocumentDialog";
// import { MdOutlineLocationOn } from "react-icons/md";
// import { BASE_URL, IMG_PREFIX } from "constants/api.constant";
// import {
//   delete_event_gallery_api,
//   delete_event_media,
//   update_gallery_event_status,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import {
//   ACTIVE_INACTIVE,
//   DELETE,
//   EDIT,
//   SCHOOL_DATA_ENCRYPTION_KEY,
//   check_permission,
//   getFormattedDate,
//   getPermissionsByPath,
//   get_table_index,
//   page_options,
// } from "constants/app.constant";
// import CryptoJS from "crypto-js";
// import { subtract_days } from "utilities/Inc_dec_days";
// import {
//   FaChevronLeft,
//   FaChevronRight,
//   FaTimes,
//   FaTrash,
// } from "react-icons/fa";
// import { ImCross } from "react-icons/im";

// const GalleryTable = ({
//   table_props,
//   total,
//   settotal,
//   setmedia_dialog,
//   setIsOpen,
//   handleDeletedFiles,
//   event_arr,
//   setevent_arr,
//   get_event_gallery,
//   setupd_data,
//   setfilterData,
//   filterData,
// }) => {
//   const { pageIndex, setpageIndex, pageSize, setpageSize } = table_props;
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//         CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//           CryptoJS.enc.Utf8
//         )
//       )
//     : [{}];
//   const db_name = parsed_user_data?.db_name;
//   const lngselector = useSelector((state) => state.theme.locale);
//   const navigate = useNavigate();
//   const { t } = useTranslation();
//   const [finallang, setFinallang] = useState(null);
//   const base_lang = useSelector((state) => state?.base?.common?.base_lang);

//   const locale = useSelector((state) => state.theme.locale);

//   useEffect(() => {
//     const interval = setTimeout(() => {
//       try {
//         const data = localStorage?.getItem("admin");
//         if (data) {
//           const localdata = JSON.parse(data);
//           const conlang = localdata?.invice
//             ? JSON.parse(localdata.invice)
//             : null;
//           const initialFinallang = conlang?.languges?.Languges || [];

//           setFinallang(initialFinallang);
//         }
//       } catch (error) {
//         console.error("Error parsing JSON from localStorage", error);
//         setFinallang([]); // Set to an empty array or handle the error as needed
//       }
//     }, 300);

//     return () => {
//       clearTimeout(interval);
//     };
//   }, [locale]); // Only runs once on component mount

//   const delete_event_gallery = (item) => {
//     const deleted_files = item.event_media.map((li) => {
//       return li.media_name?.replaceAll(" ", "");
//     });
//     delete_event_gallery_api({
//       event_id: item.id,
//       deleted_files,
//       event_title: item?.title,
//     })
//       .then((res) => {
//         if (res.data.status == 1) {
//           OpenNotification("success", "Deleted successfully!");
//           setevent_arr(
//             event_arr.filter((li) => {
//               return li.id != item.id;
//             })
//           );
//           settotal(total - 1);
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         OpenNotification("danger", "Some error occured!");
//       });
//   };
//   const update_event_status = (item) => {
//     update_gallery_event_status({
//       eventGalleryId: item?.id,
//       newStatus: item?.status == 0 ? 1 : 0,
//     })
//       .then((res) => {
//         get_event_gallery();
//       })
//       .catch((err) => {
//         console.error(err);
//       });
//   };
//   const [dialogIsOpenlight, setIsOpenlight] = useState(false);

//   const openDialog = () => {
//     setIsOpenlight(true);
//   };

//   const onDialogClose = (e) => {
//     console.log("onDialogClose", e);
//     setIsOpenlight(false);
//   };

//   const onDialogOk = (e) => {
//     console.log("onDialogOk", e);
//     setIsOpenlight(false);
//   };
//   const [current_id, setcurrent_id] = useState(0);

//   const [lightboxdata, setlightboxdatadummy] = useState([]);
//   // const lightboxdata = event_arr?.filter((item) => {
//   //   return item?.id == current_id;
//   // });
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const lightbox_img =
//     BASE_URL +
//     IMG_PREFIX +
//     db_name +
//     "/Website/Events/" +
//     lightboxdata[0]?.id +
//     "_" +
//     lightboxdata[0]?.title?.replaceAll(/\s+/g, "") +
//     "/" +
//     lightboxdata[0]?.event_media?.[currentImageIndex]?.media_name.replaceAll(
//       " ",
//       ""
//     );
//   const handleNext = () => {
//     if (lightboxdata[0]?.event_media?.length - 1 == currentImageIndex) {
//       return;
//     }
//     setCurrentImageIndex((prevIndex) => prevIndex + 1);
//   };

//   // Handle previous image
//   const handlePrev = () => {
//     setCurrentImageIndex((prevIndex) =>
//       prevIndex === 0 ? lightboxdata[0]?.event_media?.length - 1 : prevIndex - 1
//     );
//   };
//   function removeMediaById(eventData, mediaId) {
//     return {
//       ...eventData,
//       event_media: eventData.event_media.filter(
//         (media) => media.id !== mediaId
//       ),
//     };
//   }
//   function removeMediaByEventId(eventList, eventId, mediaId) {
//     return eventList.map((event) => {
//       if (event.id === eventId) {
//         return {
//           ...event,
//           event_media: event.event_media.filter(
//             (media) => media.id !== mediaId
//           ),
//           total_media: (event.event_media.length - 1).toString(), // Update total_media count
//         };
//       }
//       return event;
//     });
//   }

//   const handleDelete = () => {
//     Openconfirm_dialog("Alert", "Do you want to Delete this Image", () => {
//       const params = {
//         event_id: lightboxdata[0]?.id,
//         media_id: lightboxdata[0]?.event_media?.[currentImageIndex]?.id,
//         media_name: lightboxdata[0]?.event_media?.[
//           currentImageIndex
//         ]?.media_name.replaceAll(" ", ""),
//         title: lightboxdata[0]?.title?.replaceAll(/\s+/g, ""),
//       };
//       delete_event_media(params)
//         .then((res) => {
//           if (res) {
//             OpenNotification("success", "Delete Successfully");
//             const updatedData = removeMediaById(
//               lightboxdata[0],
//               lightboxdata[0]?.event_media?.[currentImageIndex]?.id
//             );

//             // Ensure at least one image remains
//             if (updatedData.event_media.length === 0) {
//               setlightboxdatadummy([{ ...updatedData }]);
//               setCurrentImageIndex(0); // Reset index since no images are left
//               return;
//             }

//             // Adjust index if deleting the last image
//             const newIndex =
//               currentImageIndex >= updatedData.event_media.length
//                 ? updatedData.event_media.length - 1
//                 : currentImageIndex;

//             setlightboxdatadummy([{ ...updatedData }]);
//             setCurrentImageIndex(newIndex);
//             const updatedEventList = removeMediaByEventId(
//               event_arr,
//               lightboxdata[0]?.id,
//               lightboxdata[0]?.event_media?.[currentImageIndex]?.id
//             );
//             setevent_arr(updatedEventList);
//             console.log(updatedEventList);
//           }
//         })
//         .catch((err) => {
//           console.error(err);
//         });
//     });

//     // OpenNotification("danger", "Enter correct amount to be paid!");

//     // Implement image deletion logic here
//   };
//   const { pathname } = useLocation();
//   const permissions = getPermissionsByPath(pathname);
//   return (
//     <>
//       <div className="flex flex-col">
//         <div className=" flex justify-between pt-2 px-2 bg-white">
//           <span style={{ fontSize: "20px", color: "#6E7176" }}>
//             {"Records " + (total > 0 ? "(" + total + ")" : "")}
//           </span>
//           <div>
//             <InputGroup className="mb-2">
//               <Input
//                 placeholder="search here"
//                 className="h-[30px]"
//                 onChange={(e) => {
//                   setfilterData({
//                     ...filterData,
//                     text: e.target.value.toLowerCase(),
//                   });
//                 }}
//               />
//               <Button
//                 className="h-[30px]"
//                 icon={<HiOutlineSearch className="text-base " />}
//               />
//               <Button
//                 className="h-[30px]"
//                 onClick={() => {
//                   setIsOpen(true);
//                 }}
//                 icon={<HiOutlinePlus className="text-base " />}
//               />
//             </InputGroup>
//           </div>
//         </div>

//         <div className="table-wrp block h-[600px] bg-white overflow-auto mx-2 mt-2">
//           <table className="w-full">
//             {/* <div className="overflow-x-auto table-wrp block h-[600px] bg-white mx-2 mt-2">
//           <table className="w-full table-auto border-collapse"> */}
//             <thead
//               className="  border sticky -top-1 "
//               style={{ backgroundColor: "#f9fafb", zIndex: "10" }}
//             >
//               <tr>
//                 <th
//                   scope="col"
//                   className="pl-3 text-[13px]   px-2 py-[9px] text-left"
//                 >
//                   {"#"}
//                 </th>
//                 <th
//                   scope="col"
//                   className="pl-3 text-[13px]   px-2 py-[9px] text-left"
//                 >
//                   {"EVENT"}
//                   {/* {t("Table.Company_Reg")} */}
//                 </th>
//                 {/* <th
//                   scope="col"
//                   className="text-[13px]   px-2 py-[5px] text-left"
//                 >
//                   {"DATE"}
//                 </th>
//                 <th
//                   scope="col"
//                   className="text-[13px]   px-2 py-[5px] text-left"
//                 >
//                   {"TIME"}
//                 </th> */}
//                 {/* <th
//                   scope="col"
//                   className="text-[13px]   px-2 py-[5px] text-left"
//                 >
//                   {"DESC"}
//                 </th> */}
//                 <th
//                   scope="col"
//                   className="text-[13px]   px-2 py-[5px] text-left"
//                 >
//                   {"HOST"}
//                   {/* {t("Table.Company_Name")} */}
//                 </th>
//                 <th scope="col" className="text-[13px]   py-[5px] text-left">
//                   {"GUEST"}
//                   {/* {t("Table.Company_Name")} */}
//                 </th>

//                 <th
//                   scope="col"
//                   className="text-[13px]   px-2 py-[5px] text-left"
//                 >
//                   {"ACTION"}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {event_arr?.length > 0 &&
//                 event_arr?.map((li, index) => {
//                   const cover_pic =
//                     BASE_URL +
//                     IMG_PREFIX +
//                     db_name +
//                     "/Website/Events/" +
//                     li?.id +
//                     "_" +
//                     li?.title?.replaceAll(/\s+/g, "") +
//                     "/" +
//                     "100x100_" +
//                     li.cover_photo;

//                   return (
//                     <tr className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100">
//                       <td className="pl-3">
//                         {get_table_index(pageSize, pageIndex, index)}
//                       </td>
//                       <td className="pl-3 font-normal text-[13px] px-2 py-[6px] text-left">
//                         <div className="flex">
//                           <div
//                             onClick={() => {
//                               if (li?.event_media?.length != 0) {
//                                 setlightboxdatadummy([li]);
//                                 openDialog();
//                               }
//                             }}
//                             className="flex justify-center"
//                           >
//                             <div className="w-[120px]">
//                               <img
//                                 src={cover_pic}
//                                 alt=""
//                                 style={{ objectFit: "cover", width: "140px" }}
//                               />
//                             </div>
//                           </div>
//                           <div className="mt-3 ml-4 w-[350px]">
//                             <span className="mt-3">
//                               {/* <DocumentDialog title={li.title} /> */}
//                               <span className="mt-3 text-[14px] font-[600]">
//                                 {li?.title?.length > 100
//                                   ? `${li?.title
//                                       ?.substring(0, 100)
//                                       ?.toLocaleUpperCase()}...`
//                                   : li?.title?.toLocaleUpperCase()}
//                               </span>
//                             </span>
//                             <span className="flex items-center">
//                               <span>
//                                 <MdOutlineLocationOn className=" text-green-500" />
//                               </span>
//                               <span className="text-xs text-[12px]">
//                                 {li.location}
//                               </span>
//                             </span>
//                             <span className="flex items-center">
//                               <p className="mb-1">{li.desc}</p>
//                             </span>
//                           </div>
//                         </div>
//                       </td>
//                       {/* <td className="font-normal text-[13px] px-2 py-[6px] text-left w-[350px]">
//                         <DocumentDialog title={li.desc} />
//                       </td> */}
//                       {/* <td className="font-normal text-[13px] px-2 py-[6px] text-left">
//                         <DocumentDialog
//                           title={getFormattedDate(new Date(li.event_date))}
//                         />
//                       </td>
//                       <td className="font-normal text-[13px] px-2 py-[6px] text-left">
//                         <DocumentDialog title={li.event_time} />
//                       </td> */}
//                       <td className="font-normal text-[13px] px-2 py-[6px] text-left w-[250px] whitespace-nowrap">
//                         <p className="mb-1 font-semibold whitespace-nowrap">
//                           {li.host_name}
//                         </p>
//                         <p className="flex items-center gap-2 whitespace-nowrap">
//                           {getFormattedDate(new Date(li.event_date))} |{" "}
//                           {li.event_time}
//                         </p>
//                       </td>

//                       <td className="font-normal text-[13px] px-2 py-[6px] text-left">
//                         {/* <DocumentDialog title={li.total_participants} /> */}
//                         <span>{li.total_participants}</span>
//                       </td>
//                       {/* <td className="font-normal text-[13px] px-2 py-[6px] text-left w-[350px]">
//                         <DocumentDialog title={li.desc} />
//                       </td> */}
//                       <td
//                         className="font-normal px-2 py-[6px] text-left pb-0"
//                         // style={{ display: "flex", height: "100%" }}
//                       >
//                         <div className="flex items-center">
//                           {check_permission(permissions, EDIT) && (
//                             <Tooltip title={"Edit"}>
//                               <span
//                                 className={`cursor-pointer  hover:text-blue-500 border p-[1px]`}
//                               >
//                                 <HiOutlinePencilAlt
//                                   className="text-lg"
//                                   onClick={() => {
//                                     setupd_data([]);
//                                     const time_event = li.event_time.split(":");
//                                     setTimeout(() => {
//                                       setupd_data([
//                                         {
//                                           ...li,
//                                           event_date: new Date(
//                                             new Date(
//                                               subtract_days(li.event_date, 1)
//                                             ).setHours(0, 0, 0, 0)
//                                           ),
//                                           event_time: new Date(
//                                             new Date().setHours(
//                                               time_event[0],
//                                               time_event[1],
//                                               0
//                                             )
//                                           ).toString(),
//                                         },
//                                       ]);
//                                       setIsOpen(true);
//                                     }, 5);
//                                   }}
//                                 />
//                               </span>
//                             </Tooltip>
//                           )}
//                           {check_permission(permissions, ACTIVE_INACTIVE) && (
//                             <Tooltip
//                               title={li?.status == 0 ? "Active" : "Inactive"}
//                             >
//                               <span
//                                 className={`ml-1 cursor-pointer  hover:text-blue-500 border p-[1px]`}
//                               >
//                                 {li?.status == 0 ? (
//                                   <HiOutlineEyeOff
//                                     className="text-lg"
//                                     onClick={() => {
//                                       update_event_status(li);
//                                     }}
//                                   />
//                                 ) : (
//                                   <HiOutlineEye
//                                     className="text-lg"
//                                     onClick={() => {
//                                       update_event_status(li);
//                                     }}
//                                   />
//                                 )}
//                               </span>
//                             </Tooltip>
//                           )}
//                           {check_permission(permissions, DELETE) && (
//                             <Tooltip title={"Delete"}>
//                               <span
//                                 className={`ml-1 cursor-pointer  hover:text-red-500 border p-[1px]`}
//                               >
//                                 <HiOutlineTrash
//                                   className="text-lg"
//                                   onClick={() => {
//                                     Openconfirm_dialog(
//                                       "Delete",
//                                       "Do you want to delete this event?",
//                                       () => {
//                                         delete_event_gallery(li);
//                                       }
//                                     );
//                                   }}
//                                 />
//                               </span>
//                             </Tooltip>
//                           )}
//                           {check_permission(permissions, EDIT) && (
//                             <Tooltip title={"Upload"}>
//                               <span
//                                 className={`ml-1 cursor-pointer  hover:text-blue-500 border p-[1px]`}
//                               >
//                                 <HiOutlineUpload
//                                   className="text-lg"
//                                   onClick={() => {
//                                     setupd_data([]);
//                                     const time_event = li.event_time.split(":");
//                                     setTimeout(() => {
//                                       setupd_data([
//                                         {
//                                           ...li,
//                                           event_date: new Date(li.event_date),
//                                           event_time: new Date(
//                                             new Date().setHours(
//                                               time_event[0],
//                                               time_event[1],
//                                               0
//                                             )
//                                           ).toString(),
//                                         },
//                                       ]);
//                                       setIsOpen(true);
//                                       setmedia_dialog(true);
//                                     }, 5);
//                                   }}
//                                 />
//                               </span>
//                             </Tooltip>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })}
//             </tbody>
//           </table>
//         </div>
//         <Dialog
//           isOpen={dialogIsOpenlight}
//           bodyOpenClassName="overflow-hidden"
//           onClose={onDialogClose}
//           onRequestClose={onDialogClose}
//           closable={false}
//           width={700}
//         >
//           {/* Title with Close Button */}
//           <div className="flex items-center  border-b justify-between mb-4 ">
//             <h3 className="text-center flex-1 pb-2">
//               {lightboxdata[0]?.title}
//             </h3>

//             {/* Close Button */}
//             {/* <button
//               className="p-1 bg-gray-700 text-white rounded-full shadow-md hover:bg-gray-900"
//               onClick={onDialogClose}
//             >
//               <FaTimes size={10} />
//             </button> */}
//             <ImCross
//               className="cursor-pointer"
//               size={10}
//               onClick={onDialogClose}
//             />
//           </div>

//           {/* Image with Navigation and Delete */}
//           <div className="relative flex items-center justify-center">
//             {/* Left Arrow */}
//             {lightboxdata.length > 0 && (
//               <button
//                 className="absolute left-0 p-2 bg-gray-700 text-white  hover:bg-gray-900"
//                 onClick={handlePrev}
//               >
//                 &#10094;
//               </button>
//             )}

//             {/* Image */}
//             <img
//               src={lightbox_img}
//               className="h-[400px] w-[100%] object-cover"
//             />

//             {/* Delete Button (Top Right Corner of Image) */}
//             <button
//               className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-full shadow-md hover:bg-red-800"
//               onClick={handleDelete}
//             >
//               <FaTrash size={15} />
//             </button>

//             {/* Right Arrow */}
//             {lightboxdata.length > 0 && (
//               <button
//                 className="absolute right-0 p-2 bg-gray-700 text-white  hover:bg-gray-900"
//                 onClick={handleNext}
//               >
//                 {/* <FaChevronRight size={24} />
//                  */}
//                 &#10095;
//               </button>
//             )}
//           </div>
//         </Dialog>
//         <div className="w-full flex items-center justify-between pt-2 px-2">
//           <Pagination
//             total={total}
//             pageSize={pageSize}
//             onChange={(e) => {
//               setpageIndex(e);
//             }}
//           />
//           <div style={{ maxWidth: 120 }}>
//             <Select
//               size="sm"
//               isSearchable={false}
//               options={page_options}
//               menuPlacement="top"
//               onChange={(selected) => setpageSize(selected.value)}
//             />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default GalleryTable;
  




import React, { useState, useEffect } from "react";

import {
  Button,
  Dialog,
  Dropdown,
  Input,
  InputGroup,
  Pagination,
  Select,
  Tooltip,
} from "components/ui";
import {
  HiCheck,
  HiOutlineDotsVertical,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlinePencilAlt,
  HiOutlinePlus,
  HiOutlineSearch,
  HiOutlineTrash,
  HiOutlineUpload,
  HiX,
} from "react-icons/hi";
import { GrSend } from "react-icons/gr";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { useTranslation } from "react-i18next";
import DocumentDialog from "./DocumentDialog";
import { MdOutlineLocationOn } from "react-icons/md";
import { BASE_URL, IMG_PREFIX } from "constants/api.constant";
import {
  delete_event_gallery_api,
  delete_event_media,
  update_gallery_event_status,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import {
  ACTIVE_INACTIVE,
  DELETE,
  EDIT,
  SCHOOL_DATA_ENCRYPTION_KEY,
  check_permission,
  getFormattedDate,
  getPermissionsByPath,
  get_table_index,
  page_options,
} from "constants/app.constant";
import CryptoJS from "crypto-js";
import { subtract_days } from "utilities/Inc_dec_days";
import {
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
  FaTrash,
} from "react-icons/fa";
import { ImCross } from "react-icons/im";

const GalleryTable = ({
  table_props,
  total,
  settotal,
  setmedia_dialog,
  setIsOpen,
  handleDeletedFiles,
  event_arr,
  setevent_arr,
  get_event_gallery,
  setupd_data,
  setfilterData,
  filterData,
}) => {
  const { pageIndex, setpageIndex, pageSize, setpageSize } = table_props;
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
        CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
          CryptoJS.enc.Utf8
        )
      )
    : [{}];
  const db_name = parsed_user_data?.db_name;
  const lngselector = useSelector((state) => state.theme.locale);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [finallang, setFinallang] = useState(null);
  const base_lang = useSelector((state) => state?.base?.common?.base_lang);

  const locale = useSelector((state) => state.theme.locale);

  useEffect(() => {
    const interval = setTimeout(() => {
      try {
        const data = localStorage?.getItem("admin");
        if (data) {
          const localdata = JSON.parse(data);
          const conlang = localdata?.invice
            ? JSON.parse(localdata.invice)
            : null;
          const initialFinallang = conlang?.languges?.Languges || [];

          setFinallang(initialFinallang);
        }
      } catch (error) {
        console.error("Error parsing JSON from localStorage", error);
        setFinallang([]); // Set to an empty array or handle the error as needed
      }
    }, 300);

    return () => {
      clearTimeout(interval);
    };
  }, [locale]); // Only runs once on component mount

  const delete_event_gallery = (item) => {
    const deleted_files = item.event_media.map((li) => {
      return li.media_name?.replaceAll(" ", "");
    });
    delete_event_gallery_api({
      event_id: item.id,
      deleted_files,
      event_title: item?.title,
    })
      .then((res) => {
        if (res.data.status == 1) {
          OpenNotification("success", "Deleted successfully!");
          setevent_arr(
            event_arr.filter((li) => {
              return li.id != item.id;
            })
          );
          settotal(total - 1);
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured!");
      });
  };
  const update_event_status = (item) => {
    update_gallery_event_status({
      eventGalleryId: item?.id,
      newStatus: item?.status == 0 ? 1 : 0,
    })
      .then((res) => {
        get_event_gallery();
      })
      .catch((err) => {
        console.error(err);
      });
  };
  const [dialogIsOpenlight, setIsOpenlight] = useState(false);

  const openDialog = () => {
    setIsOpenlight(true);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpenlight(false);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpenlight(false);
  };
  const [current_id, setcurrent_id] = useState(0);

  const [lightboxdata, setlightboxdatadummy] = useState([]);
  // const lightboxdata = event_arr?.filter((item) => {
  //   return item?.id == current_id;
  // });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const lightbox_img =
    BASE_URL +
    IMG_PREFIX +
    db_name +
    "/Website/Events/" +
    lightboxdata[0]?.id +
    "_" +
    lightboxdata[0]?.title?.replaceAll(/\s+/g, "") +
    "/" +
    lightboxdata[0]?.event_media?.[currentImageIndex]?.media_name.replaceAll(
      " ",
      ""
    );
  const handleNext = () => {
    if (lightboxdata[0]?.event_media?.length - 1 == currentImageIndex) {
      return;
    }
    setCurrentImageIndex((prevIndex) => prevIndex + 1);
  };

  // Handle previous image
  const handlePrev = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? lightboxdata[0]?.event_media?.length - 1 : prevIndex - 1
    );
  };
  function removeMediaById(eventData, mediaId) {
    return {
      ...eventData,
      event_media: eventData.event_media.filter(
        (media) => media.id !== mediaId
      ),
    };
  }
  function removeMediaByEventId(eventList, eventId, mediaId) {
    return eventList.map((event) => {
      if (event.id === eventId) {
        return {
          ...event,
          event_media: event.event_media.filter(
            (media) => media.id !== mediaId
          ),
          total_media: (event.event_media.length - 1).toString(), // Update total_media count
        };
      }
      return event;
    });
  }

  const handleDelete = () => {
    Openconfirm_dialog("Alert", "Do you want to Delete this Image", () => {
      const params = {
        event_id: lightboxdata[0]?.id,
        media_id: lightboxdata[0]?.event_media?.[currentImageIndex]?.id,
        media_name: lightboxdata[0]?.event_media?.[
          currentImageIndex
        ]?.media_name.replaceAll(" ", ""),
        title: lightboxdata[0]?.title?.replaceAll(/\s+/g, ""),
      };
      delete_event_media(params)
        .then((res) => {
          if (res) {
            OpenNotification("success", "Delete Successfully");
            const updatedData = removeMediaById(
              lightboxdata[0],
              lightboxdata[0]?.event_media?.[currentImageIndex]?.id
            );

            // Ensure at least one image remains
            if (updatedData.event_media.length === 0) {
              setlightboxdatadummy([{ ...updatedData }]);
              setCurrentImageIndex(0); // Reset index since no images are left
              return;
            }

            // Adjust index if deleting the last image
            const newIndex =
              currentImageIndex >= updatedData.event_media.length
                ? updatedData.event_media.length - 1
                : currentImageIndex;

            setlightboxdatadummy([{ ...updatedData }]);
            setCurrentImageIndex(newIndex);
            const updatedEventList = removeMediaByEventId(
              event_arr,
              lightboxdata[0]?.id,
              lightboxdata[0]?.event_media?.[currentImageIndex]?.id
            );
            setevent_arr(updatedEventList);
            console.log(updatedEventList);
          }
        })
        .catch((err) => {
          console.error(err);
        });
    });

    // OpenNotification("danger", "Enter correct amount to be paid!");

    // Implement image deletion logic here
  };
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  return (
    <>
      <div className="flex flex-col">
        <div className=" flex justify-between pt-2 px-2 bg-white">
          <span style={{ fontSize: "20px", color: "#6E7176" }}>
            {"Records " + (total > 0 ? "(" + total + ")" : "")}
          </span>
          <div>
            <InputGroup className="mb-2">
              <Input
                placeholder="search here"
                className="h-[30px]"
                onChange={(e) => {
                  setfilterData({
                    ...filterData,
                    text: e.target.value.toLowerCase(),
                  });
                }}
              />
              <Button
                className="h-[30px]"
                icon={<HiOutlineSearch className="text-base " />}
              />
              <Button
                className="h-[30px]"
                onClick={() => {
                  setIsOpen(true);
                }}
                icon={<HiOutlinePlus className="text-base " />}
              />
            </InputGroup>
          </div>
        </div>

        <div className="table-wrp block h-[600px] bg-white overflow-auto mx-2 mt-2">
          <table className="w-full">
            {/* <div className="overflow-x-auto table-wrp block h-[600px] bg-white mx-2 mt-2">
          <table className="w-full table-auto border-collapse"> */}
            <thead
              className="  border sticky -top-1 "
              style={{ backgroundColor: "#f9fafb", zIndex: "10" }}
            >
              <tr>
                <th
                  scope="col"
                  className="pl-3 text-[13px]   px-2 py-[9px] text-left"
                >
                  {"#"}
                </th>
                <th
                  scope="col"
                  className="pl-3 text-[13px]   px-2 py-[9px] text-left"
                >
                  {"EVENT"}
                  {/* {t("Table.Company_Reg")} */}
                </th>
                {/* <th
                  scope="col"
                  className="text-[13px]   px-2 py-[5px] text-left"
                >
                  {"DATE"}
                </th>
                <th
                  scope="col"
                  className="text-[13px]   px-2 py-[5px] text-left"
                >
                  {"TIME"}
                </th> */}
                {/* <th
                  scope="col"
                  className="text-[13px]   px-2 py-[5px] text-left"
                >
                  {"DESC"}
                </th> */}
                <th
                  scope="col"
                  className="text-[13px]   px-2 py-[5px] text-left"
                >
                  {"HOST"}
                  {/* {t("Table.Company_Name")} */}
                </th>
                <th scope="col" className="text-[13px]   py-[5px] text-left">
                  {"GUEST"}
                  {/* {t("Table.Company_Name")} */}
                </th>

                <th
                  scope="col"
                  className="text-[13px]   px-2 py-[5px] text-left"
                >
                  {"ACTION"}
                </th>
              </tr>
            </thead>
            <tbody>
              {event_arr?.length > 0 &&
                event_arr?.map((li, index) => {
                  const cover_pic =
                    BASE_URL +
                    IMG_PREFIX +
                    db_name +
                    "/Website/Events/" +
                    li?.id +
                    "_" +
                    li?.title?.replaceAll(/\s+/g, "") +
                    "/" +
                    "100x100_" +
                    li.cover_photo;

                  return (
                    <tr className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100">
                      <td className="pl-3">
                        {get_table_index(pageSize, pageIndex, index)}
                      </td>
                      <td className="pl-3 font-normal text-[13px] px-2 py-[6px] text-left">
                        <div className="flex">
                          <div
                            onClick={() => {
                              if (li?.event_media?.length != 0) {
                                setlightboxdatadummy([li]);
                                openDialog();
                              }
                            }}
                            className="flex justify-center"
                          >
                            <div className="w-[120px]">
                              <img
                                src={cover_pic}
                                alt=""
                                style={{ objectFit: "cover", width: "140px" }}
                              />
                            </div>
                          </div>
                          <div className="mt-3 ml-4 w-[350px]">
                            <span className="mt-3">
                              {/* <DocumentDialog title={li.title} /> */}
                              <span className="mt-3 text-[14px] font-[600]">
                                {li?.title?.length > 100
                                  ? `${li?.title
                                      ?.substring(0, 100)
                                      ?.toLocaleUpperCase()}...`
                                  : li?.title?.toLocaleUpperCase()}
                              </span>
                            </span>
                            <span className="flex items-center">
                              <span>
                                <MdOutlineLocationOn className=" text-green-500" />
                              </span>
                              <span className="text-xs text-[12px]">
                                {li.location}
                              </span>
                            </span>
                            <span className="flex items-center">
                              <p className="mb-1">{li.desc}</p>
                            </span>
                          </div>
                        </div>
                      </td>
                      {/* <td className="font-normal text-[13px] px-2 py-[6px] text-left w-[350px]">
                        <DocumentDialog title={li.desc} />
                      </td> */}
                      {/* <td className="font-normal text-[13px] px-2 py-[6px] text-left">
                        <DocumentDialog
                          title={getFormattedDate(new Date(li.event_date))}
                        />
                      </td>
                      <td className="font-normal text-[13px] px-2 py-[6px] text-left">
                        <DocumentDialog title={li.event_time} />
                      </td> */}
                      <td className="font-normal text-[13px] px-2 py-[6px] text-left w-[250px] whitespace-nowrap">
                        <p className="mb-1 font-semibold whitespace-nowrap">
                          {li.host_name}
                        </p>
                        <p className="flex items-center gap-2 whitespace-nowrap">
                          {getFormattedDate(new Date(li.event_date))} |{" "}
                          {li.event_time}
                        </p>
                      </td>

                      <td className="font-normal text-[13px] px-2 py-[6px] text-left">
                        {/* <DocumentDialog title={li.total_participants} /> */}
                        <span>{li.total_participants}</span>
                      </td>
                      {/* <td className="font-normal text-[13px] px-2 py-[6px] text-left w-[350px]">
                        <DocumentDialog title={li.desc} />
                      </td> */}
                      <td
                        className="font-normal px-2 py-[6px] text-left pb-0"
                        // style={{ display: "flex", height: "100%" }}
                      >
                        <div className="flex items-center">
                          {check_permission(permissions, EDIT) && (
                            <Tooltip title={"Edit"}>
                              <span
                                className={`cursor-pointer  hover:text-blue-500 border p-[1px]`}
                              >
                                <HiOutlinePencilAlt
                                  className="text-lg"
                                  onClick={() => {
                                    setupd_data([]);
                                    const time_event = li.event_time.split(":");
                                    setTimeout(() => {
                                      setupd_data([
                                        {
                                          ...li,
                                          event_date: new Date(
                                            new Date(
                                              subtract_days(li.event_date, 1)
                                            ).setHours(0, 0, 0, 0)
                                          ),
                                          event_time: new Date(
                                            new Date().setHours(
                                              time_event[0],
                                              time_event[1],
                                              0
                                            )
                                          ).toString(),
                                        },
                                      ]);
                                      setIsOpen(true);
                                    }, 5);
                                  }}
                                />
                              </span>
                            </Tooltip>
                          )}
                          {check_permission(permissions, ACTIVE_INACTIVE) && (
                            <Tooltip
                              title={li?.status == 0 ? "Active" : "Inactive"}
                            >
                              <span
                                className={`ml-1 cursor-pointer  hover:text-blue-500 border p-[1px]`}
                              >
                                {li?.status == 0 ? (
                                  <HiOutlineEyeOff
                                    className="text-lg"
                                    onClick={() => {
                                      update_event_status(li);
                                    }}
                                  />
                                ) : (
                                  <HiOutlineEye
                                    className="text-lg"
                                    onClick={() => {
                                      update_event_status(li);
                                    }}
                                  />
                                )}
                              </span>
                            </Tooltip>
                          )}
                          {check_permission(permissions, DELETE) && (
                            <Tooltip title={"Delete"}>
                              <span
                                className={`ml-1 cursor-pointer  hover:text-red-500 border p-[1px]`}
                              >
                                <HiOutlineTrash
                                  className="text-lg"
                                  onClick={() => {
                                    Openconfirm_dialog(
                                      "Delete",
                                      "Do you want to delete this event?",
                                      () => {
                                        delete_event_gallery(li);
                                      }
                                    );
                                  }}
                                />
                              </span>
                            </Tooltip>
                          )}
                          {check_permission(permissions, EDIT) && (
                            <Tooltip title={"Upload"}>
                              <span
                                className={`ml-1 cursor-pointer  hover:text-blue-500 border p-[1px]`}
                              >
                                <HiOutlineUpload
                                  className="text-lg"
                                  onClick={() => {
                                    setupd_data([]);
                                    const time_event = li.event_time.split(":");
                                    setTimeout(() => {
                                      setupd_data([
                                        {
                                          ...li,
                                          event_date: new Date(li.event_date),
                                          event_time: new Date(
                                            new Date().setHours(
                                              time_event[0],
                                              time_event[1],
                                              0
                                            )
                                          ).toString(),
                                        },
                                      ]);
                                      setIsOpen(true);
                                      setmedia_dialog(true);
                                    }, 5);
                                  }}
                                />
                              </span>
                            </Tooltip>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
        <Dialog
          isOpen={dialogIsOpenlight}
          bodyOpenClassName="overflow-hidden"
          onClose={onDialogClose}
          onRequestClose={onDialogClose}
          closable={false}
          width={700}
        >
          {/* Title with Close Button */}
          <div className="flex items-center  border-b justify-between mb-4 ">
            <h3 className="text-center flex-1 pb-2">
              {lightboxdata[0]?.title}
            </h3>

            {/* Close Button */}
            {/* <button
              className="p-1 bg-gray-700 text-white rounded-full shadow-md hover:bg-gray-900"
              onClick={onDialogClose}
            >
              <FaTimes size={10} />
            </button> */}
            <ImCross
              className="cursor-pointer"
              size={10}
              onClick={onDialogClose}
            />
          </div>

          {/* Image with Navigation and Delete */}
          <div className="relative flex items-center justify-center">
            {/* Left Arrow */}
            {lightboxdata.length > 0 && (
              <button
                className="absolute left-0 p-2 bg-gray-700 text-white  hover:bg-gray-900"
                onClick={handlePrev}
              >
                &#10094;
              </button>
            )}

            {/* Image */}
            <img
              src={lightbox_img}
              className="h-[400px] w-[100%] object-cover"
            />

            {/* Delete Button (Top Right Corner of Image) */}
            <button
              className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-full shadow-md hover:bg-red-800"
              onClick={handleDelete}
            >
              <FaTrash size={15} />
            </button>

            {/* Right Arrow */}
            {lightboxdata.length > 0 && (
              <button
                className="absolute right-0 p-2 bg-gray-700 text-white  hover:bg-gray-900"
                onClick={handleNext}
              >
                {/* <FaChevronRight size={24} />
                 */}
                &#10095;
              </button>
            )}
          </div>
        </Dialog>
        <div className="w-full flex items-center justify-between pt-2 px-2">
          <Pagination
            total={total}
            pageSize={pageSize}
            onChange={(e) => {
              setpageIndex(e);
            }}
          />
          <div style={{ maxWidth: 120 }}>
            <Select
              size="sm"
              isSearchable={false}
              options={page_options}
              menuPlacement="top"
              onChange={(selected) => setpageSize(selected.value)}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default GalleryTable;
