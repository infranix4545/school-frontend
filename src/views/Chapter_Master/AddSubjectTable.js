import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdOutlinePostAdd } from "react-icons/md";
import { Button, Dialog, Tooltip } from "components/ui";
import { FaEdit } from "react-icons/fa";
import { get_class_subjects_table_api, get_subjects_api } from "services/SchoolService";
import { setsubClass_id, setSubjects } from "store/base/subjectSlice";
import { useDispatch, useSelector } from "react-redux";
import AddSubjectModel from "./addSubjectModel";
import AddSubjectForm from "./addSubjectForm";
const AddSubjectTable = () => {
    const navigate = useNavigate();
    const handleAddChapter = (classId) => {
        navigate("/master_subject_table");
    };
    const [data, setData] = useState([])
    const get_data = () => {
        get_class_subjects_table_api().then((res) => {
            setData(res?.data?.rows)
        }).catch((err) => {
            console.error(err);
        })
    }
    useEffect(() => {
        get_data()
    }, [])
    const dispatch = useDispatch();
    const get_subjects = (id) => {
        get_subjects_api({
            class_id: JSON.stringify(id)
        }).then((res) => {
            dispatch(setSubjects(res.data.rows));
        }).catch((err) => {
            console.log(err);
        })
    }

    const [dialogIsOpen, setIsOpen] = useState(false)
    const onDialogClose = (e) => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = (e) => {
        setIsOpen(false)
    }
    const { sub_class_id } = useSelector((state) => state.base.subject_data);

    return (
        <>
            <div className="flex items-center justify-between px-6 py-2 bg-white border-b">
                <span style={{ fontSize: "18px", color: "#6E7176" }}>
                    Records {"(" + data?.length + ")"}
                </span>
            </div>
            <div className="overflow-y-auto px-1">
                <table className="min-w-full  text-sm">
                    <thead className="sticky top-0 bg-gray-100 z-10 border-b border-gray-300">
                        <tr>
                            <th className="px-3 py-2 text-center w-10">#</th>
                            <th className="px-3 py-2 text-center">Class</th>
                            <th className="px-3 py-2 text-left">Subjects</th>
                            <th className="px-3 py-2 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="border-b bg-white">
                        {data?.map((item, index) => {
                            return (
                                <>
                                    <tr className="border-b">
                                        <td className="px-3 py-2 text-center">{index + 1}</td>
                                        <td className="px-3 py-2 text-center">{item?.class_name}</td>
                                        <td className="px-3 py-2">
                                            {item?.subjects}
                                        </td>
                                        <td className="px-3 py-2">
                                            <div className="flex justify-center items-center gap-1">
                                                <Tooltip title={"Add Subjects"}>
                                                    <MdOutlinePostAdd
                                                        size={25}
                                                        className="cursor-pointer"
                                                        onClick={() => {
                                                            dispatch(setsubClass_id(item?.class_id));
                                                            get_subjects(item?.class_id);
                                                            setIsOpen(true)
                                                        }}
                                                    />
                                                </Tooltip>
                                                <Tooltip title={"Edit Subjects"}>
                                                    <FaEdit size={21} className="cursor-pointer" onClick={() => {
                                                        navigate("/master_subject_table", {
                                                            state: {
                                                                route_class_id: item?.class_id
                                                            }
                                                        });
                                                        get_subjects(item?.class_id);
                                                    }} />
                                                </Tooltip>
                                            </div>
                                        </td>

                                    </tr>

                                </>
                            )
                        })}

                    </tbody>

                </table>

            </div>
            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
            >
                <h5 className="mb-4">Add Subject</h5>
                <AddSubjectForm class_id={sub_class_id} get_subjects={get_subjects} onDialogOk={() => {
                    setIsOpen(false)
                    get_data()
                }} />
            </Dialog>
        </>
    );
};

export default AddSubjectTable;
