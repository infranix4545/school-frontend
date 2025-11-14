// import { RichTextEditor } from "components/shared";
// import {
//   Avatar,
//   Button,
//   Dialog,
//   FormContainer,
//   FormItem,
//   Input,
//   Select,
//   Upload,
// } from "components/ui";
// import { BASE_URL, BASE_USED_URL } from "constants/api.constant";
// import React, { useEffect, useState } from "react";
// import {
//   get_desg_api,
//   get_school_contact_options_api,
//   insert_management_message_api,
//   insert_school_contacts,
// } from "services/SchoolService";
// import Img_cropper from "utilities/Img_cropper";

// import { components } from "react-select";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import OpenNotification from "utilities/ToastNotification";
// import { IoMdPersonAdd } from "react-icons/io";
// import { getKeyData, updateKeyData } from "constants/app.constant";
// const { Control } = components;

// const Faculty_form = ({ setsubmit_func, db_name }) => {
//   const [coverImg, setcoverImg] = useState("");
//   const [selected_img, setselected_img] = useState("");
//   const [isOpen, setisOpen] = useState(false);
//   const [crop_func, setcrop_func] = useState(() => () => { });

//   const [fac_msg_obj, setfac_msg_obj] = useState({});
//   const [fac_msg_arr, setfac_msg_arr] = useState([]);
//   const [contact_options, setcontact_options] = useState([]);

//   const upd_fac_msg_arr = (ind, key, value) => {
//     setfac_msg_arr((prev) =>
//       prev.map((el, index) => (index === ind ? { ...el, [key]: value } : el))
//     );
//   };

//   const add_more_item = (id, fac_name) => {
//     setfac_msg_arr([
//       {
//         fac_id: id,
//         fac_name: fac_name,
//         message: "",
//         id: 0,
//       },
//       // ...fac_msg_arr
//     ]);
//   };

//   // const get_school_contact_options = () => {
//   //   get_school_contact_options_api()
//   //     .then((res) => {
//   //       setcontact_options(
//   //         res.data.map((el) => {
//   //           return {
//   //             ...el,
//   //             label: el.name,
//   //             value: el.id,
//   //           };
//   //         })
//   //       );
//   //       setfac_msg_arr([res.data[0]]);
//   //     })
//   //     .catch((err) => {
//   //       console.log({ err });
//   //     });
//   // };
//   const get_school_contact_options = () => {
//     get_school_contact_options_api()
//       .then((res) => {
//         const options = res.data.map((el) => ({
//           ...el,
//           label: el.name,
//           value: el.id,
//         }));

//         setcontact_options(options);

//         // Preserve the user selection
//         setfac_msg_arr((prev) => {
//           const selected = prev.length > 0 ? prev[0] : options[0];
//           return selected ? [selected] : [options[0]];
//         });
//       })
//       .catch((err) => {
//         console.log({ err });
//       });
//   };

//   // useEffect(get_school_contact_options, []);
//   useEffect(() => {
//     get_school_contact_options();
//   }, []); // Runs only when `fac_msg_arr` changes

//   console.log("fac_msg_arr", fac_msg_arr);
//   const submit_values = (del) => {

//     insert_management_message_api(
//       del
//         ? { id: fac_msg_arr[0]?.id, message: null }
//         : { id: fac_msg_arr[0]?.id, message: fac_msg_arr[0]?.message }
//     )
//       .then((res) => {
//         OpenNotification("success", "Successfully updated message!");
//       })
//       .catch((err) => {
//         console.log({ err });
//       });
//   };

//   const delete_message = () => {
//     Openconfirm_dialog("Delete!", "Do you want to delete this message?", () => {
//       submit_values("del");
//       OpenNotification("success", "Successfully deleted message!");
//     });
//   };

//   useEffect(() => {
//     setsubmit_func(() => () => {
//       submit_values();
//     });
//   }, [fac_msg_arr[0]?.id, fac_msg_arr[0]?.message]);

//   const CustomSelectOption = ({ innerProps, label, data, isSelected }) => {
//     return (
//       <div
//         className={`flex items-center justify-between p-2 ${isSelected
//           ? "bg-gray-100 dark:bg-gray-500"
//           : "hover:bg-gray-50 dark:hover:bg-gray-600"
//           }`}
//         {...innerProps}
//       >
//         <div className="flex items-center flex-wrap leading-5">
//           <b className="ml-2 rtl:mr-2 w-full">{data.name}</b>
//           <span className="ml-2 rtl:mr-2 w-full text-xs">{data.type}</span>
//         </div>
//         {/* {isSelected && <HiCheck className="text-emerald-500 text-xl" />} */}
//       </div>
//     );
//   };

//   const CustomControl = ({ children, ...props }) => {
//     const selected = props.getValue()[0];
//     return <Control {...props}>{children}</Control>;
//   };
//   const [dialogIsOpen, setIsOpen] = useState(false);

//   const openDialog = () => {
//     setIsOpen(true);
//   };

//   const onDialogClose = (e) => {
//     console.log("onDialogClose", e);
//     setIsOpen(false);
//   };

//   const onDialogOk = (e) => {
//     console.log("onDialogOk", e);
//     add_contact();
//     // setIsOpen(false);
//   };
//   const get_desgination = () => {
//     const param = {
//       session_data: {
//         db_name: db_name,
//         session_year: "2024-25",
//       },
//       desig_type: [3],
//     };
//     get_desg_api(param)
//       .then((res) => {
//         const formatted_data = res.data.map((item) => {
//           return {
//             label: item?.designation?.toLocaleUpperCase(),
//             value: item?.id,
//           };
//         });
//         setdesgination(formatted_data);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };
//   useEffect(() => {
//     // get_desgination();
//   }, []);
//   const [type, settype] = useState([]);
//   const [name, setname] = useState("");
//   const [email, setemail] = useState("");
//   const [phone, setphone] = useState("");
//   const [qualification, setqualification] = useState("");
//   const [image, setimage] = useState([]);
//   const [avatarImg, setAvatarImg] = useState(null);

//   const onFileUpload = (files) => {
//     if (files.length > 0) {
//       const file = files[0];
//       const reader = new FileReader();

//       reader.onloadend = () => {
//         const base64String = reader.result; // Get the base64 string
//         setAvatarImg({
//           img_src: base64String,
//           img_name: `${file.name?.replaceAll(" ", "").split(".")[0]}.png`,
//         });
//       };

//       reader.readAsDataURL(file); // Read file as data URL
//     }
//   };

//   const add_contact = () => {
//     const params = {
//       type: type?.value,
//       name,
//       email,
//       phone,
//       qualification,
//       profile_pic: avatarImg,
//     };
//     insert_school_contacts(params)
//       .then((res) => {
//         if (res) {
//           onDialogClose();
//           setname("");
//           setemail("");
//           setphone("");
//           setqualification("");
//           setAvatarImg();
//           get_school_contact_options();
//           OpenNotification("success", "Success");
//         }
//       })
//       .catch((err) => {
//         console.error("err", err);
//       });
//   };
//   // const get_pickups = (flag) => {
//   //   get_desg_api()
//   //     .then((res) => {
//   //       const prefix_update = {
//   //         dg: res.data,
//   //       };
//   //       updateKeyData(prefix_update);
//   //     })
//   //     .catch((err) => {
//   //       console.log(err);
//   //     });
//   // };
//   // useEffect(get_pickups, []);
//   const [designation, setdesgination] = useState([]);

//   useEffect(() => {
//     const cachedData = getKeyData("dg");

//     if (cachedData && cachedData.length > 0) {
//       // ✅ Use cached data
//       setdesgination(cachedData.filter((item) => item?.desig_type == 3));
//     } else {
//       // ✅ Call API if no cached data
//       get_desg_api()
//         .then((res) => {
//           setdesgination(res.data.filter((item) => item?.desig_type == 3));
//           updateKeyData({ dg: res.data }); // cache it
//         })
//         .catch((err) => console.log(err));
//     }
//   }, []);

//   return (
//     <>
//       <div className="gap-3" style={{ display: "flex", alignItems: "center" }}>
//         <Select
//           placeholder="Select faculty member"
//           options={contact_options}
//           components={{
//             Option: CustomSelectOption,
//             Control: CustomControl,
//           }}
//           onChange={(e) => {
//             setfac_msg_arr([e]);
//           }}
//           value={contact_options?.filter(
//             (item) => item?.id == fac_msg_arr[0]?.id
//           )}
//           styles={{ container: (base) => ({ ...base, flex: 1 }) }} // Make Select take remaining space
//         />
//         <Button
//           onClick={() => openDialog()}
//           className="mr-2 h-[40px]"
//           icon={<IoMdPersonAdd />}
//         >
//           <span>Add</span>
//         </Button>
//       </div>
//       {fac_msg_arr?.length > 0 &&
//         fac_msg_arr.map((el, index) => {
//           return (
//             <div key={index} className="w-full relative mt-2">
//               <div
//                 className=" h-[410px]"
//                 style={{
//                   width: "100%",
//                   border: "2px dashed #c9c9c9",
//                   padding: "10px 5px 0px 5px",
//                   borderRadius: "8px",
//                 }}
//               >
//                 <FormContainer className="w-full flex items-center px-2 gap-3 border-b pb-2">
//                   <img
//                     src={
//                       BASE_USED_URL +
//                       "files/Schools/" +
//                       db_name +
//                       "/" +
//                       el?.profile +
//                       "?=" +
//                       new Date()
//                     }
//                     className="h-16 w-16 rounded-full object-cover"
//                   />

//                   <div className="flex flex-col justify-start">
//                     <b>{el.name}</b>
//                     <span>{el.type}</span>
//                   </div>
//                 </FormContainer>
//                 <FormContainer className="w-full px-2 pt-2">
//                   <FormItem label={"Message from " + el.type}>
//                     <RichTextEditor
//                       className="bg-white h-[220px]"
//                       onChange={(e) => {
//                         upd_fac_msg_arr(index, "message", e);
//                       }}
//                       value={el.message}
//                     />
//                   </FormItem>
//                 </FormContainer>
//               </div>
//               <div
//                 onClick={delete_message}
//                 className="bg-white rounded border-2 hover:bg-black hover:text-white cursor-pointer px-2 py-1 text-xs font-bold absolute right-3 top-3"
//               >
//                 DELETE
//               </div>
//             </div>
//           );
//         })}

//       {selected_img && (
//         <Img_cropper
//           cropped_img_height={230}
//           cropped_img_width={400}
//           isOpen={isOpen}
//           setIsOpen={setisOpen}
//           src={selected_img}
//           setCropped_img={(val) => {
//             crop_func(val);
//           }}
//           aspect={16 / 9}
//         />
//       )}
//       <Dialog
//         isOpen={dialogIsOpen}
//         onClose={onDialogClose}
//         onRequestClose={onDialogClose}
//         width={700}
//       >
//         <h5 className="mb-1">Add Contact Person</h5>
//         <div style={{ display: "flex" }}>
//           <div
//             style={{ flexBasis: "70%", marginRight: "10px", marginTop: "10px" }}
//           >
//             <div>
//               <Select
//                 onChange={(e) => {
//                   settype(e);
//                 }}
//                 options={designation}
//                 placeholder="Select faculty member"
//               />
//             </div>
//             <div className="grid grid-cols-2 gap-2 my-5">
//               <div className="col-span-1">
//                 <Input
//                   onChange={(e) => {
//                     setname(e.target.value);
//                   }}
//                   placeholder="Name"
//                 />
//               </div>
//               <div className="col-span-1">
//                 <Input
//                   onChange={(e) => {
//                     setphone(e.target.value);
//                   }}
//                   placeholder="Phone"
//                 />
//               </div>
//             </div>
//             <div className="grid grid-cols-2 gap-2 my-5">
//               <div className="col-span-1">
//                 <Input
//                   onChange={(e) => {
//                     setemail(e.target.value);
//                   }}
//                   placeholder="Email"
//                 />
//               </div>
//               <div className="col-span-1">
//                 <Input
//                   onChange={(e) => {
//                     setqualification(e.target.value);
//                   }}
//                   placeholder="Qualification"
//                 />
//               </div>
//             </div>
//           </div>
//           <div
//             style={{
//               flexBasis: "30%",
//               display: "flex",
//               flex: 1,
//               justifyContent: "center",
//               alignItems: "center",
//             }}
//           >
//             <Upload
//               className="cursor-pointer"
//               showList={false}
//               uploadLimit={1}
//               onChange={onFileUpload}
//             >
//               <Avatar
//                 size={90}
//                 className="mr-4 mt-10 "
//                 src={avatarImg?.img_src}
//               />
//             </Upload>
//           </div>
//         </div>
//         <div className="text-right mt-6">
//           <Button
//             className="ltr:mr-2 rtl:ml-2"
//             variant="plain"
//             onClick={onDialogClose}
//           >
//             Cancel
//           </Button>
//           <Button variant="solid" onClick={onDialogOk}>
//             Okay
//           </Button>
//         </div>
//       </Dialog>
//     </>
//   );
// };

// export default Faculty_form;


import { RichTextEditor } from "components/shared";
import {
  Avatar,
  Button,
  Dialog,
  FormContainer,
  FormItem,
  Input,
  Select,
  Upload,
} from "components/ui";
import { BASE_USED_URL } from "constants/api.constant";
import React, { useEffect, useState } from "react";
import {
  get_desg_api,
  get_school_contact_options_api,
  insert_management_message_api,
  insert_school_contacts,
  delete_mng_msg_api
} from "services/SchoolService";
import Img_cropper from "utilities/Img_cropper";
import { components } from "react-select";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import OpenNotification from "utilities/ToastNotification";
import { IoMdPersonAdd } from "react-icons/io";
import { getKeyData, updateKeyData } from "constants/app.constant";

const { Control } = components;

const Faculty_form = ({ setsubmit_func, db_name }) => {
  const [fac_msg_arr, setfac_msg_arr] = useState([]);
  const [contact_options, setcontact_options] = useState([]);
  const [dialogIsOpen, setDialogIsOpen] = useState(false);
  const [avatarImg, setAvatarImg] = useState(null);
  const [type, settype] = useState([]);
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [phone, setphone] = useState("");
  const [qualification, setqualification] = useState([]);
  const [designation, setdesgination] = useState([]);

  // --- Update message in state ---
  const upd_fac_msg_arr = (index, key, value) => {
    setfac_msg_arr((prev) =>
      prev.map((el, i) => (i === index ? { ...el, [key]: value } : el))
    );
  };

  // --- Add new contact message ---
  const add_more_item = (id, fac_name) => {
    setfac_msg_arr([{ fac_id: id, fac_name, message: "", id: 0 }]);
  };

  // --- Fetch school contacts ---
  const get_school_contact_options = () => {
    get_school_contact_options_api()
      .then((res) => {
        const options = res.data.map((el) => ({
          label: el.name,
          value: el.id,
          ...el,
        }));
        setcontact_options(options);
        // Select first item by default
        setfac_msg_arr([options[0]]);
      })
      .catch((err) => console.log(err));
  };


  useEffect(() => {
    get_school_contact_options();
  }, []);


  const submit_values = (del) => {

    insert_management_message_api(
      del
        ? { id: fac_msg_arr[0]?.id, message: null }
        : { id: fac_msg_arr[0]?.id, message: fac_msg_arr[0]?.message }
    )
      .then((res) => {
        OpenNotification("success", "Successfully updated message!");
      })
      .catch((err) => {
        console.log({ err });
      });
  };





  // const delete_message = () => {
  //   Openconfirm_dialog("Delete!", "Do you want to delete this message?", () => {
  //     submit_values("del");
  //     OpenNotification("success", "Successfully deleted message!");
  //   });
  // };


  const delete_message = (index) => {
    const fac_id = fac_msg_arr[index]?.id;

    if (!fac_id) {
      OpenNotification("warning", "No message found to delete!");
      return;
    }

    Openconfirm_dialog("Delete!", "Do you want to delete this message?", async () => {
      try {
        // Instantly remove from UI for better UX
        setfac_msg_arr((prev) => prev.filter((_, i) => i !== index));

        // Delete from backend
        await delete_mng_msg_api({ id: fac_id });
        OpenNotification("success", "Message deleted successfully!");

        //  Fetch latest contacts again
        const res = await get_school_contact_options_api();
        const options = res.data.map((el) => ({
          label: el.name,
          value: el.id,
          ...el,
        }));

        // Update both relevant states — ensures UI refreshes
        setcontact_options(options);
        setfac_msg_arr([options[0]]);
      } catch (err) {
        console.error(err);
        OpenNotification("danger", "Failed to delete message!");
      }
    });
  };



  useEffect(() => {
    setsubmit_func(() => () => submit_values());
  }, [fac_msg_arr]);

  // --- react-select custom components ---
  const CustomSelectOption = ({ innerProps, label, data, isSelected }) => (
    <div
      {...innerProps}
      className={`flex items-center justify-between p-2 ${isSelected ? "bg-gray-100" : "hover:bg-gray-50"
        }`}
    >
      <div className="flex flex-col w-full">
        <b>{data.name}</b>
        <span className="text-xs">{data.type}</span>
      </div>
    </div>
  );

  const CustomControl = ({ children, ...props }) => <Control {...props}>{children}</Control>;

  // --- File upload ---
  const onFileUpload = (files) => {
    if (!files.length) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      setAvatarImg({ img_src: base64String, img_name: files[0].name });
    };
    reader.readAsDataURL(files[0]);
  };

  // --- Add new contact ---
  const add_contact = () => {
    const params = { type: type.value, name, email, phone, qualification, profile_pic: avatarImg };
    insert_school_contacts(params)
      .then(() => {
        setDialogIsOpen(false);
        setname(""); setemail(""); setphone(""); setqualification(""); setAvatarImg(null);
        get_school_contact_options();
        OpenNotification("success", "Contact added successfully!");
      })
      .catch((err) => console.error(err));
  };

  // Fetch designation (cached)
  useEffect(() => {
    const cached = getKeyData("dg");
    if (cached?.length) {
      setdesgination(cached.filter((d) => d?.desig_type === 3));

    } else {
      get_desg_api({ session_data: { db_name, session_year: "2024-25" }, desig_type: [3] })
        .then((res) => {
          setdesgination(res.data.filter((d) => d?.desig_type === 3));
          updateKeyData({ dg: res.data });
        })
        .catch((err) => console.log(err));
    }
  }, [db_name]);



  return (
    <>
      {/* Select + Add */}
      <div className="flex gap-3 items-center">
        <Select
          placeholder="Select faculty member"
          options={contact_options}
          value={fac_msg_arr?.[0] || null}
          onChange={(e) => setfac_msg_arr([e])}
          components={{ Option: CustomSelectOption, Control: CustomControl }}
          styles={{ container: (base) => ({ ...base, flex: 1 }) }}
        />
        <Button onClick={() => setDialogIsOpen(true)} icon={<IoMdPersonAdd />} className="h-[40px]">
          Add
        </Button>
      </div>

      {/* Messages */}

      {fac_msg_arr?.map((el, index) => (
        <div key={index} className="w-full mt-2 relative">
          <div className="h-[410px] w-full border-2 border-dashed rounded-md p-2">
            <FormContainer className="flex items-center gap-3 border-b pb-2 px-2">
              <img
                src={
                  BASE_USED_URL +
                  `files/Schools/${db_name}/${el?.profile || ""}?=${new Date().getTime()}`
                }
                className="h-16 w-16 rounded-full object-cover"
              />
              <div className="flex flex-col">
                <b>{el?.name}</b>
                <span>{el?.type}</span>
              </div>
            </FormContainer>
            <FormContainer className="px-2 pt-2">
              <FormItem label={`Message from ${el?.type || ''}`}>
                <RichTextEditor
                  className="bg-white h-[220px]"
                  value={el?.message}
                  onChange={(e) => upd_fac_msg_arr(index, "message", e)}
                />
              </FormItem>
            </FormContainer>
          </div>
          {/* <div
            onClick={() => delete_message(index)}
            className="absolute right-3 top-3 cursor-pointer px-2 py-1 text-xs font-bold rounded border-2 hover:bg-black hover:text-white"
          >
            DELETE
          </div>
         */}
          <div
            onClick={() => delete_message(index)}
            className="absolute right-3 top-3 cursor-pointer px-2 py-1 text-xs font-bold rounded border-2 hover:bg-black hover:text-white"
          >
            DELETE
          </div>

        </div>
      ))}

      {/* Image cropper */}
      <Img_cropper
        isOpen={false}
        setIsOpen={() => { }}
        cropped_img_height={230}
        cropped_img_width={400}
        src={null}
        setCropped_img={() => { }}
        aspect={16 / 9}
      />

      {/* Add Contact Dialog */}
      <Dialog isOpen={dialogIsOpen} onClose={() => setDialogIsOpen(false)} width={700}>
        <h5 className="mb-1">Add Contact Person</h5>
        <div className="flex mt-2">
          <div className="flex-1 mr-2">
            <Select
              placeholder="Select faculty member"
              options={designation.map((d) => ({ label: d.designation, value: d.id }))}
              value={type || null}
              onChange={settype}
            />
            <div className="grid grid-cols-2 gap-2 my-5">
              <Input placeholder="Name" value={name} onChange={(e) => setname(e.target.value)} />
              <Input placeholder="Phone" value={phone} onChange={(e) => setphone(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-2 my-5">
              <Input placeholder="Email" value={email} onChange={(e) => setemail(e.target.value)} />
              <Input
                placeholder="Qualification"
                value={qualification}
                onChange={(e) => setqualification(e.target.value)}
              />
            </div>
          </div>
          <div className="flex-1 flex justify-center items-center">
            <Upload showList={false} uploadLimit={1} onChange={onFileUpload}>
              <Avatar size={90} src={avatarImg?.img_src} className="mt-10" />
            </Upload>
          </div>
        </div>
        <div className="text-right mt-6">
          <Button variant="plain" className="mr-2" onClick={() => setDialogIsOpen(false)}>
            Cancel
          </Button>
          <Button variant="solid" onClick={add_contact}>
            Okay
          </Button>
        </div>
      </Dialog>
    </>
  );
};

export default Faculty_form;