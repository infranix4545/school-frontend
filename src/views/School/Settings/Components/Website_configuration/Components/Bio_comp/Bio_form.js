// import { RichTextEditor } from "components/shared";
// import { FormContainer, FormItem, Input } from "components/ui";
// import Compressor from "compressorjs";
// import { BASE_URL } from "constants/api.constant";
// import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import React, { useEffect, useState } from "react";
// import { FcImageFile } from "react-icons/fc";
// import {
//   get_school_bio_api,
//   insert_school_bio_api,
// } from "services/SchoolService";
// import Img_cropper from "utilities/Img_cropper";
// import { convert_into_base64 } from "utilities/Rename_file";
// import OpenNotification from "utilities/ToastNotification";
// import Image_Form from "views/School/School_registration/Components/Basic_Info_Form/Image_Form";

// const Bio_form = ({ setsubmit_func, db_name }) => {
//   const [bio_img, setbio_img] = useState("");
//   const [school_bio, setschool_bio] = useState("");
//   const [image_name, setimage_name] = useState("");
//   const [selected_img, setselected_img] = useState("");
//   const [isOpen, setisOpen] = useState(false);
//   const [crop_func, setcrop_func] = useState(() => () => { });
//   const base64exists = bio_img.includes("base64");

//   const resize_and_store = (val) => {
//     // Extract the mime type from the Base64 string
//     const mimeType = val.split(";")[0].split(":")[1];

//     // Convert Base64 to binary
//     const binaryString = atob(val.split(",")[1]);

//     // Create Uint8Array from binary string
//     const uint8Array = new Uint8Array(binaryString.length);
//     for (let i = 0; i < binaryString.length; i++) {
//       uint8Array[i] = binaryString.charCodeAt(i);
//     }

//     // Create a Blob from the Uint8Array
//     const blob = new Blob([uint8Array], { type: mimeType });

//     // Create a File object from the Blob
//     const file = new File([blob], "filename.png", { type: mimeType });
//     new Compressor(file, {
//       quality: 0.9,
//       success: (compressedResult) => {
//         convert_into_base64(compressedResult, (base64img) => {
//           setbio_img(base64img);
//         });
//       },
//     });
//   };

//   const get_school_bio = () => {
//     get_school_bio_api()
//       .then((res) => {
//         setschool_bio(res.data.school_bio_resp[0]?.desc);
//         setimage_name(res.data.school_bio_resp[0]?.bio_img);
//       })
//       .catch((err) => {
//         console.log({ err });
//       });
//   };

//   const submit_values = () => {
//     if (school_bio?.length > 2000) {
//       OpenNotification(
//         "warning",
//         "Description cannot exceed 2000 characters."
//       );
//       return
//     }
//     insert_school_bio_api({ school_bio, bio_img, image_name })
//       .then((res) => {
//         if (res.data.status == 1) {
//           OpenNotification("success", "School bio updated successfully!");
//         }
//       })
//       .catch((err) => {
//         console.log({ err });
//         OpenNotification("danger", "Some error occurred");
//       });
//   };

//   useEffect(() => {
//     setsubmit_func(() => () => {
//       submit_values();
//     });
//   }, [school_bio, bio_img]);

//   useEffect(get_school_bio, []);
//   return (
//     <>
//       <div className="w-full mt-2 h-[500px]">
//         <div
//           className="bg-white h-[500px]"
//           style={{
//             width: "100%",
//             padding: "15px 5px 0px 5px",
//             borderRadius: "8px",
//             display: "flex",
//             gap: "2",
//           }}
//         >
//           <FormContainer className="w-[80%] px-2">
//             <FormItem label="">
//               <RichTextEditor
//                 className="h-[380px]"
//                 style={{ backgroundColor: "white" }}
//                 // onChange={(e) => {
//                 //   setschool_bio(e);
//                 // }}
//                 onChange={(e) => {

//                   setschool_bio(e);

//                 }}
//                 value={school_bio}
//               />
//             </FormItem>
//           </FormContainer>
//           <FormContainer className="w-[25%] px-2">
//             <FormItem label="">
//               <Image_Form
//                 height="250px"
//                 width="280px"
//                 Img={
//                   base64exists
//                     ? bio_img
//                     : image_name
//                       ? BASE_URL + "files/Schools/" + db_name + "/" + image_name
//                       : null
//                 }
//                 setImg={(val) => {
//                   setcrop_func(() => (val) => {
//                     resize_and_store(val);
//                   });
//                   setisOpen(true);
//                   setselected_img(val);
//                 }}
//                 contain={"object-cover"}
//                 no_form_value={true}
//                 no_resize={true}
//                 Icon={<FcImageFile />}
//               />
//             </FormItem>
//           </FormContainer>
//         </div>
//       </div>
//       {selected_img && (
//         <Img_cropper
//           cropped_img_height={220}
//           cropped_img_width={220}
//           isOpen={isOpen}
//           setIsOpen={setisOpen}
//           src={selected_img}
//           setCropped_img={(val) => {
//             crop_func(val);
//           }}
//           aspect={1 / 1}
//         />
//       )}
//     </>
//   );
// };

// export default Bio_form;

import { RichTextEditor } from "components/shared";
import { FormContainer, FormItem, Input } from "components/ui";
import Compressor from "compressorjs";
import { BASE_URL } from "constants/api.constant";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import React, { useEffect, useState } from "react";
import { FcImageFile } from "react-icons/fc";
import {
  get_school_bio_api,
  insert_school_bio_api,
} from "services/SchoolService";
import Img_cropper from "utilities/Img_cropper";
import { convert_into_base64 } from "utilities/Rename_file";
import OpenNotification from "utilities/ToastNotification";
import Image_Form from "views/School/School_registration/Components/Basic_Info_Form/Image_Form";

const Bio_form = ({ setsubmit_func, db_name }) => {
  const [bio_img, setbio_img] = useState("");
  const [school_bio, setschool_bio] = useState("");
  const [image_name, setimage_name] = useState("");
  const [selected_img, setselected_img] = useState("");
  const [isOpen, setisOpen] = useState(false);
  const [crop_func, setcrop_func] = useState(() => () => { });
  const base64exists = bio_img.includes("base64");

  const resize_and_store = (val) => {
    // Extract the mime type from the Base64 string
    const mimeType = val.split(";")[0].split(":")[1];

    // Convert Base64 to binary
    const binaryString = atob(val.split(",")[1]);

    // Create Uint8Array from binary string
    const uint8Array = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      uint8Array[i] = binaryString.charCodeAt(i);
    }

    // Create a Blob from the Uint8Array
    const blob = new Blob([uint8Array], { type: mimeType });

    // Create a File object from the Blob
    const file = new File([blob], "filename.png", { type: mimeType });
    new Compressor(file, {
      quality: 0.9,
      success: (compressedResult) => {
        convert_into_base64(compressedResult, (base64img) => {
          setbio_img(base64img);
        });
      },
    });
  };

  const get_school_bio = () => {
    get_school_bio_api()
      .then((res) => {
        setschool_bio(res.data.school_bio_resp[0]?.desc);
        setimage_name(res.data.school_bio_resp[0]?.bio_img);
      })
      .catch((err) => {
        console.log({ err });
      });
  };

  const submit_values = () => {
    if (school_bio?.length > 2000) {
      OpenNotification(
        "warning",
        "Description cannot exceed 2000 characters."
      );
      return
    }
    insert_school_bio_api({ school_bio, bio_img, image_name })
      .then((res) => {
        if (res.data.status == 1) {
          OpenNotification("success", "School bio updated successfully!");
        }
      })
      .catch((err) => {
        console.log({ err });
        OpenNotification("danger", "Some error occurred");
      });
  };

  useEffect(() => {
    setsubmit_func(() => () => {
      submit_values();
    });
  }, [school_bio, bio_img]);

  useEffect(get_school_bio, []);
  return (
    <>
      {/* <div className="w-full mt-2 h-[500px]"> */}
      <div className="w-full ">
        <div
          className="bg-white "
          style={{
            width: "100%",
            // padding: "15px 5px 0px 5px",
            borderRadius: "8px",
            display: "flex",
            // flexDirection: "column"
            // gap: "2",
          }}
        >
          {/* <FormContainer className="w-[80%] px-2"> */}
          <FormContainer className="w-[70%] px-2">
            <FormItem label="">
              <RichTextEditor
                // className="h-[380px]"
                width="100%"
                style={{ backgroundColor: "white" }}
                // onChange={(e) => {
                //   setschool_bio(e);
                // }}
                onChange={(e) => {

                  setschool_bio(e);

                }}
                value={school_bio}
              />
            </FormItem>
          </FormContainer>
          {/* <FormContainer className="w-[25%] px-2"> */}
          <FormContainer className="w-[30%] px-2">
            <FormItem label="">
              <Image_Form
                // height="250px"
                width="100%"
                Img={
                  base64exists
                    ? bio_img
                    : image_name
                      ? BASE_URL + "files/Schools/" + db_name + "/" + image_name
                      : null
                }
                setImg={(val) => {
                  setcrop_func(() => (val) => {
                    resize_and_store(val);
                  });
                  setisOpen(true);
                  setselected_img(val);
                }}
                contain={"object-cover"}
                no_form_value={true}
                no_resize={true}
                Icon={<FcImageFile />}
              />
            </FormItem>
          </FormContainer>
        </div>
      </div>
      {selected_img && (
        <Img_cropper
          cropped_img_height={220}
          cropped_img_width={220}
          isOpen={isOpen}
          setIsOpen={setisOpen}
          src={selected_img}
          setCropped_img={(val) => {
            crop_func(val);
          }}
          aspect={1 / 1}
        />
      )}
    </>
  );
};

export default Bio_form;
