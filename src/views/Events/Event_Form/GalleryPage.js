import React, { useState } from 'react';
import { Field, Form, Formik } from 'formik';
import { Select, FormItem, FormContainer, Button, Input } from 'components/ui';
import * as Yup from 'yup';
import { HiXCircle } from 'react-icons/hi';
import { useMediaQuery } from '@mui/material';

const validationSchema = Yup.object().shape({
    eventName: Yup.string().required('Event Name is required'),
    // Add more validation rules for other fields if needed
});

const GalleryPage = () => {

    const [selectedPhotos, setSelectedPhotos] = useState([]);
    const [selectedVideos, setSelectedVideos] = useState([]);
    const matches = useMediaQuery(`(max-width:1024px)`)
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
        // Create a copy of the img_date array without the photo at the specified index
        const updatedImgDate = [...selectedPhotos];
        updatedImgDate.splice(index, 1);
        setSelectedPhotos(updatedImgDate);
    };

    return (
        <>
            <div className="col-span-1 bg-white p-4 pb-20">
                <div className="">
                    <Formik
                        initialValues={{
                            eventName: '', // Initialize with an empty string or your initial value
                            // Add more initial values for other fields if needed
                        }}
                        validationSchema={validationSchema}
                        onSubmit={(values, actions) => {
                            // Handle form submission if needed
                        }}
                    >
                        {({ touched, errors, isSubmitting }) => (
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
                                    onChange={(e) => handleVideoUpload(e)}
                                />
                                <div className="flex gap-2 justify-between ">

                                    {/* className="col-span-1 flex order-1 sm:order-2 sm:flex-row-reverse " */}
                                    <FormContainer className="">
                                        <FormItem className=" mb-0 lg:mb-4" style={{ margin: '0' }}>
                                            <Field name="img_logo">
                                                {({ field, form }) => (
                                                    <div
                                                        className="my-0 py-[12px] px-5 w-full
                                                     border-2
                                                      cursor-pointer
                                                     rounded-md "
                                                        onClick={() => handleVideoClick('videoInput')}
                                                        variant="outlined"
                                                        size="sm"
                                                    >
                                                        Upload Video
                                                    </div>
                                                )}
                                            </Field>
                                        </FormItem>
                                    </FormContainer>
                                    {/* "col-span-1 flex order-1 sm:order-2 sm:flex-row-reverse mr-[10px]" */}
                                    <FormContainer className="">
                                        <FormItem className=" lg:mb-4" style={{ margin: '0' }}>
                                            <Field name="img_logo">
                                                {({ field, form }) => (
                                                    <div
                                                        className="my-0 py-[12px] px-5 w-full
                                                    border-2
                                                     cursor-pointer
                                                    rounded-md "
                                                        onClick={handlePhotoClick}
                                                        variant="outlined"
                                                        size="sm"
                                                    >
                                                        Upload Photo
                                                    </div>
                                                )}
                                            </Field>
                                        </FormItem>
                                    </FormContainer>
                                </div>
                                <FormContainer className={matches ? "ml-2 mr-[8px] mt-2" : ""}>
                                    <FormItem
                                        label="Event Name"
                                        className="mb-4"
                                        style={{ margin: '0' }}
                                    >
                                        <Field name="eventName" placeholder="Event Name" component={Input} />
                                    </FormItem>
                                    {touched.eventName && errors.eventName && (
                                        <div className="text-red-600">{errors.eventName}</div>
                                    )}
                                </FormContainer>

                                <div className="max-h-[380px] overflow-auto">

                                    <div className="selected-photos flex items-center justify-center flex-wrap w-[500px]  mx-auto bg-[#f8f8f8] ">

                                        {selectedPhotos.length > 0 &&
                                            selectedPhotos.map((photo, index) => (
                                                <div key={index} className="relative w-[90px] h-[90px] m-2 py-2">

                                                    <img className="w-[80px] h-[80px]" src={URL.createObjectURL(photo)} alt={`Photo ${index}`} />
                                                    <div style={{ fontSize: "20px", position: 'absolute', zIndex: 10, right: 2, top: -2 }}>
                                                        <HiXCircle className='text-red-700   cursor-pointer' onClick={() => handleDeletePhoto(index)} />
                                                    </div>
                                                </div>
                                            ))}
                                    </div>

                                    <div className="selected-videos flex flex-wrap mx-auto w-[500px] ">
                                        {selectedVideos.length > 0 &&
                                            selectedVideos.map((video, index) => (
                                                <div key={index} className="relative  w-[150px] h-[120px] m-2 py-2">
                                                    <video controls className=" w-[140px] h-[110px]">
                                                        <source src={URL.createObjectURL(video)} type="video/mp4" />
                                                        Your browser does not support the video tag.
                                                    </video>
                                                    <div style={{ fontSize: "20px", position: 'absolute', zIndex: 10, right: 2, top: -6 }}>
                                                        <HiXCircle className='text-red-700   cursor-pointer' onClick={() => handleDeleteVideo(index)} />
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                </div>

                                <div className={matches ? 'float-right mt-4  mr-[8px]' : "float-right mt-4 "}>
                                    <span
                                        className="py-[12px] px-5 w-full
                                    outline-2 bg-[#4f46e5]
                                     text-[#fff] cursor-pointer
                                     rounded-md text-xs font-semibold"

                                        size="sm">
                                        Save
                                    </span>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </>
    );
};

export default GalleryPage;
