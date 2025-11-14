import React, { useEffect, useState } from 'react'
import SubjectTable from './subjectTable'
import { Button, Select } from 'components/ui'
import AddSubjectModel from './addSubjectModel'
import { useDispatch, useSelector } from 'react-redux'
import { setSubjects, setsubClass_id } from 'store/base/subjectSlice'
import { get_subjects_api } from 'services/SchoolService'
import { useLocation } from 'react-router-dom'

const Chaptermaster = () => {
    const [class_id, setclass_id] = useState(0);
    const dispatch = useDispatch();
    const route_data = useLocation()
    // console.log(route_data?.state?.route_class_id);

    const class_data = useSelector((state) => state.base.class_data.classes);
    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id
        }
    })

    const get_subjects = (id) => {

        get_subjects_api({
            class_id: JSON.stringify(id)
        }).then((res) => {
            dispatch(setSubjects(res.data.rows));
            console.log({ id, res });
        }).catch((err) => {
            console.log(err);
        })
    }

    const { sub_class_id } = useSelector((state) => state.base.subject_data);

    useEffect(() => {
        if (route_data?.state?.route_class_id) {
            dispatch(setsubClass_id(route_data?.state?.route_class_id));
        } else {
            dispatch(setsubClass_id(0));
        }
        dispatch(setSubjects([]));
    }, [])


    return (
        <div className='grid grid-cols-10 px-6 pt-4'>
            <div className='col-span-10'>
                <div className="  flex justify-between items-center my-3">
                    <Select
                        size="sm"
                        className="w-40"
                        placeholder="Select Class"
                        options={class_options}
                        value={sub_class_id ? class_options.filter((item) => { return item.value == sub_class_id }) : ""}
                        onChange={(e) => {
                            dispatch(setsubClass_id(e.value));
                            get_subjects(e.value);
                        }}
                    >
                    </Select>
                    <div>
                        <AddSubjectModel get_subjects={get_subjects} />
                    </div>
                </div>
                <SubjectTable get_subjects={get_subjects} />
            </div>


        </div >
    )
}
export default Chaptermaster
