// import { FormContainer, FormItem, Input } from 'components/ui'
// import Compressor from 'compressorjs';
// import { BANNER_IMG_PREFIX, BASE_URL } from 'constants/api.constant';
// import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';
// import React, { useEffect, useState } from 'react'
// import { FcImageFile } from 'react-icons/fc';
// import { HiOutlinePlus, HiOutlinePlusCircle, HiX, HiXCircle } from 'react-icons/hi';
// import { useDispatch, useSelector } from 'react-redux';
// import { get_school_banners_api, insert_banners_api } from 'services/SchoolService';
// import Img_cropper from 'utilities/Img_cropper';
// import { convert_into_base64 } from 'utilities/Rename_file';
// import { decryptData } from 'utilities/Store_data';
// import OpenNotification from 'utilities/ToastNotification';
// import Image_Form from 'views/School/School_registration/Components/Basic_Info_Form/Image_Form';
// import Accordion from '@mui/material/Accordion';
// import AccordionActions from '@mui/material/AccordionActions';
// import AccordionSummary from '@mui/material/AccordionSummary';
// import AccordionDetails from '@mui/material/AccordionDetails';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import Button from '@mui/material/Button';
// import { CleanNumText } from 'utilities/remove_special_chars';
// import { addBannerItem, deleteBannerItem, setbanner_called, setBanners, setStoredBanners, updateBannerItem } from '../../store/dataSlice';


// const Banner_form = ({ setsubmit_func, db_name }) => {
//     // const { banner_called } = useSelector((state) => state.web_conf.data);
//     const { bannerList, storedBanners, banner_called } = useSelector((state) => state.web_conf.data);
//     const dispatch = useDispatch()

//     const [coverImg, setcoverImg] = useState('');
//     const [selected_img, setselected_img] = useState('');
//     const [isOpen, setisOpen] = useState(false);
//     const [crop_func, setcrop_func] = useState(() => () => { });

//     const banner_obj = { banner_img: null, label_text: '' };
//     const [banner_arr, setbanner_arr] = useState([{ ...banner_obj }]);
//     const [stored_arr, setstored_arr] = useState([]);

//     const upd_banner_arr = (ind, key, value) => {
//         const new_arr = banner_arr.map((el, index) => {
//             if (index == ind) {
//                 return {
//                     ...el,
//                     [key]: value
//                 }
//             }
//             else {
//                 return el;
//             }
//         });
//         console.log({ new_arr, ind, key, value });
//         setbanner_arr(new_arr);
//     };

//     const add_more_item = () => {
//         setbanner_arr([
//             ...banner_arr,
//             banner_obj
//         ])
//     };

//     const delete_item = (index) => {
//         setbanner_arr(banner_arr.filter((li, ind) => {
//             return ind != index
//         }))
//     };
//     const get_school_banners = () => {
//         get_school_banners_api().then((res) => {
//             dispatch(setBanners(res.data.m_banner_resp));
//             dispatch(setStoredBanners(res.data.m_banner_resp));
//             setbanner_arr([...res.data.m_banner_resp, banner_obj])
//             setstored_arr(res.data.m_banner_resp)
//             dispatch(setbanner_called(true))
//         }).catch((err) => {
//             OpenNotification('danger', 'Some error occured');
//         })
//     }

//     const resize_and_store = (val, ind, id) => {

//         // Extract the mime type from the Base64 string
//         const mimeType = val.split(';')[0].split(':')[1];

//         // Convert Base64 to binary
//         const binaryString = atob(val.split(',')[1]);

//         // Create Uint8Array from binary string
//         const uint8Array = new Uint8Array(binaryString.length);
//         for (let i = 0; i < binaryString.length; i++) {
//             uint8Array[i] = binaryString.charCodeAt(i);
//         }

//         // Create a Blob from the Uint8Array
//         const blob = new Blob([uint8Array], { type: mimeType });

//         // Create a File object from the Blob
//         const file = new File([blob], "filename.png", { type: mimeType });
//         new Compressor(file, {
//             quality: 1,
//             success: (compressedResult) => {
//                 convert_into_base64(compressedResult, (base64img) => {
//                     // console.log({ base64img });
//                     if (id > 0) {
//                         const key = id > 0 ? 'img_file' : 'banner_img';
//                         upd_banner_arr(ind, 'img_file', base64img);
//                         dispatch(updateBannerItem({ index: ind, key, value: base64img }));

//                     }
//                     else {
//                         const key = id > 0 ? 'img_file' : 'banner_img';
//                         dispatch(updateBannerItem({ index: ind, key, value: base64img }));

//                         upd_banner_arr(ind, 'banner_img', base64img);
//                     }
//                 });
//             },
//         });
//     }

//     const arr_length = banner_arr?.length - 1;
//     const single_arr_length_flag = banner_arr?.length == 1;

//     const submit_values = () => {
//         const b_arr = banner_arr.filter((li) => {
//             return ((li.label_text != '') && ((li.banner_img)));
//         });

//         const banner_ids = b_arr.map((el) => {
//             return el.id
//         });

//         const stored_ids = stored_arr.map((el) => {
//             return el.id
//         });

//         if (b_arr.length > 0) {
//             const insert_data = b_arr.filter((li) => {
//                 return !(li?.id > 0)
//             });

//             const upd_data = b_arr.filter((li) => {
//                 return (stored_ids.includes(li.id))
//             });
//             const upd_imgs = banner_arr.filter((li) => {
//                 return (stored_ids.includes(li.id)) && (li?.img_file?.includes('base64'));
//             }).map((li) => {
//                 return {
//                     img_name: li.banner_img,
//                     img_file: li.img_file
//                 }
//             });
//             const del_data = stored_ids.filter((li) => {
//                 return !(banner_ids.includes(li));
//             });
//             const filteredBanners = bannerList.filter(
//                 (li) => li.label_text !== '' && li.banner_img
//             );

//             const bannerIds = filteredBanners.map((el) => el.id);
//             const storedIds = storedBanners.map((el) => el.id);

//             const insertData = filteredBanners.filter((li) => !(li?.id > 0));
//             const updateData = filteredBanners.filter((li) => storedIds.includes(li.id));
//             const updateImgs = bannerList
//                 .filter((li) => storedIds.includes(li.id) && li?.img_file?.includes('base64'))
//                 .map((li) => ({ img_name: li.banner_img, img_file: li.img_file }));
//             const deleteData = storedIds.filter((id) => !bannerIds.includes(id));

//             // insert_banners_api({ insert_data, upd_data, upd_imgs, del_data }).then((res) => {
//             //     OpenNotification('success', 'Banners uploaded successfully!');
//             //     get_school_banners();
//             // }).catch((err) => {
//             //     OpenNotification('danger', 'Some error occured');
//             // })
//             insert_banners_api({ insertData, updateData, updateImgs, deleteData })
//                 .then(() => {
//                     OpenNotification('success', 'Banners uploaded successfully!');
//                     get_school_banners();
//                 })
//                 .catch(() => {
//                     OpenNotification('danger', 'Some error occurred');
//                 });
//         }

//     };

//     useEffect(() => {
//         setsubmit_func(() => () => {
//             submit_values();
//         });
//     }, [banner_arr]);

//     useEffect(() => {
//         if (!banner_called)
//             get_school_banners()
//     }, []);
//     console.log("bannerList", bannerList);

//     return (
//         <>
//             <div className='w-full'>
//                 {/* {
//                     bannerList.map((el, index) => {

//                         const coverImg = el?.id > 0 ? (el?.img_file?.includes('base64') ? el?.img_file : el.banner_img) : el.banner_img;

//                         return (
//                             <>
//                                 <Accordion>
//                                     <AccordionSummary
//                                         expandIcon={<ExpandMoreIcon />}
//                                         aria-controls="panel1-content"
//                                         id="panel1-header"
//                                     >
//                                         <div className='w-full flex items-center justify-between'>
//                                             <span>
//                                                 {el.label_text ? el.label_text?.slice(0, 40) : 'New Item here...'}
//                                             </span>
//                                             {
//                                                 !single_arr_length_flag && (index != (arr_length)) &&
//                                                 <div onClick={() => delete_item(index)}
//                                                     className='flex items-center justify-end gap-1 cursor-pointer hover:underline'>
//                                                     <HiXCircle size={25} />
//                                                 </div>
//                                             }
//                                         </div>
//                                     </AccordionSummary>
//                                     <AccordionDetails>
//                                         <div className='w-full relative '>
//                                             <div
//                                                 className='bg-[#F2F5F4]'
//                                                 style={{
//                                                     width: "100%",
//                                                     border: "2px dashed #c9c9c9",
//                                                     padding: "25px 20px 0px 20px",
//                                                     borderRadius: "8px",
//                                                     display: "flex",
//                                                     flexDirection: 'column',
//                                                     gap: "2"
//                                                 }}>
//                                                 <FormContainer
//                                                     className="w-full"
//                                                 >
//                                                     <FormItem
//                                                         label="Tagline"
//                                                     >
//                                                         <Input
//                                                             className="w-full"
//                                                             value={el.label_text}
//                                                             onChange={(e) => {
//                                                                 upd_banner_arr(index, 'label_text', e.target.value);
//                                                             }}
//                                                         />
//                                                     </FormItem>
//                                                 </FormContainer>
//                                                 <FormContainer
//                                                     className="w-full mt-[-20px]"
//                                                 >
//                                                     <FormItem
//                                                         label="Banner Image"
//                                                     >
//                                                         <Image_Form height="230px" width="100%"
//                                                             Img={coverImg?.includes('base64') ? coverImg : (coverImg ? BASE_URL + "files/Schools/" + db_name + "/" + BANNER_IMG_PREFIX + coverImg : null)}
//                                                             setImg={(val) => {
//                                                                 setcrop_func(() => (val) => {
//                                                                     resize_and_store(val, index, el.id);
//                                                                 });
//                                                                 setisOpen(true);
//                                                                 setselected_img(val);
//                                                             }}
//                                                             contain={"object-contain"}
//                                                             no_form_value={true}
//                                                             no_resize={true}
//                                                             Icon={<FcImageFile />}
//                                                         />
//                                                     </FormItem>

//                                                 </FormContainer>
//                                             </div>
//                                             {
//                                                 (index == arr_length) &&
//                                                 <div onClick={add_more_item} className='absolute bottom-[-40px] right-0 flex items-center justify-end gap-1 cursor-pointer hover:underline'>
//                                                     <span>Add More</span>
//                                                     <HiOutlinePlusCircle size={18} />
//                                                 </div>
//                                             }
//                                         </div>
//                                     </AccordionDetails>
//                                 </Accordion>

//                             </>
//                         )
//                     })} */}
//                 {bannerList.map((el, index) => {
//                     const coverImg =
//                         el?.id > 0
//                             ? el?.img_file?.includes('base64')
//                                 ? el?.img_file
//                                 : el.banner_img
//                             : el.banner_img;

//                     return (
//                         <Accordion key={index}>
//                             <AccordionSummary
//                                 expandIcon={<ExpandMoreIcon />}
//                                 aria-controls="panel1-content"
//                                 id="panel1-header"
//                             >
//                                 <div className="w-full flex items-center justify-between">
//                                     <span>
//                                         {el.label_text ? el.label_text.slice(0, 40) : 'New Item here...'}
//                                     </span>
//                                     {!bannerList.length === 1 && index !== bannerList.length - 1 && (
//                                         <div
//                                             onClick={() => dispatch(deleteBannerItem(index))}
//                                             className="flex items-center justify-end gap-1 cursor-pointer hover:underline"
//                                         >
//                                             <HiXCircle size={25} />
//                                         </div>
//                                     )}
//                                 </div>
//                             </AccordionSummary>
//                             <AccordionDetails>
//                                 <div className="w-full relative">
//                                     <div
//                                         className="bg-[#F2F5F4]"
//                                         style={{
//                                             width: '100%',
//                                             border: '2px dashed #c9c9c9',
//                                             padding: '25px 20px 0px 20px',
//                                             borderRadius: '8px',
//                                             display: 'flex',
//                                             flexDirection: 'column',
//                                             gap: '2',
//                                         }}
//                                     >
//                                         <FormContainer className="w-full">
//                                             <FormItem label="Tagline">
//                                                 <Input
//                                                     className="w-full"
//                                                     value={el.label_text}
//                                                     onChange={(e) =>
//                                                         dispatch(
//                                                             updateBannerItem({
//                                                                 index,
//                                                                 key: 'label_text',
//                                                                 value: e.target.value,
//                                                             })
//                                                         )
//                                                     }
//                                                 />
//                                             </FormItem>
//                                         </FormContainer>
//                                         <FormContainer className="w-full mt-[-20px]">
//                                             <FormItem label="Banner Image">
//                                                 <Image_Form
//                                                     height="230px"
//                                                     width="100%"
//                                                     Img={
//                                                         coverImg?.includes('base64')
//                                                             ? coverImg
//                                                             : coverImg
//                                                                 ? `${BASE_URL}files/Schools/${db_name}/${BANNER_IMG_PREFIX}${coverImg}`
//                                                                 : null
//                                                     }
//                                                     setImg={(val) => {
//                                                         setcrop_func(() => (imgVal) =>
//                                                             resize_and_store(imgVal, index, el.id)
//                                                         );
//                                                         setisOpen(true);
//                                                         setselected_img(val);
//                                                     }}
//                                                     contain="object-contain"
//                                                     no_form_value={true}
//                                                     no_resize={true}
//                                                     Icon={<FcImageFile />}
//                                                 />
//                                             </FormItem>
//                                         </FormContainer>
//                                     </div>
//                                     {index === bannerList.length - 1 && (
//                                         <div
//                                             onClick={() => dispatch(addBannerItem())}
//                                             className="absolute bottom-[-40px] right-0 flex items-center justify-end gap-1 cursor-pointer hover:underline"
//                                         >
//                                             <span>Add More</span>
//                                             <HiOutlinePlusCircle size={18} />
//                                         </div>
//                                     )}
//                                 </div>
//                             </AccordionDetails>
//                         </Accordion>
//                     );
//                 })}
//             </div>

//             {
//                 selected_img &&
//                 <Img_cropper
//                     cropped_img_height={230}
//                     cropped_img_width={400}
//                     isOpen={isOpen}
//                     setIsOpen={setisOpen}
//                     src={selected_img}
//                     setCropped_img={(val) => {
//                         console.log('val', val);
//                         crop_func(val);
//                     }}
//                     aspect={16 / 9}
//                 />
//             }
//         </>
//     )
// }

// export default Banner_form


import { FormContainer, FormItem, Input } from 'components/ui'
import Compressor from 'compressorjs';
import { BANNER_IMG_PREFIX, BASE_URL } from 'constants/api.constant';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';
import React, { useEffect, useRef, useState } from 'react'
import { FcImageFile } from 'react-icons/fc';
import { HiOutlinePlus, HiOutlinePlusCircle, HiX, HiXCircle } from 'react-icons/hi';
import { useSelector } from 'react-redux';
import { delete_school_banners_api, get_school_banners_api, insert_banners_api } from 'services/SchoolService';
import Img_cropper from 'utilities/Img_cropper';
import { convert_into_base64 } from 'utilities/Rename_file';
import { decryptData } from 'utilities/Store_data';
import OpenNotification from 'utilities/ToastNotification';
import Image_Form from 'views/School/School_registration/Components/Basic_Info_Form/Image_Form';
import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';
import { CleanNumText } from 'utilities/remove_special_chars';
import Openconfirm_dialog from 'utilities/Confirm_Dialog';


const Banner_form = ({ setsubmit_func, db_name }) => {
    const { banner_called } = useSelector((state) => state.web_conf.data);



    const [coverImg, setcoverImg] = useState('');
    const [selected_img, setselected_img] = useState('');
    const [isOpen, setisOpen] = useState(false);
    const [crop_func, setcrop_func] = useState(() => () => { });

    const banner_obj = { banner_img: null, label_text: '' };
    const [banner_arr, setbanner_arr] = useState([{ ...banner_obj }]);
    const [stored_arr, setstored_arr] = useState([]);

    const upd_banner_arr = (ind, key, value) => {
        const new_arr = banner_arr.map((el, index) => {
            if (index == ind) {
                return {
                    ...el,
                    [key]: value
                }
            }
            else {
                return el;
            }
        });
        console.log({ new_arr, ind, key, value });
        setbanner_arr(new_arr);
    };

    const add_more_item = () => {
        setbanner_arr([
            ...banner_arr,
            banner_obj
        ])
    };

    const delete_item = (index) => {
        // setbanner_arr(banner_arr.filter((li, ind) => {
        //     return ind != index
        // }))
        const filter_data = banner_arr.filter((li, ind) => {
            return ind == index
        })
        delete_school_banners_api({ del_id: filter_data[0]?.id }).then((res) => {
            if (res) {
                setbanner_arr(banner_arr.filter((li, ind) => {
                    return ind != index
                }))
            }
        }).catch((err) => {
            OpenNotification('danger', 'Some error occured');
        })
    };
    const [hasCalled, sethascalled] = useState(false)
    const get_school_banners = () => {
        get_school_banners_api().then((res) => {
            setbanner_arr([...res.data.m_banner_resp, banner_obj])
            setstored_arr(res.data.m_banner_resp)
            sethascalled(true)
        }).catch((err) => {
            OpenNotification('danger', 'Some error occured');
        })
    }

    // const resize_and_store = (val, ind, id) => {

    //     // Extract the mime type from the Base64 string
    //     const mimeType = val.split(';')[0].split(':')[1];

    //     // Convert Base64 to binary
    //     const binaryString = atob(val.split(',')[1]);

    //     // Create Uint8Array from binary string
    //     const uint8Array = new Uint8Array(binaryString.length);
    //     for (let i = 0; i < binaryString.length; i++) {
    //         uint8Array[i] = binaryString.charCodeAt(i);
    //     }

    //     // Create a Blob from the Uint8Array
    //     const blob = new Blob([uint8Array], { type: mimeType });

    //     // Create a File object from the Blob
    //     const file = new File([blob], "filename.png", { type: mimeType });
    //     new Compressor(file, {
    //         quality: 1,
    //         success: (compressedResult) => {
    //             convert_into_base64(compressedResult, (base64img) => {
    //                 // console.log({ base64img });
    //                 if (id > 0) {
    //                     upd_banner_arr(ind, 'img_file', base64img);
    //                 }
    //                 else {
    //                     upd_banner_arr(ind, 'banner_img', base64img);
    //                 }
    //             });
    //         },
    //     });
    // }

    const arr_length = banner_arr?.length - 1;
    const single_arr_length_flag = banner_arr?.length == 1;

    const submit_values = () => {
        const b_arr = banner_arr.filter((li) => {
            return ((li.label_text != '') && ((li.banner_img)));
        });

        const banner_ids = b_arr.map((el) => {
            return el.id
        });

        const stored_ids = stored_arr.map((el) => {
            return el.id
        });

        if (b_arr.length > 0) {
            const insert_data = b_arr.filter((li) => {
                return !(li?.id > 0)
            });

            const upd_data = b_arr.filter((li) => {
                return (stored_ids.includes(li.id))
            });
            const upd_imgs = banner_arr.filter((li) => {
                return (stored_ids.includes(li.id)) && (li?.img_file?.includes('base64'));
            }).map((li) => {
                return {
                    img_name: li.banner_img,
                    img_file: li.img_file
                }
            });
            const del_data = stored_ids.filter((li) => {
                return !(banner_ids.includes(li));
            });

            insert_banners_api({ insert_data, upd_data, upd_imgs, del_data }).then((res) => {
                OpenNotification('success', 'Banners uploaded successfully!');
                get_school_banners();
            }).catch((err) => {
                OpenNotification('danger', 'Some error occured');
            })
        }

    };

    useEffect(() => {
        setsubmit_func(() => () => {
            submit_values();
        });
    }, [banner_arr]);

    useEffect(() => {
        // if (!banner_called)
        get_school_banners()
    }, []);
    const validateAndSetCropperImage = (img, callback) => {
        const image = new Image();
        image.src = img;
        image.onload = () => {
            const { width, height } = image;

            // Example: Limit image dimensions to 2000x2000
            const MAX_DIMENSION = 2000;

            if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
                console.warn("Image is too large. Resizing...");

                // Resize logic (use canvas or similar tools)
                const canvas = document.createElement("canvas");
                const scaleFactor = Math.min(MAX_DIMENSION / width, MAX_DIMENSION / height);
                canvas.width = width * scaleFactor;
                canvas.height = height * scaleFactor;

                const ctx = canvas.getContext("2d");
                ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

                const resizedImg = canvas.toDataURL("image/jpeg", 0.9); // Adjust quality as needed
                callback(resizedImg);
            } else {
                callback(img); // Image is valid; pass it directly
            }
        };

        image.onerror = () => {
            console.error("Invalid image. Please select a valid file.");
            callback(null);
        };
    };
    const resize_and_store = (val, ind, id) => {
        try {
            // Extract MIME type and convert Base64 to binary
            const mimeType = val.split(";")[0].split(":")[1];
            const binaryString = atob(val.split(",")[1]);
            const uint8Array = new Uint8Array(binaryString.length);

            for (let i = 0; i < binaryString.length; i++) {
                uint8Array[i] = binaryString.charCodeAt(i);
            }

            const blob = new Blob([uint8Array], { type: mimeType });
            const file = new File([blob], "filename.png", { type: mimeType });

            new Compressor(file, {
                quality: 1,
                success: (compressedResult) => {
                    convert_into_base64(compressedResult, (base64img) => {
                        if (id > 0) {
                            upd_banner_arr(ind, "img_file", base64img);
                        } else {
                            upd_banner_arr(ind, "banner_img", base64img);
                        }
                    });
                },
            });
        } catch (error) {
            console.error("Error during image resize and store:", error);
        }
    };
    const [openIndex, setOpenIndex] = useState(null);
    const inputRefs = useRef([]); // Array of refs for the input fields

    // Focus the input when the accordion is opened
    useEffect(() => {
        if (openIndex !== null) {
            inputRefs.current[openIndex]?.focus(); // Focus the input of the open accordion
        }
    }, [openIndex]);
    return (
        <>
            <div className='w-full'>
                {
                    banner_arr.map((el, index) => {

                        const coverImg = el?.id > 0 ? (el?.img_file?.includes('base64') ? el?.img_file : el.banner_img) : el.banner_img;
                        const handleAccordionChange = (index) => {
                            setOpenIndex(openIndex === index ? null : index); // Toggle the opened accordion
                        };

                        return (
                            <>
                                <Accordion key={index} expanded={openIndex === index} // Only expand the accordion if it's the active one
                                    onChange={() => handleAccordionChange(index)}>
                                    <AccordionSummary
                                        aria-controls={`panel${index}-content`}
                                        id={`panel${index}-header`}
                                        expandIcon={<ExpandMoreIcon />}
                                    >
                                        <div className='w-full flex items-center justify-between'>
                                            <span>
                                                {/* {el.label_text ? el.label_text?.slice(0, 40) : 'New Item here...'} */}
                                                {/* {openIndex === index ? (
                                                    <FormContainer
                                                        className="w-full"
                                                    >
                                                        <FormItem
                                                            label="Tagline"
                                                        >
                                                            <Input
                                                                className="w-full"
                                                                ref={(el) => inputRefs.current[index] = el}
                                                                value={el.label_text}
                                                                onChange={(e) => {
                                                                    upd_banner_arr(index, 'label_text', e.target.value);
                                                                }}
                                                            />
                                                        </FormItem>
                                                    </FormContainer>
                                                    
                                                ) : ( */}
                                                    {el.label_text ? el.label_text.slice(0, 40) : 'New Item here...'}
                                                {/* )} */}
                                            </span>
                                            {
                                                !single_arr_length_flag && (index != (arr_length)) &&
                                                <div onClick={() => {
                                                    Openconfirm_dialog(
                                                        "Delete!",
                                                        "Do you want to delete this Banner?",
                                                        () => {
                                                            delete_item(index)
                                                        }
                                                    );
                                                }}
                                                    className='flex items-center justify-end gap-1 cursor-pointer hover:underline'>
                                                    <HiXCircle size={25} />
                                                </div>
                                            }
                                        </div>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <div className='w-full relative '>
                                            <div
                                                className='bg-[#F2F5F4]'
                                                style={{
                                                    width: "100%",
                                                    border: "2px dashed #c9c9c9",
                                                    padding: "25px 20px 0px 20px",
                                                    borderRadius: "8px",
                                                    display: "flex",
                                                    flexDirection: 'column',
                                                    gap: "2"
                                                }}>
                                                <FormContainer
                                                    className="w-full"
                                                >
                                                    <FormItem
                                                        label="Tagline"
                                                    >
                                                        <Input
                                                            className="w-full"
                                                            value={el.label_text}
                                                            onChange={(e) => {
                                                                upd_banner_arr(index, 'label_text', e.target.value);
                                                            }}
                                                        />
                                                    </FormItem>
                                                </FormContainer>
                                                <FormContainer
                                                    className="w-full "
                                                >
                                                    <FormItem
                                                        label=""
                                                    >
                                                        <Image_Form
                                                            height="230px"
                                                            width="100%"
                                                            Img={
                                                                coverImg?.includes("base64")
                                                                    ? coverImg
                                                                    : coverImg
                                                                        ? `${BASE_URL}files/Schools/${db_name}/${BANNER_IMG_PREFIX}${coverImg}`
                                                                        : null
                                                            }
                                                            setImg={(val) => {
                                                                validateAndSetCropperImage(val, (validatedImg) => {
                                                                    setcrop_func(() => (croppedVal) => {
                                                                        resize_and_store(croppedVal, index, el.id);
                                                                    });
                                                                    setisOpen(true);
                                                                    setselected_img(validatedImg);
                                                                });
                                                            }}
                                                            contain="object-cover"
                                                            no_form_value={true}
                                                            no_resize={true}
                                                            Icon={<FcImageFile />}
                                                        />
                                                    </FormItem>

                                                </FormContainer>
                                            </div>
                                            {
                                                (index == arr_length) &&
                                                <div onClick={add_more_item} className='absolute bottom-[-40px] right-0 flex items-center justify-end gap-1 cursor-pointer hover:underline'>
                                                    <span>Add More</span>
                                                    <HiOutlinePlusCircle size={18} />
                                                </div>
                                            }
                                        </div>
                                    </AccordionDetails>
                                </Accordion>

                            </>
                        )
                    })}
            </div>

            {
                selected_img &&
                <Img_cropper
                    cropped_img_height={230}
                    cropped_img_width={400}
                    isOpen={isOpen}
                    setIsOpen={setisOpen}
                    src={selected_img}
                    setCropped_img={(val) => {
                        if (val) {
                            crop_func(val); // Call the crop function to save the cropped image
                        } else {
                            console.error("Image cropping failed. Please try again.");
                        }
                    }}
                    aspect={16 / 9}
                />
            }
        </>
    )
}

export default Banner_form
































/////////////////////////////////////////////////////////
// import { FormContainer, FormItem, Input } from 'components/ui'
// import Compressor from 'compressorjs';
// import { BANNER_IMG_PREFIX, BASE_URL } from 'constants/api.constant';
// import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';
// import React, { useEffect, useState } from 'react'
// import { FcImageFile } from 'react-icons/fc';
// import { HiOutlinePlus, HiOutlinePlusCircle, HiX, HiXCircle } from 'react-icons/hi';
// import { useSelector } from 'react-redux';
// import { delete_school_banners_api, get_school_banners_api, insert_banners_api } from 'services/SchoolService';
// import Img_cropper from 'utilities/Img_cropper';
// import { convert_into_base64 } from 'utilities/Rename_file';
// import { decryptData } from 'utilities/Store_data';
// import OpenNotification from 'utilities/ToastNotification';
// import Image_Form from 'views/School/School_registration/Components/Basic_Info_Form/Image_Form';
// import Accordion from '@mui/material/Accordion';
// import AccordionActions from '@mui/material/AccordionActions';
// import AccordionSummary from '@mui/material/AccordionSummary';
// import AccordionDetails from '@mui/material/AccordionDetails';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import Button from '@mui/material/Button';
// import { CleanNumText } from 'utilities/remove_special_chars';
// import Openconfirm_dialog from 'utilities/Confirm_Dialog';


// const Banner_form = ({ setsubmit_func, db_name }) => {
//     const { banner_called } = useSelector((state) => state.web_conf.data);



//     const [coverImg, setcoverImg] = useState('');
//     const [selected_img, setselected_img] = useState('');
//     const [isOpen, setisOpen] = useState(false);
//     const [crop_func, setcrop_func] = useState(() => () => { });

//     const banner_obj = { banner_img: null, label_text: '' };
//     const [banner_arr, setbanner_arr] = useState([{ ...banner_obj }]);
//     const [stored_arr, setstored_arr] = useState([]);

//     const upd_banner_arr = (ind, key, value) => {
//         const new_arr = banner_arr.map((el, index) => {
//             if (index == ind) {
//                 return {
//                     ...el,
//                     [key]: value
//                 }
//             }
//             else {
//                 return el;
//             }
//         });
//         console.log({ new_arr, ind, key, value });
//         setbanner_arr(new_arr);
//     };

//     const add_more_item = () => {
//         setbanner_arr([
//             ...banner_arr,
//             banner_obj
//         ])
//     };

//     const delete_item = (index) => {
//         // setbanner_arr(banner_arr.filter((li, ind) => {
//         //     return ind != index
//         // }))
//         const filter_data = banner_arr.filter((li, ind) => {
//             return ind == index
//         })
//         delete_school_banners_api({ del_id: filter_data[0]?.id }).then((res) => {
//             if (res) {
//                 setbanner_arr(banner_arr.filter((li, ind) => {
//                     return ind != index
//                 }))
//             }
//         }).catch((err) => {
//             OpenNotification('danger', 'Some error occured');
//         })
//     };
//     const [hasCalled, sethascalled] = useState(false)
//     const get_school_banners = () => {
//         get_school_banners_api().then((res) => {
//             setbanner_arr([...res.data.m_banner_resp, banner_obj])
//             setstored_arr(res.data.m_banner_resp)
//             sethascalled(true)
//         }).catch((err) => {
//             OpenNotification('danger', 'Some error occured');
//         })
//     }

//     // const resize_and_store = (val, ind, id) => {

//     //     // Extract the mime type from the Base64 string
//     //     const mimeType = val.split(';')[0].split(':')[1];

//     //     // Convert Base64 to binary
//     //     const binaryString = atob(val.split(',')[1]);

//     //     // Create Uint8Array from binary string
//     //     const uint8Array = new Uint8Array(binaryString.length);
//     //     for (let i = 0; i < binaryString.length; i++) {
//     //         uint8Array[i] = binaryString.charCodeAt(i);
//     //     }

//     //     // Create a Blob from the Uint8Array
//     //     const blob = new Blob([uint8Array], { type: mimeType });

//     //     // Create a File object from the Blob
//     //     const file = new File([blob], "filename.png", { type: mimeType });
//     //     new Compressor(file, {
//     //         quality: 1,
//     //         success: (compressedResult) => {
//     //             convert_into_base64(compressedResult, (base64img) => {
//     //                 // console.log({ base64img });
//     //                 if (id > 0) {
//     //                     upd_banner_arr(ind, 'img_file', base64img);
//     //                 }
//     //                 else {
//     //                     upd_banner_arr(ind, 'banner_img', base64img);
//     //                 }
//     //             });
//     //         },
//     //     });
//     // }

//     const arr_length = banner_arr?.length - 1;
//     const single_arr_length_flag = banner_arr?.length == 1;

//     const submit_values = () => {
//         const b_arr = banner_arr.filter((li) => {
//             return ((li.label_text != '') && ((li.banner_img)));
//         });

//         const banner_ids = b_arr.map((el) => {
//             return el.id
//         });

//         const stored_ids = stored_arr.map((el) => {
//             return el.id
//         });

//         if (b_arr.length > 0) {
//             const insert_data = b_arr.filter((li) => {
//                 return !(li?.id > 0)
//             });

//             const upd_data = b_arr.filter((li) => {
//                 return (stored_ids.includes(li.id))
//             });
//             const upd_imgs = banner_arr.filter((li) => {
//                 return (stored_ids.includes(li.id)) && (li?.img_file?.includes('base64'));
//             }).map((li) => {
//                 return {
//                     img_name: li.banner_img,
//                     img_file: li.img_file
//                 }
//             });
//             const del_data = stored_ids.filter((li) => {
//                 return !(banner_ids.includes(li));
//             });

//             insert_banners_api({ insert_data, upd_data, upd_imgs, del_data }).then((res) => {
//                 OpenNotification('success', 'Banners uploaded successfully!');
//                 get_school_banners();
//             }).catch((err) => {
//                 OpenNotification('danger', 'Some error occured');
//             })
//         }

//     };

//     useEffect(() => {
//         setsubmit_func(() => () => {
//             submit_values();
//         });
//     }, [banner_arr]);

//     useEffect(() => {
//         // if (!banner_called)
//         get_school_banners()
//     }, []);
//     const validateAndSetCropperImage = (img, callback) => {
//         const image = new Image();
//         image.src = img;
//         image.onload = () => {
//             const { width, height } = image;

//             // Example: Limit image dimensions to 2000x2000
//             const MAX_DIMENSION = 2000;

//             if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
//                 console.warn("Image is too large. Resizing...");

//                 // Resize logic (use canvas or similar tools)
//                 const canvas = document.createElement("canvas");
//                 const scaleFactor = Math.min(MAX_DIMENSION / width, MAX_DIMENSION / height);
//                 canvas.width = width * scaleFactor;
//                 canvas.height = height * scaleFactor;

//                 const ctx = canvas.getContext("2d");
//                 ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

//                 const resizedImg = canvas.toDataURL("image/jpeg", 0.9); // Adjust quality as needed
//                 callback(resizedImg);
//             } else {
//                 callback(img); // Image is valid; pass it directly
//             }
//         };

//         image.onerror = () => {
//             console.error("Invalid image. Please select a valid file.");
//             callback(null);
//         };
//     };
//     const resize_and_store = (val, ind, id) => {
//         try {
//             // Extract MIME type and convert Base64 to binary
//             const mimeType = val.split(";")[0].split(":")[1];
//             const binaryString = atob(val.split(",")[1]);
//             const uint8Array = new Uint8Array(binaryString.length);

//             for (let i = 0; i < binaryString.length; i++) {
//                 uint8Array[i] = binaryString.charCodeAt(i);
//             }

//             const blob = new Blob([uint8Array], { type: mimeType });
//             const file = new File([blob], "filename.png", { type: mimeType });

//             new Compressor(file, {
//                 quality: 1,
//                 success: (compressedResult) => {
//                     convert_into_base64(compressedResult, (base64img) => {
//                         if (id > 0) {
//                             upd_banner_arr(ind, "img_file", base64img);
//                         } else {
//                             upd_banner_arr(ind, "banner_img", base64img);
//                         }
//                     });
//                 },
//             });
//         } catch (error) {
//             console.error("Error during image resize and store:", error);
//         }
//     };

//     return (
//         <>
//             <div className='w-full'>
//                 {
//                     banner_arr.map((el, index) => {

//                         const coverImg = el?.id > 0 ? (el?.img_file?.includes('base64') ? el?.img_file : el.banner_img) : el.banner_img;

//                         return (
//                             <>
//                                 <Accordion>
//                                     <AccordionSummary
//                                         expandIcon={<ExpandMoreIcon />}
//                                         aria-controls="panel1-content"
//                                         id="panel1-header"
//                                     >
//                                         <div className='w-full flex items-center justify-between'>
//                                             <span>
//                                                 {el.label_text ? el.label_text?.slice(0, 40) : 'New Item here...'}
//                                             </span>
//                                             {
//                                                 !single_arr_length_flag && (index != (arr_length)) &&
//                                                 <div onClick={() => {
//                                                     Openconfirm_dialog(
//                                                         "Delete!",
//                                                         "Do you want to delete this Banner?",
//                                                         () => {
//                                                             delete_item(index)
//                                                         }
//                                                     );
//                                                 }}
//                                                     className='flex items-center justify-end gap-1 cursor-pointer hover:underline'>
//                                                     <HiXCircle size={25} />
//                                                 </div>
//                                             }
//                                         </div>
//                                     </AccordionSummary>
//                                     <AccordionDetails>
//                                         <div className='w-full relative '>
//                                             <div
//                                                 className='bg-[#F2F5F4]'
//                                                 style={{
//                                                     width: "100%",
//                                                     border: "2px dashed #c9c9c9",
//                                                     padding: "25px 20px 0px 20px",
//                                                     borderRadius: "8px",
//                                                     display: "flex",
//                                                     flexDirection: 'column',
//                                                     gap: "2"
//                                                 }}>
//                                                 <FormContainer
//                                                     className="w-full"
//                                                 >
//                                                     <FormItem
//                                                         label="Tagline"
//                                                     >
//                                                         <Input
//                                                             className="w-full"
//                                                             value={el.label_text}
//                                                             onChange={(e) => {
//                                                                 upd_banner_arr(index, 'label_text', e.target.value);
//                                                             }}
//                                                         />
//                                                     </FormItem>
//                                                 </FormContainer>
//                                                 <FormContainer
//                                                     className="w-full mt-[-20px]"
//                                                 >
//                                                     <FormItem
//                                                         label="Banner Image"
//                                                     >
//                                                         {/* <Image_Form height="230px" width="100%"
//                                                             Img={coverImg?.includes('base64') ? coverImg : (coverImg ? BASE_URL + "files/Schools/" + db_name + "/" + BANNER_IMG_PREFIX + coverImg : null)}
//                                                             setImg={(val) => {
//                                                                 setcrop_func(() => (val) => {
//                                                                     resize_and_store(val, index, el.id);
//                                                                 });
//                                                                 setisOpen(true);
//                                                                 setselected_img(val);
//                                                             }}
//                                                             contain={"object-contain"}
//                                                             no_form_value={true}
//                                                             no_resize={true}
//                                                             Icon={<FcImageFile />}
//                                                         /> */}
//                                                         <div className='relative'>
//                                                             <Image_Form
//                                                                 height="280px"
//                                                                 width="100%"
//                                                                 Img={
//                                                                     coverImg?.includes("base64")
//                                                                         ? coverImg
//                                                                         : coverImg
//                                                                             ? `${BASE_URL}files/Schools/${db_name}/${BANNER_IMG_PREFIX}${coverImg}`
//                                                                             : null
//                                                                 }
//                                                                 setImg={(val) => {
//                                                                     // Validate image dimensions before passing to cropper
//                                                                     validateAndSetCropperImage(val, (validatedImg) => {
//                                                                         setcrop_func(() => (croppedVal) => {
//                                                                             resize_and_store(croppedVal, index, el.id);
//                                                                         });
//                                                                         setisOpen(true);
//                                                                         setselected_img(validatedImg);
//                                                                     });
//                                                                 }}
//                                                                 contain="object-cover"
//                                                                 no_form_value={true}
//                                                                 no_resize={true}
//                                                                 Icon={<FcImageFile />}
//                                                             />
//                                                         </div>
//                                                         <div class="absolute bottom-10 left-0  bg-red-500">
//                                                             <p>Absolute child</p>
//                                                         </div>
//                                                     </FormItem>

//                                                 </FormContainer>
//                                             </div>
//                                             {
//                                                 (index == arr_length) &&
//                                                 <div onClick={add_more_item} className='absolute bottom-[-40px] right-0 flex items-center justify-end gap-1 cursor-pointer hover:underline'>
//                                                     <span>Add More</span>
//                                                     <HiOutlinePlusCircle size={18} />
//                                                 </div>
//                                             }
//                                         </div>
//                                     </AccordionDetails>
//                                 </Accordion>

//                             </>
//                         )
//                     })}
//             </div>

//             {
//                 selected_img &&
//                 <Img_cropper
//                     cropped_img_height={230}
//                     cropped_img_width={400}
//                     isOpen={isOpen}
//                     setIsOpen={setisOpen}
//                     src={selected_img}
//                     setCropped_img={(val) => {
//                         if (val) {
//                             crop_func(val); // Call the crop function to save the cropped image
//                         } else {
//                             console.error("Image cropping failed. Please try again.");
//                         }
//                     }}
//                     aspect={16 / 9}
//                 />
//             }
//         </>
//     )
// }

// export default Banner_form