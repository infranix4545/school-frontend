import axios from 'axios';
import { Button, Input } from 'components/ui'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { import_school_students_api } from 'services/SchoolService';
import * as XLSX from "xlsx";
import CryptoJS from 'crypto-js';
import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';
import { BASE_URL, IMG_PREFIX } from 'constants/api.constant';
import { renameFile } from 'utilities/Rename_file';
import OpenNotification from 'utilities/ToastNotification';

const Import_comp = () => {
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const db_name = parsed_user_data.db_name;
    const class_data = useSelector((state) => state.base.class_data.classes);
    const prefix_data = getKeyData("px")

    function get_prefixs(data, type) {
        if (data?.length > 0 && data) {
            let filteredData = data?.filter((item) => item?.type == type);

            if (filteredData && filteredData.length > 0) {
                let updatedItem = {
                    ...filteredData[0],
                    digits: filteredData[0].digit_count,
                    start: filteredData[0].starts_with,
                };
                delete updatedItem.digit_count;
                delete updatedItem.starts_with;
                return updatedItem;
            } else {
                return {};
            }
        }
    }
    const ST_PREFIX = get_prefixs(prefix_data, "ST_PREFIX");
    const [st_prefix, setst_prefix] = useState({
        start: ST_PREFIX?.start || 0,
        digits: ST_PREFIX?.digits || 0,
        prefix: ST_PREFIX?.prefix || "",
    });
    const [city, setcity] = useState('');
    const [state, setstate] = useState('');
    const [student_xl, setstudent_xl] = useState([]);
    const [photos_zip, setphotos_zip] = useState(null);
    const [photos_uploaded, setphotos_uploaded] = useState(false);
    const [loading, setloading] = useState(false);
    const get_school_details = localStorage.getItem("school_details");
    // console.log("get_school_details", get_school_details);

    const get_st_prefix_data = () => {
        axios.get(BASE_URL + IMG_PREFIX + db_name + "/" + db_name + ".json").then((res) => {

            setst_prefix({
                start: res.data.st_prefix?.start || 0,
                digits: res.data.st_prefix?.digits || 0,
                prefix: res.data.st_prefix?.prefix || '',
            });
            setcity(res.data.city)
            setstate(res.data.state)
        }).catch((err) => {
            console.log({ err });
        })
    };

    // useEffect(get_st_prefix_data, []);


    const get_excel_data = (file) => {
        let newArr = [];
        let i = 0;
        const promise = new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsArrayBuffer(file);
            reader.onload = (e) => {
                const bufferArr = e.target.result;
                const wb = XLSX.read(bufferArr, { type: "buffer", cellDates: true, dateNF: "dd/mm/yy" });
                const wsname = wb.SheetNames[0];
                const ws = wb.Sheets[wsname];
                const data = XLSX.utils.sheet_to_json(ws, {
                    raw: false,      // Ensures dates are parsed to a readable format
                    dateNF: 'yyyy-mm-dd' // Date format to be used
                });
                resolve(data);
                let a = 0;
                let b = 629;
                // console.log(Math.ceil(data.length/629));
                data.slice(0, Math.ceil(data.length / 629)).map((item) => {
                    a = parseInt(a);
                    b = parseInt(b);
                    i++;
                    if (b >= data.length) {
                        i = i;
                    }
                    a = a + 629;
                    b = b + 629;
                })
            };
            reader.onerror = (err) => {
                reject(err)
            }
        })
        promise.then((d) => {
            console.log({ d });
            setstudent_xl(d);
        })
    }
    const [ziploading, setziploading] = useState(false)
    const upload_zip = (file) => {
        setziploading(true);
        const new_file = renameFile(file, db_name + '~st_zip.zip');
        const form_uri = new FormData();
        form_uri.append("zip-file", new_file);
        axios.post(BASE_URL + 'upload-zip-file', form_uri).then((res) => {
            OpenNotification('success', 'Students successfully imported!');
            setziploading(false);
            // alert('Successfully imported');
            console.log(res.data);
        }).catch((err) => {
            console.log(err);
        })
    };
    const updatedClasses = class_data?.map(item => ({
        ...item,
        class_name: item.class
    }));

    const upload_students = () => {
        if (student_xl?.length > 0) {
            const fee_setting_data = getKeyData("fs");

            setloading(true);
            import_school_students_api({ insert_data: student_xl, class_data: updatedClasses, st_prefix, city, state, photos_uploaded, fee_setting_data }).then((res) => {

                // if (photos_zip) {
                //     upload_zip(photos_zip);
                // }
                // else {
                OpenNotification('success', 'Students successfully imported!');

                setloading(false);
                // alert('Successfully imported');
                // }
            }).catch((err) => {
                setziploading(false);
                console.log(err);
            })
        }
        else {
            OpenNotification('danger', 'Please select an excel file!')
        }
    }


    return (
        <div className='w-full'>
            <b>Upload student data file (in xls format)</b>
            <div className="flex items-center justify-between w-full gap-4 mt-2 mb-4">
                <Input
                    type="file"
                    onChange={(e) => {
                        get_excel_data(e.target.files[0]);
                    }}
                // className="w-full max-w-sm"
                />
                <Button
                    variant="solid"
                    onClick={upload_students}
                    loading={loading}
                    disabled={student_xl.length == 0}
                >
                    Upload
                </Button>
            </div>

            <b className=''>Upload student profile picture (in zip format with scholar number)</b>
            <div className="flex items-center justify-between w-full gap-4 mt-2 mb-4">

                <Input type="file"
                    className="mt-0"
                    accept=".zip"
                    onChange={(e) => {
                        setphotos_zip(e.target.files[0]);
                        setphotos_uploaded(true);
                    }}
                />
                <Button
                    variant="solid"
                    onClick={() => {
                        upload_zip(photos_zip);
                    }}
                    loading={ziploading}
                    disabled={photos_zip == null}
                >
                    Upload
                </Button>
                {/* </div> */}
            </div>
        </div>
    )
}

export default Import_comp