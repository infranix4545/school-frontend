import React, { useEffect, useState } from 'react';
import { Field, Form, Formik } from 'formik';
import { Select, FormItem, FormContainer, Button, Input, DatePicker, Radio, Checkbox, Dialog, Tooltip, TimeInput, Tabs } from 'components/ui';
import * as Yup from 'yup';
import { HiOutlinePlus, HiX } from 'react-icons/hi';
import { useMediaQuery } from '@mui/material';
import correct from 'assets/images/checked.png'
import video_back from 'assets/images/video_back.jpg'
import { AiFillEye, AiOutlinePlayCircle } from 'react-icons/ai';
import { BsCheck, BsFillCloudUploadFill } from 'react-icons/bs';
import OpenNotification from 'utilities/ToastNotification';
import { BASE_URL, IMG_PREFIX } from 'constants/api.constant';
import { update_event_gallery_api, update_facility_media_api } from 'services/SchoolService';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import { useSelector } from 'react-redux'
import CryptoJS from 'crypto-js';
import TabList from 'components/ui/Tabs/TabList';
import TabNav from 'components/ui/Tabs/TabNav';
import TabContent from 'components/ui/Tabs/TabContent';
import imageCompression from "browser-image-compression";

const validationSchema = Yup.object().shape({
    title: Yup.string().required(' '),
});

export const Img_view = ({ eyeclick, image_pro, playbtn, video_pro, video_name, photo_name }) => {
    const [dialogIsOpen, setIsOpen] = useState(false)

    const openDialog = () => {
        setIsOpen(true)
    }

    const onDialogClose = (e) => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = (e) => {
        console.log('onDialogOk', e)
        setIsOpen(false)
    }

    return (
        <div>
            <div onClick={() => openDialog()}>
                {!eyeclick ? playbtn : eyeclick}

            </div>
            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
                closable={true}
            >
                <h5 className="mb-3">{!playbtn ? photo_name : video_name}</h5>

                <div>{!image_pro ? video_pro : image_pro}</div>



            </Dialog>
        </div>
    )
}





const Upd_media = ({ setIsOpen, setmedia_dialog, get_event_gallery, initialData, setupd_data, onDialogClose }) => {
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const db_name = parsed_user_data?.db_name;
    const image_tag = {
        photos_1: <img className="rounded w-full h-full" src={correct} alt='right' />,
        videos_1: <img className="rounded w-full h-full" src={video_back} alt='video' />
    }
    const [selectedPhotos, setSelectedPhotos] = useState([]);
    const [selectedVideos, setSelectedVideos] = useState([]);
    const [radioImgVid, setRadioImgVid] = useState('Photo');
    const [defaultImg, setDefaultImg] = useState(image_tag.photos_1);
    const [vidBackImg, setVidBackImg] = useState(image_tag.videos_1);
    const hoverStyle = {
        opacity: 0.7,
        background: "fff"
    }
    const [hoverImg, sethoverImg] = useState('');

    const [date, setDate] = useState();
    const [cover_photo, setcover_photo] = useState('')
    const matches = useMediaQuery(`(max-width:1024px)`);

    const handlePhotoClick = () => {
        document.querySelector('#fileInput').click();
    };

    const handleVideoClick = () => {
        document.querySelector('#videoInput').click();
    };

    const handlePhotoUpload = async (e) => {
        const files = Array.from(e.target.files);
        const newPhoto = files.filter((file) => {
            return !selectedPhotos.some((selectedPhoto) => selectedPhoto?.name === file?.name);
        });
        const compressedPhotos = [];

        for (const file of files) {
            if (!selectedPhotos.some((selectedPhoto) => selectedPhoto.name === file.name)) {
                try {
                    // Compression options
                    const options = {
                        maxSizeMB: 1, // Limit file size (optional)
                        maxWidthOrHeight: 1024, // Resize (optional)
                        initialQuality: 0.6, // Compress by 40%
                        alwaysKeepResolution: true
                    };

                    const compressedFile = await imageCompression(file, options);
                    compressedPhotos.push(compressedFile);
                } catch (error) {
                    console.error("Image compression failed:", error);
                }
            }
        }
        setSelectedPhotos([...selectedPhotos, ...compressedPhotos]);

        // if (!cover_photo) {
        //     setcover_photo(newPhoto[0]?.name.replace(' ', ''));
        // }
    };
    //    const handlePhotoUpload = async (e) => {
    //         const files = Array.from(e.target.files);
    //         const compressedPhotos = [];

    //         for (const file of files) {
    //             if (!selectedPhotos.some((selectedPhoto) => selectedPhoto.name === file.name)) {
    //                 try {
    //                     // Compression options
    //                     const options = {
    //                         maxSizeMB: 1, // Limit file size (optional)
    //                         maxWidthOrHeight: 1024, // Resize (optional)
    //                         initialQuality: 0.6, // Compress by 40%
    //                         alwaysKeepResolution: true
    //                     };

    //                     const compressedFile = await imageCompression(file, options);
    //                     compressedPhotos.push(compressedFile);
    //                 } catch (error) {
    //                     console.error("Image compression failed:", error);
    //                 }
    //             }
    //         }

    //         setSelectedPhotos([...selectedPhotos, ...compressedPhotos]);

    //         if (!cover_photo && compressedPhotos.length > 0) {
    //             setcover_photo(compressedPhotos[0].name.replace(' ', ''));
    //         }
    //     };
    const handleVideoUpload = (e) => {
        const files = Array.from(e.target.files);
        const newVideos = files.filter((file) => {
            return !selectedVideos.some((selectedVideo) => selectedVideo.name === file.name);
        });

        setSelectedVideos([...selectedVideos, ...newVideos]);
    };

    const handleDeleteVideo = (index) => {
        const updatedVidDate = [...selectedVideos];
        updatedVidDate.splice(index, 1);
        setSelectedVideos(updatedVidDate);
    };

    const handleDeletePhoto = (index) => {
        const updatedImgDate = [...selectedPhotos];
        updatedImgDate.splice(index, 1);
        setSelectedPhotos(updatedImgDate);
    };

    const handleDatePickerChange = (date) => {
        console.log('Selected date', date);
        setDate(date);
    };

    const handleChangeRadio = (radioValue) => {
        setRadioImgVid(radioValue);
    };

    const handleClickDefImg = () => {
        setDefaultImg(defaultImg)
    }

    const add_new_event_gallery_documents = async (files, setSubmitting) => {
        console.log(files);
        const formData = new FormData();
        for (let i = 0; i < files.length; i++) {
            const mimeType = files[i].type;
            const type = mimeType.startsWith('image/') ? 1 : 2;
            const newFileName = initialData.id + '~' + db_name + '~' + type + '~' + (files[i].name.replaceAll(' ', ''));
            formData.append('files', new File([files[i]], newFileName));
            // formData.append('files', files[i]);
        };
        const response = await fetch(BASE_URL + `/upload-gallery-pics?maxFiles=${files.length}&facilities=true  `, {
            method: 'POST',
            body: formData
        });
        OpenNotification('success', 'Successfully updated event gallery');
        setupd_data([]);
        setSubmitting(false);
        // get_event_gallery();
        setIsOpen(false);
        setmedia_dialog(false);
        console.log(response);
    }

    useEffect(() => {
        const photos = initialData?.media?.filter((el) => {
            return el.media_type == 1
        });
        setSelectedPhotos(photos.map((li) => {
            return {
                ...li,
                name: li.media_name
            }
        }));

    }, [initialData])

    const initial_documents = initialData?.media?.map((li) => {
        return li.media_name
    })


    const upd_event_gallery = (values, setSubmitting) => {
        const files = [...selectedVideos, ...selectedPhotos];
        if (files.length > 0) {
            setSubmitting(true);
            const selected_document_names = files.map((li) => {
                return li.name
            })
            const new_documents = files.filter((li) => {
                return !initial_documents.includes(li.name);
            });

            const facility_media_arr = new_documents.length > 0 ?
                new_documents.map((el) => {
                    const mimeType = el.type;
                    const type = mimeType.startsWith('image/') ? 1 : 2;
                    return {
                        facility_id: initialData.id,
                        media_name: el.name.replace(' ', ''),
                        media_type: type,
                    }
                })
                : []


            const deleted_documents = initialData?.media?.filter((li) => {
                return !selected_document_names.includes(li.media_name)
            });

            update_facility_media_api({
                deleted_documents,
                facility_media_arr,
                id: values.id
            }).then((result) => {
                if (result.data.status == 1) {
                    if (new_documents.length > 0) {
                        add_new_event_gallery_documents(new_documents, setSubmitting);
                    }
                    else {
                        setIsOpen(false);
                        setmedia_dialog(false);
                        // get_event_gallery();
                    }
                }
            }).catch((err) => {
                console.log(err);
                OpenNotification('danger', 'Some error occured')
            })
        }
        else {
            OpenNotification('danger', 'Select atleat one image or video!');
        }

    }

    return (
        <>
            <div className='px-4 flex justify-between py-3 bg-slate-50  border-t-4'>
                <h5 className="">Upload media</h5>
                <h5 className="flex items-center justify-center cursor-pointer">
                    <HiX onClick={onDialogClose} /></h5>
            </div>
            <div className="col-span-1 bg-white border rounded-md">
                <div className="m-4 p-2">
                    <Formik
                        initialValues={initialData}
                        validationSchema={validationSchema}
                        onSubmit={(values, { setSubmitting }) => {
                            console.log(values);
                            upd_event_gallery(values, setSubmitting)
                            // Handle form submission if needed
                        }}
                    >
                        {({ values, touched, errors, isSubmitting }) => (
                            <Form>
                                <Input
                                    id="fileInput"
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    onChange={handlePhotoUpload}
                                />
                                <Input
                                    id="videoInput"
                                    type="file"
                                    multiple
                                    accept="video/*"
                                    style={{ display: 'none' }}
                                    onChange={handleVideoUpload}
                                />
                                <FormContainer>
                                    <div className="flex gap-5">
                                        <Tabs defaultValue="Photo" variant="pill">
                                            <TabList>
                                                <TabNav value='Photo'
                                                // onClick={(e) => {
                                                //     handleChangeRadio('Photo')
                                                // }}
                                                >Photos</TabNav>

                                            </TabList>
                                            <div className='mt-2'>
                                                <TabContent value="Photo">
                                                    {
                                                        <div className="max-h-[145px] overflow-auto">
                                                            <div className="selected-photos flex items-center flex-wrap mx-auto">
                                                                <div
                                                                    onClick={() => {
                                                                        return handlePhotoClick()
                                                                    }}
                                                                    className="cursor-pointer relative flex justify-center items-center w-[55px] h-[50px] m-2" style={{ border: '1px dashed #000' }}>
                                                                    <HiOutlinePlus size={30} />
                                                                </div>
                                                                {selectedPhotos.length > 0 &&
                                                                    selectedPhotos.map((photo, index) => {

                                                                        return (<div key={index} className="relative flex justify-center items-center w-[55px] h-[50px] m-2" style={{ border: '1px dashed #000' }}>
                                                                            <img
                                                                                className="rounded w-full h-full"
                                                                                src={
                                                                                    photo.id ? BASE_URL + IMG_PREFIX + db_name + '/Website/Facilities/' + photo.name.replaceAll(" ", "") : URL.createObjectURL(photo)}
                                                                                alt={`Photo ${index}`}
                                                                                onClick={() => { }} />
                                                                            {/* {
                                                                                (cover_photo ? (photo.name == cover_photo) : (index == 0)) &&
                                                                                <div className='flex justify-center items-center w-[53px] h-[48px]' style={{ position: 'absolute', left: 0, top: 0, opacity: 0.7 }}>
                                                                                    {defaultImg}
                                                                                </div>
                                                                            } */}
                                                                            <div className='flex justify-center items-center w-[53px] h-[48px] ' style={{
                                                                                position: 'absolute',
                                                                                left: 0,
                                                                                top: 0,
                                                                                // background:'#fff',
                                                                                opacity: 0,
                                                                                transition: 'opacity 0.3s', // Add a CSS transition for smooth effect
                                                                            }}
                                                                                onMouseEnter={(e) => {
                                                                                    e.currentTarget.style.opacity = 0.7; // Reduce opacity on hover
                                                                                    e.currentTarget.style.background = '#fff'; // Reduce opacity on hover
                                                                                    // Reduce opacity on hover
                                                                                }}
                                                                                onMouseLeave={(e) => {
                                                                                    e.currentTarget.style.opacity = 0;

                                                                                }}
                                                                            >
                                                                                {/* <Tooltip title={
                                                                                    <div >
                                                                                        <strong className="text-yellow-400 text-xs">Set cover photo</strong>
                                                                                    </div>
                                                                                }>
                                                                                    <BsCheck className='text-2xl cursor-pointer'
                                                                                        onClick={() => {
                                                                                            setcover_photo(photo.name)
                                                                                        }}
                                                                                    />
                                                                                </Tooltip> */}
                                                                                {/* <Img_view
                                                                                    eyeclick={

                                                                                        <Tooltip title={
                                                                                            <div >

                                                                                                <strong className="text-yellow-400 text-xs">View</strong>
                                                                                            </div>
                                                                                        }>
                                                                                            <AiFillEye className='text-xl cursor-pointer mt-1' />
                                                                                        </Tooltip>

                                                                                    }
                                                                                    image_pro={<img
                                                                                        className="rounded w-full h-full"
                                                                                        src={photo.id ? BASE_URL + IMG_PREFIX + db_name + '/Website/Events/' + photo.name.replaceAll(" ", "") : URL.createObjectURL(photo)}
                                                                                        alt={`Photo ${index}`}
                                                                                    />}
                                                                                    photo_name={photo.name} /> */}
                                                                            </div>

                                                                            <div style={{ fontSize: '20px', position: 'absolute', zIndex: 10, right: -8, top: -9 }}>
                                                                                <HiX className="cursor-pointer text-base" onClick={() => handleDeletePhoto(index)} />
                                                                            </div>
                                                                        </div>)
                                                                    })}
                                                            </div>
                                                        </div>
                                                    }
                                                </TabContent>
                                                <TabContent value="Video">
                                                    <div className="max-h-[145px] overflow-auto">
                                                        <div className="selected-videos flex flex-wrap mx-auto">
                                                            <div
                                                                onClick={() => {
                                                                    return handleVideoClick();
                                                                }}
                                                                className="cursor-pointer relative flex justify-center items-center w-[64.5px] h-[59.5px] m-2 " style={{ border: '1px dashed #000' }}>
                                                                <HiOutlinePlus size={30} />
                                                            </div>
                                                            {selectedVideos.length > 0 &&
                                                                selectedVideos.map((video, index) => {
                                                                    const video_src = video.id ? BASE_URL + IMG_PREFIX + db_name + '/Website/Events/' + video.name : URL.createObjectURL(video);
                                                                    return (
                                                                        <div key={index} className="relative flex justify-center items-center w-[64.5px] h-[59.5px] m-2 " style={{ border: '1px dashed #000' }}>
                                                                            <video controls className="w-full h-full">
                                                                                <source src={video_src} type="video/mp4" />
                                                                                Your browser does not support the video tag.
                                                                            </video>
                                                                            <div className='flex justify-center items-center w-[62.5px] h-[57.5px] '
                                                                                style={{ fontSize: '20px', position: 'absolute', left: 0, top: 0, opacity: 0.7 }}>
                                                                                {vidBackImg}
                                                                            </div>

                                                                            <div className='flex justify-center items-center w-[62.5px] h-[57.5px] ' style={{
                                                                                position: 'absolute',
                                                                                left: 0,
                                                                                top: 0,
                                                                                // background:'#fff',
                                                                                opacity: 0,
                                                                                transition: 'opacity 0.3s', // Add a CSS transition for smooth effect
                                                                            }}
                                                                                onMouseEnter={(e) => {
                                                                                    e.currentTarget.style.opacity = 0.7; // Reduce opacity on hover
                                                                                    e.currentTarget.style.background = '#fff'; // Reduce opacity on hover
                                                                                    // Reduce opacity on hover
                                                                                }}
                                                                                onMouseLeave={(e) => {
                                                                                    e.currentTarget.style.opacity = 0;

                                                                                }}
                                                                            >
                                                                                <Img_view
                                                                                    playbtn={<AiOutlinePlayCircle className='text-xl cursor-pointer' />}
                                                                                    video_pro={<div key={index} className="relative flex justify-center items-center w-full h-[280px]"  >
                                                                                        <video controls className="w-full h-full">
                                                                                            <source src={video_src} type="video/mp4" />
                                                                                            Your browser does not support the video tag.
                                                                                        </video> </div>}
                                                                                    video_name={video.name} />
                                                                            </div>

                                                                            <div style={{ fontSize: '20px', position: 'absolute', zIndex: 10, right: -8, top: -9 }}>
                                                                                <HiX className="cursor-pointer  text-base" onClick={() => handleDeleteVideo(index)} />
                                                                            </div>
                                                                        </div>
                                                                    )
                                                                })}
                                                        </div>
                                                    </div>

                                                </TabContent>
                                            </div>
                                        </Tabs>
                                    </div>
                                </FormContainer>


                                <div className='mt-3' style={{ width: "100%", display: "flex", justifyContent: "end", gap: 3 }}>

                                    <Button variant="solid" type={'submit'}
                                        loading={isSubmitting}
                                        style={{ width: "88px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" }}
                                    >
                                        <b>
                                            Update
                                        </b>
                                    </Button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div >
        </>
    );
};

export default Upd_media;
