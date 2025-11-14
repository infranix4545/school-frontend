import React, { useEffect, useState } from 'react';
import { Field, Form, Formik } from 'formik';
import { Select, FormItem, FormContainer, Button, Input, DatePicker, Radio, Checkbox, Dialog, Tooltip, TimeInput } from 'components/ui';
import * as Yup from 'yup';
import { HiX } from 'react-icons/hi';
import { useMediaQuery } from '@mui/material';
import correct from 'assets/images/checked.png'
import video_back from 'assets/images/video_back.jpg'
import { AiFillEye, AiOutlinePlayCircle } from 'react-icons/ai';
import { BsCheck, BsFillCloudUploadFill } from 'react-icons/bs';
import OpenNotification from 'utilities/ToastNotification';
import { BASE_URL, IMG_PREFIX } from 'constants/api.constant';
import { update_event_gallery_api } from 'services/SchoolService';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import { useSelector } from 'react-redux'
import CryptoJS from 'crypto-js';
import { add_days } from 'utilities/Inc_dec_days';
import Img_cropper from 'utilities/Img_cropper';
import { FcImageFile } from "react-icons/fc";
import { convert_into_base64 } from "utilities/Rename_file";
import Compressor from "compressorjs";
import Image_Form from 'views/School/School_registration/Components/Basic_Info_Form/Image_Form';
const validationSchema = Yup.object().shape({
    title: Yup.string().required(' '),
    event_date: Yup.string().required(' ')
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





const Upd_GalleryPage = ({ setIsOpen, get_event_gallery, initialData, setupd_data, onDialogClose }) => {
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

    const handlePhotoUpload = (e) => {
        const files = Array.from(e.target.files);
        const newPhoto = files.filter((file) => {
            return !selectedPhotos.some((selectedPhoto) => selectedPhoto.name === file.name);
        });
        setSelectedPhotos([...selectedPhotos, ...newPhoto]);
        if (!cover_photo) {
            setcover_photo(newPhoto[0].name.replace(' ', ''));
        }
    };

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
            const newFileName = initialData.id + '~' + db_name + '~' + type + '~' + files[i].name.replace(' ', '');
            formData.append('files', new File([files[i]], newFileName));
            // formData.append('files', files[i]);
        };
        const response = await fetch(BASE_URL + `/upload-gallery-pics?maxFiles=${files.length}`, {
            method: 'POST',
            body: formData
        });
        OpenNotification('success', 'Successfully updated event gallery');
        setupd_data([]);
        setSubmitting(false);
        get_event_gallery();
        setIsOpen(false);
        console.log(response);
    }

    useEffect(() => {
        const photos = initialData.event_media.filter((el) => {
            return el.media_type == 1
        });
        const videos = initialData.event_media.filter((el) => {
            return el.media_type == 2
        });
        setcover_photo(initialData.cover_photo != 'dummy.png' ? initialData.cover_photo : '');
        setSelectedPhotos(photos.map((li) => {
            return {
                ...li,
                name: li.media_name
            }
        }));
        setSelectedVideos(videos.map((li) => {
            return {
                ...li,
                name: li.media_name
            }
        }));
        console.log({ initialData, photos, videos });
    }, [initialData])

    const initial_documents = initialData.event_media.map((li) => {
        return li.media_name
    })


    const upd_event_gallery = (values, setSubmitting) => {
        // const files = [...selectedVideos, ...selectedPhotos];
        // if (files.length > 0) {
        setSubmitting(true);
        // const selected_document_names = files.map((li) => {
        //     return li.name
        // })
        // const new_documents = files.filter((li) => {
        //     return !initial_documents.includes(li.name);
        // });

        // const new_documents_arr = new_documents.length > 0 ?
        //     new_documents.map((el) => {
        //         const mimeType = el.type;
        //         const type = mimeType.startsWith('image/') ? 1 : 2;
        //         return {
        //             event_id: initialData.id,
        //             media_name: el.name,
        //             media_type: type,
        //         }
        //     })
        //     : []

        // const deleted_documents = initialData.event_media.filter((li) => {
        //     return !selected_document_names.includes(li.media_name)
        // });
        update_event_gallery_api({
            ...values,
            deleted_documents: [],
            new_documents_arr: [],
            event_date: add_days(values.event_date, 1),
            event_time: new Date(values.event_time).getHours() + ":" + new Date(values.event_time).getMinutes(),
            cover_img: bio_img

            // cover_photo: selectedPhotos.length > 0 ? cover_photo : 'dummy.png',
            // deleted_documents,
            // new_documents_arr
        }).then((result) => {
            if (result.data.status == 1) {
                // if (new_documents.length > 0) {
                //     add_new_event_gallery_documents(new_documents, setSubmitting);
                // }
                // else {
                OpenNotification('success', 'Successfully updated event gallery');
                setupd_data([]);
                get_event_gallery();
                setSubmitting(false);
                setIsOpen(false);
                // }
            }
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occured')
        })
        // }
        // else {
        //     OpenNotification('danger', 'Select atleat one image or video!');
        // }

    }
    const cover_pic =
        BASE_URL +
        IMG_PREFIX +
        db_name +
        "/Website/Events/" + initialData?.id + '_' + initialData?.title?.replaceAll(/\s+/g, "") + '/' +
        '100x100_' + initialData.cover_photo;


    const [bio_img, setbio_img] = useState(cover_pic);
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
    const base64exists = bio_img.includes("base64");
    const [selected_img, setselected_img] = useState("");
    const [isOpen, setisOpen] = useState(false);
    const [crop_func, setcrop_func] = useState(() => () => { });
    // console.log("initialData", initialData);
    console.log(bio_img);

    return (
        <>
            <div className='px-4 flex justify-between py-3 bg-slate-50  border-t-4'>
                <h5 className="">Update Event</h5>
                <h5 className="flex items-center justify-center cursor-pointer">
                    <HiX onClick={() => {
                        onDialogClose();
                    }} /></h5>
            </div>
            <div className="col-span-1 bg-white rounded-md">
                <div style={{}}>

                </div>
                <div className="m-4 p-2">
                    <Formik
                        initialValues={initialData}
                        validationSchema={validationSchema}
                        onSubmit={(values, { setSubmitting }) => {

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
                                <FormContainer className={matches ? 'ml-2 mr-[8px] mt-2' : ''}>
                                    <div className="flex gap-5">
                                        <FormItem
                                            label="Event Name"
                                            className="w-full mb-3"
                                            style={{ margin: '0' }}
                                            invalid={errors.title && touched.title}
                                            errorMessage={errors.title}
                                        >
                                            <Field
                                                name="title"
                                                placeholder="Event Name"
                                                size="sm"
                                                component={Input}
                                            />
                                        </FormItem>

                                        <FormItem
                                            label="Event Date"
                                            className="w-full mb-3"
                                            style={{ margin: '0' }}
                                            invalid={errors.event_date && touched.event_date}
                                            errorMessage={errors.event_date}
                                        >
                                            <Field name="event_date">
                                                {({ field, form }) => (
                                                    <DatePicker
                                                        // style={{border:"2px solid red"}}
                                                        className={(errors.event_date) ? "border-2 border-red-400 rounded-lg" : ""}
                                                        size="sm"
                                                        placeholder="event date"
                                                        value={field.value}
                                                        onChange={(e) => {
                                                            // console.log(typeof(e));
                                                            form.setFieldValue(field.name, e || '')
                                                        }}
                                                    // onChange={handleDatePickerChange}
                                                    />
                                                )}
                                            </Field>
                                        </FormItem>

                                    </div>
                                </FormContainer>
                                <FormContainer className={matches ? 'ml-2 mr-[8px] mt-2' : ''}>
                                    <div className="flex gap-5">
                                        <FormItem
                                            label="Host Name"
                                            className="w-full mb-3"
                                            style={{ margin: '0' }}
                                            invalid={errors.host_name && touched.host_name}
                                            errorMessage={errors.host_name}
                                        >
                                            <Field
                                                name="host_name"
                                                placeholder="Event Name"
                                                size="sm"
                                                component={Input}
                                            />
                                        </FormItem>

                                        <FormItem
                                            label="Event Time"
                                            className="w-full mb-3"
                                            style={{ margin: '0' }}
                                            invalid={errors.event_time && touched.event_time}
                                            errorMessage={errors.event_time}
                                        >
                                            <Field name="event_time">
                                                {({ field, form }) => (
                                                    <TimeInput
                                                        // style={{border:"2px solid red"}}
                                                        className={(errors.event_time) ? "border-2 border-red-400 rounded-lg" : ""}
                                                        size="sm"
                                                        clearable={false}
                                                        placeholder="event date"
                                                        value={new Date(field.value)}
                                                        onChange={(e) => {
                                                            console.log(e);
                                                            form.setFieldValue(field.name, e || '')
                                                        }}
                                                    // onChange={handleDatePickerChange}
                                                    />
                                                )}
                                            </Field>
                                        </FormItem>
                                    </div>
                                </FormContainer>
                                <FormContainer className={matches ? 'ml-2 mr-[8px] mt-2' : ''}>
                                    <div className="flex gap-5">
                                        <FormItem
                                            label="Description"
                                            className="w-full mb-3"
                                            style={{ margin: '0' }}
                                            invalid={errors.desc && touched.desc}
                                            errorMessage={errors.desc}
                                        >
                                            <Field name="desc">
                                                {({ field, form }) => (
                                                    <Input
                                                        // style={{border:"2px solid red"}}
                                                        textArea
                                                        className={(errors.desc) ? "border-2 border-red-400 rounded-lg" : ""}
                                                        size="sm"
                                                        placeholder="description"
                                                        value={field.value}
                                                        onChange={(e) => {
                                                            console.log(e);
                                                            form.setFieldValue(field.name, e.target.value || '')
                                                        }}
                                                    // onChange={handleDatePickerChange}
                                                    />
                                                )}
                                            </Field>
                                        </FormItem>
                                        <FormItem className="w-full mb-2" label="Location" style={{ margin: '0' }}>
                                            <Field size="sm" name="location" component={Input} placeholder="location" />
                                            <FormItem
                                                className="w-full mt-2"
                                                label="Cover Photo"
                                                style={{ margin: "0" }}
                                            >
                                                <div className="mt-1">
                                                    <Image_Form
                                                        height="140px"
                                                        width="100%"
                                                        Img={bio_img}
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
                                                </div>
                                            </FormItem>
                                        </FormItem>
                                    </div>
                                </FormContainer>
                                <div className='mt-3' style={{ width: "100%", display: "flex", justifyContent: "end", gap: 3 }}>
                                    {/*<div variant="solid" color="red-600"
                                        onClick={() => {
                                            setupd_data([]);
                                        }}
                                        loading={isSubmitting}
                                        style={{ width: "88px", cursor: "pointer", backgroundColor: "red", borderRadius: "5px", color: "#fff", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" }}
                                    >
                                        <b>
                                            Reset
                                        </b>
                                    </div>*/}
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
            </div >
        </>
    );
};

export default Upd_GalleryPage;
