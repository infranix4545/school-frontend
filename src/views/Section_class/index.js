import React, { useEffect, useState } from 'react'

import NavHeading from "utilities/NavHeading";

import SectionTable from './SectionTable';
import SectionModel from './SectionModel';
import { Button } from 'components/ui';
import { setClasses } from 'store/base/classSlice';
import { Get_classes } from 'utilities/Get_classes';
import { useDispatch, useSelector } from 'react-redux';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';
import CryptoJS from 'crypto-js';



const Section_class = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const { db_name } = parsed_user_data;

    const [dialogIsOpen, setIsOpen] = useState(false)
    const [update_data, setupdate_data] = useState({});

    const func = (param_data) => {
        dispatch(setClasses(param_data));
    }

    useEffect(() => {
        Get_classes(db_name, func);
    }, []);

    return (
        <>
            <NavHeading heading="ADD CLASSES" />
            <div className='px-4 pt-2'>
                <div className='flex flex-row-reverse my-2'  >
                    <Button size="sm" variant="solid" onClick={() => {
                        setupdate_data('')
                        setIsOpen(true)
                    }
                    }>
                        Add
                    </Button>
                    <SectionModel
                        dialogIsOpen={dialogIsOpen}
                        setIsOpen={setIsOpen}
                        setupdate_data={setupdate_data}
                        update_data={update_data}
                    />
                </div>
                <div>
                    <SectionTable setIsOpen={setIsOpen} setupdate_data={setupdate_data} />
                </div>
            </div>
        </>
    )
}

export default Section_class