import { FormContainer, FormItem, Input } from 'components/ui'
import Compressor from 'compressorjs';
import { BASE_URL } from 'constants/api.constant';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';
import React, { useEffect, useState } from 'react'
import { FcImageFile } from 'react-icons/fc';
import { HiOutlinePlus, HiOutlinePlusCircle, HiXCircle } from 'react-icons/hi';
import { useSelector } from 'react-redux';
import { get_locations_api, submit_locations_api } from 'services/SchoolService';
import Img_cropper from 'utilities/Img_cropper';
import { convert_into_base64 } from 'utilities/Rename_file';
import { decryptData } from 'utilities/Store_data';
import OpenNotification from 'utilities/ToastNotification';
import { CleanNumText } from 'utilities/remove_special_chars';
import Image_Form from 'views/School/School_registration/Components/Basic_Info_Form/Image_Form';

const Location_form = ({ setsubmit_func }) => {

    const [coverImg, setcoverImg] = useState('');
    const [selected_img, setselected_img] = useState('');
    const [isOpen, setisOpen] = useState(false);
    const [crop_func, setcrop_func] = useState(() => () => { });

    const location_obj = { location_name: '', address: '', phone: '', email: '' };
    const [location_arr, setlocation_arr] = useState([location_obj]);
    const [stored_arr, setstored_arr] = useState([]);

    const upd_location_arr = (ind, key, value) => {
        const new_arr = location_arr.map((el, index) => {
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

        setlocation_arr(new_arr);
    };

    const add_more_item = () => {
        setlocation_arr([
            ...location_arr,
            location_obj
        ])
    };

    const delete_item = (index) => {
        setlocation_arr(location_arr.filter((li, ind) => {
            return ind != index
        }))
    };
    const arr_length = location_arr?.length - 1;
    const single_arr_length_flag = location_arr?.length == 1;

    const submit_values = () => {

        const l_arr = location_arr.filter((el) => {
            return (el.address != '') && (el.email != '') && (el.location_title != '')
        });

        const insert_data = l_arr.filter((el) => {
            return !(el?.id > 0);
        });

        const upd_data = l_arr.filter((el) => {
            return (el?.id > 0);
        });

        const l_ids = upd_data.map((el) => {
            return el.id
        });

        const del_data = stored_arr.filter((el) => {
            return !(l_ids.includes(el.id))
        }).map((li) => {
            return li.id
        });

        submit_locations_api({ insert_data, upd_data, del_data }).then((res) => {
            // console.log({ res });
            OpenNotification('success', 'Successfully submitted links!');
            get_locations();
        }).catch((err) => {
            console.log({ err });
            OpenNotification('danger', 'Some error occurred!');
        });
    };

    const get_locations = () => {
        get_locations_api().then((res) => {
            // console.log({ res });
            setlocation_arr([
                ...res.data.m_locations_resp,
                location_obj
            ]);
            setstored_arr(res.data.m_locations_resp);
        }).catch((err) => {
            console.log({ err });
            OpenNotification('danger', 'Some error occurred!');
        });
    }

    useEffect(() => {
        setsubmit_func(() => () => {
            submit_values();
        });
    }, [location_arr]);

    useEffect(get_locations, []);

    return (
        <>
            {
                location_arr.map((el, index) => {
                    return (
                        <div key={index} className='w-[49%] mt-2 relative'>
                            <div style={{
                                width: "100%",
                                border: "2px dashed #c9c9c9",
                                padding: "20px 20px 0px 20px",
                                borderRadius: "8px",
                                display: "flex",
                                flexDirection: "column",
                                gap: "2"
                            }}>
                                <FormContainer
                                    className="w-full"
                                >
                                    <FormItem
                                        label="Location Name"
                                        className="w-full"
                                    >
                                        <Input
                                            className="w-full"
                                            value={el.location_name}
                                            onChange={(e) => {
                                                upd_location_arr(index, 'location_name', e.target.value);
                                            }}
                                        />
                                    </FormItem>
                                </FormContainer>
                                <FormContainer
                                    className="w-full mt-[-20px]"
                                >
                                    <FormItem
                                        label="Address"
                                        className="w-full"
                                    >
                                        <Input
                                            className="w-full"
                                            textArea
                                            value={el.address}
                                            onChange={(e) => {
                                                upd_location_arr(index, 'address', e.target.value);
                                            }}
                                        />
                                    </FormItem>

                                </FormContainer>
                                <FormContainer
                                    className="w-full flex items-center gap-3  mt-[-20px]"
                                >
                                    <FormItem
                                        label="Phone"
                                        className="w-1/2"
                                    >
                                        <Input
                                            className="w-full"
                                            value={el.phone}
                                            maxLength={10}
                                            onChange={(e) => {
                                                upd_location_arr(index, 'phone', CleanNumText(e.target.value));
                                            }}
                                        />
                                    </FormItem>
                                    <FormItem
                                        label="Email"
                                        className="w-1/2"
                                    >
                                        <Input
                                            className="w-full"
                                            value={el.email}
                                            onChange={(e) => {
                                                upd_location_arr(index, 'email', e.target.value);
                                            }}
                                        />
                                    </FormItem>

                                </FormContainer>
                            </div>
                            {
                                (index == arr_length) &&
                                <div onClick={add_more_item}
                                    className='absolute bottom-[-25px] right-0 flex items-center justify-end gap-1 cursor-pointer hover:underline'>
                                    <span>Add More</span>
                                    <HiOutlinePlusCircle size={20} />
                                </div>
                            }
                            {!single_arr_length_flag &&
                                <div onClick={() => delete_item(index)}
                                    className='absolute top-[-8px] right-[-8px] flex items-center justify-end gap-1 cursor-pointer hover:underline'>
                                    <HiXCircle size={25} />
                                </div>
                            }
                        </div>
                    )
                })
            }
        </>
    )
}

export default Location_form