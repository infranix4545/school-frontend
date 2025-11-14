import { Card, Checkbox } from "components/ui";
import React, { useEffect, useState } from "react";
import { MdOutlineCancel } from "react-icons/md";
import { useSelector } from "react-redux";
import { get_all_master_subjects, get_all_subjects } from "services/SchoolService";
const ClassBox = ({ update_data, selectedQualifications, setSelectedQualifications, checkboxList, setcheckboxList, setSelectedSubjects, selectedSubjects, values }) => {
    const [class_data, setclass_data] = useState(useSelector((state) => state.base.class_data.classes));
    const class_option = class_data.map((item) => {
        return { label: item?.class, value: item?.m_class_id }
    })
    const isStaffTypeTwo = values.staff_type == 1;

    const qualificationOptions = [
        ...(isStaffTypeTwo ? ["Illiterate", "10th Pass"] : []),
        "Diploma",
        "Bachelor of Arts (BA)",
        "Bachelor of Science (B.Sc)",
        "Bachelor of Commerce (B.Com)",
        "Bachelor of Engineering (B.E.)",
        "Bachelor of Technology (B.Tech)",
        "Bachelor of Computer Applications (BCA)",
        "Bachelor of Business Administration (BBA)",
        "Master of Arts (MA)",
        "Master of Science (M.Sc)",
        "Master of Commerce (M.Com)",
        "Master of Engineering (M.E.)",
        "Master of Technology (M.Tech)",
        "Master of Computer Applications (MCA)",
        "Master of Business Administration (MBA)",
        "Ph.D",
        "Other",
    ];
    const [allQualifications, setAllQualifications] = useState(class_option);


    const [filter_value, setfilter_value] = useState('');


    useEffect(() => {
        if (update_data?.id && update_data?.qualifications) {
            const initialList = update_data.qualifications
                .split(",")
                .map((q) => q.trim())
                .filter((q) => q !== ""); // filter out empty strings
            console.log("initialList", initialList);

            if (initialList.length > 0) {
                setcheckboxList(initialList);
            }
        }
    }, [update_data]);


    const filteredList = qualificationOptions.filter((item) =>
        item.toLowerCase().includes(filter_value.toLowerCase())
    );
    const [allSubjects, setAllSubjects] = useState([]);

    const get_all_subjects_data = async () => {
        const param = {
            board_id: 1
        }
        get_all_master_subjects(param)
            .then((res) => {
                const all_data = res?.data?.data?.map((item) => ({
                    label: item?.subject,
                    value: item?.id,
                }));

                setAllSubjects(all_data);
            })
            .catch((err) => {
                console.error(err);
            });
    };

    useEffect(() => {
        get_all_subjects_data();
    }, []);

    const removeMonth = (month) => {
        setcheckboxList((prevMonthArr) =>
            prevMonthArr.filter((item) => item !== month)
        );
    };


    return (
        <>

            <Card
                bodyClass="p-0 m-0 flex flex-col justify-between h-full "
                className="w-full rounded-none border-1 "
            >
                <div className="grid grid-cols-3 gap-4 w-full">

                    <div className="">
                        <div className="relative border border-1">
                            <input
                                id="selectInput"
                                className="ring-0 outline-none block w-full p-1 py-2  text-sm bg-transparent text-gray-500 dark:text-gray-100"
                                placeholder="Choose Qualification here.."
                                onChange={(e) => {
                                    document.querySelector("#selectInput").focus();
                                }}
                            />

                        </div>

                        <div className="max-h-[330px] overflow-y-auto overflow-x-hidden ">
                            <Checkbox
                                className="flex w-full items-center rounded-none px-1 py-[6px] hover:bg-slate-100 cursor-pointer user-select border-b"
                                onChange={() => {
                                    if (checkboxList.length === qualificationOptions.length) {
                                        setcheckboxList([]);
                                    } else {
                                        setcheckboxList([...qualificationOptions]);
                                    }
                                }}
                                checked={checkboxList.length === qualificationOptions.length}
                            >
                                All
                            </Checkbox>

                            <Checkbox.Group
                                className="w-full px-0 pt-[6px]"
                                vertical
                                value={checkboxList}
                                onChange={(e) => {
                                    if (e.length === qualificationOptions.length) {
                                        setcheckboxList([...qualificationOptions]);
                                    } else {
                                        setcheckboxList(e);
                                    }
                                }}
                            >
                                {filteredList.map((item, index) => (
                                    <Checkbox
                                        key={index}
                                        value={item}
                                        className="mt-[-6px] border-b py-[6px] pl-1 w-full hover:bg-slate-100 cursor-pointer user-select"
                                    >
                                        {item}
                                    </Checkbox>
                                ))}
                            </Checkbox.Group>
                        </div>
                    </div>
                    {isStaffTypeTwo &&
                        <div className="">
                            <div className="relative border border-1">
                                <input
                                    id="selectInput"
                                    className="ring-0 outline-none block w-full p-1 py-2 text-sm bg-transparent text-gray-500 dark:text-gray-100"
                                    placeholder="Choose Class here.."
                                    onChange={(e) => {
                                        document.querySelector("#selectInput").focus();
                                    }}
                                />
                            </div>

                            <div className="max-h-[330px] overflow-y-auto overflow-x-hidden  border border-1">
                                <Checkbox
                                    className="flex w-full items-center rounded-none px-1 py-[6px] hover:bg-slate-100 cursor-pointer user-select border-b"
                                    onChange={() => {
                                        if (selectedQualifications.length === allQualifications.length) {
                                            setSelectedQualifications([]);
                                        } else {
                                            setSelectedQualifications(allQualifications.map((q) => q.value));
                                        }
                                    }}
                                    checked={selectedQualifications.length === allQualifications.length}
                                >
                                    All
                                </Checkbox>

                                <Checkbox.Group
                                    className="w-full pt-[2px] grid "
                                    value={selectedQualifications}
                                    onChange={(e) => {
                                        setSelectedQualifications(e);
                                    }}
                                >
                                    {allQualifications.map((item, index) => (
                                        <Checkbox
                                            key={index}
                                            value={item.value}
                                            className="border-b py-[6px] pl-1 hover:bg-slate-100 cursor-pointer user-select"
                                        >
                                            {item.label}
                                        </Checkbox>
                                    ))}
                                </Checkbox.Group>
                            </div>

                        </div>}
                    {isStaffTypeTwo &&
                        <div className="">
                            <div className="relative border border-1">
                                <input
                                    id="selectInput"
                                    className="ring-0 outline-none block w-full p-1 py-2 border-b border-solid text-sm bg-transparent text-gray-500 dark:text-gray-100"
                                    placeholder="Choose Subjects here.."
                                    onChange={(e) => {
                                        document.querySelector("#selectInput").focus();
                                    }}
                                />

                            </div>

                            <div className="max-h-[330px] overflow-y-auto overflow-x-hidden ">
                                <Checkbox
                                    className="flex w-full items-center rounded-none px-1 py-[6px] hover:bg-slate-100 cursor-pointer user-select border-b"
                                    onChange={() => {
                                        if (selectedSubjects.length === allSubjects.length) {
                                            setSelectedSubjects([]);
                                        } else {
                                            setSelectedSubjects(allSubjects.map((item) => item.value));
                                        }
                                    }}
                                    checked={selectedSubjects.length === allSubjects.length}
                                >
                                    All
                                </Checkbox>

                                <Checkbox.Group
                                    className="w-full px-0 pt-[6px]"
                                    vertical
                                    value={selectedSubjects}
                                    onChange={(e) => {
                                        setSelectedSubjects(e);
                                    }}
                                >
                                    {allSubjects.map((item) => (
                                        <Checkbox
                                            key={item.value}
                                            value={item.value}
                                            className="mt-[-6px] border-b py-[6px] pl-1 w-full hover:bg-slate-100 cursor-pointer user-select"

                                        >
                                            {item.label}
                                        </Checkbox>
                                    ))}
                                </Checkbox.Group>
                            </div>
                        </div>
                    }
                </div>

            </Card>
            <div
                className="w-full rounded-none border-1 h-full mt-6 "
            >
                <div className="grid grid-cols-3 gap-4 w-full">
                    <div className="bg-white ">
                        <fieldset className="border border-2 border-dashed rounded-md px-4 py-2">
                            <legend className="font-semibold text-[15px] px-2">
                                Selected  Qualification
                            </legend>
                            <div className="flex flex-wrap gap-2 py-2">
                                {checkboxList?.map((item, index) => (
                                    <span
                                        key={index}
                                        className="text-md flex items-center text-gray-700 bg-gray-100 px-3 py-1 rounded-md text-[14px] shadow-sm"
                                    >
                                        <MdOutlineCancel
                                            onClick={() => removeMonth(item)}
                                            className="mr-2 text-red-500 cursor-pointer"
                                        />
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </fieldset>
                    </div>
                    {isStaffTypeTwo &&
                        <div className="bg-white ">
                            <fieldset className="border border-2 border-dashed rounded-md px-4 py-2">
                                <legend className="font-semibold text-[15px] px-2">
                                    Selected    Classes
                                </legend>
                                <div className="flex flex-wrap gap-2 py-2">
                                    {selectedQualifications?.map((item, index) => (
                                        <span
                                            key={index}
                                            className="text-md flex items-center text-gray-700 bg-gray-100 px-3 py-1 rounded-md text-[14px] shadow-sm"
                                        >
                                            <MdOutlineCancel
                                                onClick={() => setSelectedQualifications((prevMonthArr) =>
                                                    prevMonthArr.filter((el) => el !== item)
                                                )}
                                                className="mr-2 text-red-500 cursor-pointer"
                                            />
                                            {allQualifications.find((el) => el.value === item)?.label}

                                        </span>
                                    ))}
                                </div>
                            </fieldset>
                        </div>
                    }
                    {isStaffTypeTwo &&
                        <div className="bg-white ">
                            <fieldset className="border border-2 border-dashed rounded-md px-4 py-2">
                                <legend className="font-semibold text-[15px] px-2">
                                    Selected Subjects
                                </legend>
                                <div className="flex flex-wrap gap-2 py-2">
                                    {selectedSubjects?.map((item, index) => (
                                        <span
                                            key={index}
                                            className="text-md flex items-center text-gray-700 bg-gray-100 px-3 py-1 rounded-md text-[14px] shadow-sm"
                                        >
                                            <MdOutlineCancel
                                                onClick={() => setSelectedSubjects((prevMonthArr) =>
                                                    prevMonthArr.filter((el) => el !== item)
                                                )}
                                                className="mr-2 text-red-500 cursor-pointer"
                                            />
                                            {allSubjects.find((el) => el.value === item)?.label}

                                        </span>
                                    ))}
                                </div>
                            </fieldset>
                        </div>
                    }
                </div>

            </div>

        </>
    )
}
export default ClassBox