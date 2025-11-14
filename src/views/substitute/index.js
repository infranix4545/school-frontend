import React, { useState, useEffect } from "react";
import NavHeading from "utilities/NavHeading";
import { Tooltip, Button } from "components/ui";
import { HiOutlineFilter } from "react-icons/hi";
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import CollapsibleRow from "./CollapsibleTable";

/** Default data (single source of truth) */
const DEFAULT_LECTURES = [
    {
        id: 1,
        name: "Prashant Singh",
        father: "Ramesh Singh",
        lecture: "Lecture 1",
        subject: "Mathematics",
        alternatives: ["Mrs. Reema", "Mr. Divyansh", "Ms. Richa", "Mr. Abhinav"],
        teacherSlots: [
            { period: "Lecture 1", class: "IV-A", time: "10:30 AM - 11:15 AM", teacher: "", selected: "" },
            { period: "Lecture 2", class: "V-A", time: "11:30 AM - 12:15 PM", teacher: "", selected: "" },

            { period: "Lecture 1", class: "VI-A", time: "10:30 AM - 11:15 AM", teacher: "", selected: "" },
            { period: "Lecture 2", class: "II-A", time: "11:30 AM - 12:15 PM", teacher: "", selected: "" },
            { period: "Lecture 1", class: "VI-A", time: "10:30 AM - 11:15 AM", teacher: "", selected: "" },
            { period: "Lecture 2", class: "II-A", time: "11:30 AM - 12:15 PM", teacher: "", selected: "" },
        ],
    },
    {
        id: 2,
        name: "Reema Pal",
        father: "Manish Pal",
        lecture: "Lecture 2",
        subject: "English",
        alternatives: ["Mr. Prashant", "Ms. Richa", "Mr. Abhinav"],
        teacherSlots: [
            { period: "Lecture 1", class: "VI-A", time: "10:30 AM - 11:15 AM", teacher: "", selected: "" },
            { period: "Lecture 2", class: "II-A", time: "11:30 AM - 12:15 PM", teacher: "", selected: "" },
        ],
    },
    {
        id: 3,
        name: "Prashant Singh",
        father: "Ramesh Singh",
        lecture: "Lecture 1",
        subject: "Mathematics",
        alternatives: ["Mrs. Reema", "Mr. Divyansh", "Ms. Richa", "Mr. Abhinav"],
        teacherSlots: [
            { period: "Lecture 1", class: "IV-A", time: "10:30 AM - 11:15 AM", teacher: "", selected: "" },
            { period: "Lecture 2", class: "V-A", time: "11:30 AM - 12:15 PM", teacher: "", selected: "" },
        ],
    },
    {
        id: 4,
        name: "Reema Pal",
        father: "Manish Pal",
        lecture: "Lecture 2",
        subject: "English",
        alternatives: ["Mr. Prashant", "Ms. Richa", "Mr. Abhinav"],
        teacherSlots: [
            { period: "Lecture 1", class: "VI-A", time: "10:30 AM - 11:15 AM", teacher: "", selected: "" },
            { period: "Lecture 2", class: "II-A", time: "11:30 AM - 12:15 PM", teacher: "", selected: "" },
        ],
    },
    {
        id: 1,
        name: "Prashant Singh",
        father: "Ramesh Singh",
        lecture: "Lecture 1",
        subject: "Mathematics",
        alternatives: ["Mrs. Reema", "Mr. Divyansh", "Ms. Richa", "Mr. Abhinav"],
        teacherSlots: [
            { period: "Lecture 1", class: "IV-A", time: "10:30 AM - 11:15 AM", teacher: "", selected: "" },
            { period: "Lecture 2", class: "V-A", time: "11:30 AM - 12:15 PM", teacher: "", selected: "" },
        ],
    },
    {
        id: 5,
        name: "Reema Pal",
        father: "Manish Pal",
        lecture: "Lecture 2",
        subject: "English",
        alternatives: ["Mr. Prashant", "Ms. Richa", "Mr. Abhinav"],
        teacherSlots: [
            { period: "Lecture 1", class: "VI-A", time: "10:30 AM - 11:15 AM", teacher: "", selected: "" },
            { period: "Lecture 2", class: "II-A", time: "11:30 AM - 12:15 PM", teacher: "", selected: "" },
            { period: "Lecture 1", class: "VI-A", time: "10:30 AM - 11:15 AM", teacher: "", selected: "" },
            { period: "Lecture 2", class: "II-A", time: "11:30 AM - 12:15 PM", teacher: "", selected: "" },
        ],
    },
];

const STORAGE_KEY = "lecturesData_v1";

const normalizeLecture = (lec) => {
    // Ensure required top-level fields exist
    const teacherSlots = Array.isArray(lec.teacherSlots) ? lec.teacherSlots : [];
    const normalizedSlots = teacherSlots.map((s, idx) => ({
        period: s.period ?? `Lecture ${idx + 1}`,
        class: s.class ?? "-",
        time: s.time ?? "-",
        teacher: s.teacher ?? "",
        selected: s.selected ?? "",
    }));

    return {
        id: lec.id ?? Math.random(),
        name: lec.name ?? "Unknown",
        father: lec.father ?? "-",
        lecture: lec.lecture ?? "",
        subject: lec.subject ?? "-",
        alternatives: Array.isArray(lec.alternatives) ? lec.alternatives : [],
        teacherSlots: normalizedSlots,
    };
};

const Substitute = () => {
    const [lectures, setLectures] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                // normalize every lecture
                return Array.isArray(parsed) ? parsed.map(normalizeLecture) : DEFAULT_LECTURES.map(normalizeLecture);
            }
        } catch (e) {
            console.error("Failed reading lecturesData:", e);
        }
        // fallback to defaults (normalized)
        return DEFAULT_LECTURES.map(normalizeLecture);
    });

    const [expanded, setExpanded] = useState(null);

    // Save to localStorage on change
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(lectures));
        } catch (e) {
            console.error("Failed saving lecturesData:", e);
        }
    }, [lectures]);

    // Debug logging so you can inspect data in console
    useEffect(() => {
        console.groupCollapsed("Substitute: lectures snapshot");
        console.log("lectures (count):", lectures.length);
        lectures.forEach((lec) => {
            console.log(`lec.id=${lec.id}`, { name: lec.name, subject: lec.subject, teacherSlots: lec.teacherSlots });
        });
        console.groupEnd();
    }, [lectures]);

    // Expand/collapse
    const toggleExpand = (id) => setExpanded((prev) => (prev === id ? null : id));

    // When teacher selected
    const handleSelectSubstitute = (lectureId, slotIndex, substitute) => {
        setLectures((prev) =>
            prev.map((lec) =>
                lec.id === lectureId
                    ? {
                        ...lec,
                        teacherSlots: lec.teacherSlots.map((slot, i) =>
                            i === slotIndex ? { ...slot, selected: substitute, teacher: substitute } : slot
                        ),
                    }
                    : lec
            )
        );
    };

    // const handleResetData = () => {
    //     if (window.confirm("Reset substitute data to defaults? This will clear saved data.")) {
    //         localStorage.removeItem(STORAGE_KEY);
    //         setLectures(DEFAULT_LECTURES.map(normalizeLecture));
    //         setExpanded(null);
    //         console.log("lecturesData reset to DEFAULT_LECTURES");
    //     }
    // };

    return (
        <>
            <NavHeading heading={"SUBSTITUTE"} />

            <div className="relative h-full pb-28">
                {/* Top Bar */}
                <div className="flex items-center justify-between bg-white p-3 rounded-md">
                    <h2 className="text-base font-semibold text-gray-700" style={{ fontSize: "18px" }}>
                        Record ({lectures.length})
                    </h2>

                    <div className="flex items-center gap-2">
                        <Tooltip title="Filter">
                            <Button size="sm" variant="outline" className="flex items-center gap-2 border border-gray-300 hover:bg-gray-100">
                                <HiOutlineFilter size={24} />
                            </Button>
                        </Tooltip>

                        {/* Reset button for easy debugging */}
                        {/* <Button size="sm" variant="outline" onClick={handleResetData} className="ml-2">
                            Reset Data
                        </Button> */}
                    </div>
                </div>

                {/* Main Table */}
                <div className="overflow-hidden bg-white border rounded-md mt-3">
                    <table className="w-full text-sm border-collapse">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="py-2 px-3 text-left border">#</th>
                                <th className="py-2 px-3 text-center border">Name</th>
                                <th className="py-2 px-3 text-center border">Father</th>
                                <th className="py-2 px-3 text-center border">Assigned Teacher</th>
                            </tr>
                        </thead>

                        <tbody>
                            {lectures.map((lec, index) => (
                                <React.Fragment key={lec.id}>
                                    <tr className="hover:bg-gray-50 border-t">
                                        <td className="py-2 px-3 border text-left">{index + 1}</td>

                                        <td
                                            className="py-2 px-3 text-left cursor-pointer flex items-center gap-1"
                                            onClick={() => toggleExpand(lec.id)}
                                        >
                                            {expanded === lec.id ? (
                                                <AiOutlineMinus size={14} className="text-blue-600" />
                                            ) : (
                                                <AiOutlinePlus size={14} className="text-blue-600" />
                                            )}
                                            <span className="py-2 px-3 text-center">{lec.name}</span>
                                        </td>

                                        <td className="py-2 px-3 text-center border">{lec.father}</td>

                                        {/* Assigned Teachers Display */}
                                        <td className="py-2 px-3 text-left border">
                                            {lec.teacherSlots.some((slot) => slot.teacher) ? (
                                                <div className="grid grid-cols-2 gap-y-2">
                                                    {lec.teacherSlots.map((slot, i) =>
                                                        slot.teacher ? (
                                                            <div key={i} className="flex flex-col">
                                                                <span className="font-medium text-gray-700">
                                                                    {slot.class} ({slot.time})
                                                                </span>
                                                                <span className="text-sm text-gray-600">{slot.teacher}</span>
                                                            </div>
                                                        ) : (
                                                            <div key={i} className="text-gray-500">-</div>
                                                        )
                                                    )}
                                                </div>
                                            ) : (
                                                <div className="text-gray-500">-</div>
                                            )}
                                        </td>
                                    </tr>

                                    {/* Collapsible Row */}
                                    {expanded === lec.id && (
                                        <tr className="border-t">
                                            <td colSpan={4} className="p-0 bg-[#fafbff]">
                                                <CollapsibleRow lec={lec} handleSelectSubstitute={handleSelectSubstitute} />
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Save Footer */}
                <div className="fixed bottom-0 left-0 right-0 flex justify-end py-4 px-6 border-t bg-white shadow-lg">
                    <Button
                        size="sm"
                        variant="solid"
                        className="rounded-md bg-blue-600 text-white px-5 py-2 font-semibold hover:bg-blue-700"
                    // onClick={() => alert("All substitute data saved!")}
                    >
                        Save
                    </Button>
                </div>
            </div>
        </>
    );
};

export default Substitute;