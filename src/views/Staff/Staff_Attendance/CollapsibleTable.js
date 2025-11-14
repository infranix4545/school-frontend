// import React from "react";

// const CollapsibleRow = ({ lec, handleSelectSubstitute }) => {
//     return (
//         <tr className="border-t">
//             <td colSpan={4} className="p-0 bg-[#fafbff]">
//                 <div className="p-4">
//                     <div className="border rounded-lg overflow-hidden shadow-sm">
//                         <table className="w-full text-sm border-collapse">
//                             <thead className="bg-gray-100 border-b">
//                                 <tr>
//                                     <th className="border-r px-2 py-1 text-center w-[20%]">Period (Time)</th>
//                                     <th className="border-r px-2 py-1 text-center w-[20%]">Class</th>
//                                     <th className="border-r px-2 py-1 text-center w-[20%]">Subject</th>
//                                     <th className="px-2 py-1 text-center">Alternatives</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {lec.teacher.map((teacherName, i) => (
//                                     <tr key={i} className="border-t bg-white hover:bg-gray-50">
//                                         <td className="border-r px-2 py-1 text-center">{lec.time}</td>
//                                         <td className="border-r px-2 py-1 text-center">{lec.class}</td>
//                                         <td className="border-r px-2 py-1 text-center">{lec.subject}</td>
//                                         <td className="px-2 py-2 text-center">
//                                             <div className="flex flex-wrap gap-2 justify-center">
//                                                 {lec.alternatives.map((alt, k) => (
//                                                     <button
//                                                         key={k}
//                                                         onClick={() => handleSelectSubstitute(lec.id, i, alt)}
//                                                         className="px-2 py-[3px] rounded-md text-sm font-medium hover:opacity-80 transition"
//                                                         style={{
//                                                             backgroundColor:
//                                                                 lec.selectedSubstitutes[i] === alt
//                                                                     ? "#4F46E5"
//                                                                     : "#F3F5FF",
//                                                             color:
//                                                                 lec.selectedSubstitutes[i] === alt
//                                                                     ? "#fff"
//                                                                     : "#1f2937",
//                                                         }}
//                                                     >
//                                                         {alt}
//                                                     </button>
//                                                 ))}
//                                             </div>
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>
//             </td>
//         </tr>
//     );
// };

// export default CollapsibleRow;

// import React from "react";

// const CollapsibleRow = ({ lec, handleSelectSubstitute, handleSave }) => {
//     return (
//         <div className="p-4 bg-[#fafbff]">
//             <div className="border border-gray-200 rounded-md overflow-hidden shadow-sm mx-auto w-[90%]">
//                 <table className="w-full text-sm border-collapse">
//                     <thead className="bg-gray-100 border-b">
//                         <tr>
//                             <th className="border-r px-3 py-2 text-center w-[25%] font-semibold text-gray-700">
//                                 Period (Time)
//                             </th>
//                             <th className="border-r px-3 py-2 text-center w-[20%] font-semibold text-gray-700">
//                                 Class
//                             </th>
//                             <th className="px-3 py-2 text-center font-semibold text-gray-700">
//                                 Alternatives
//                             </th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {lec.teacherSlots.map((slot, i) => (
//                             <tr
//                                 key={i}
//                                 className="border-t bg-white hover:bg-gray-50 transition-colors"
//                             >
//                                 <td className="border-r px-3 py-2 text-center text-gray-700">
//                                     {slot.time || "-"}
//                                 </td>
//                                 <td className="border-r px-3 py-2 text-center text-gray-700">
//                                     {slot.class || "-"}
//                                 </td>
//                                 <td className="px-3 py-2 text-center">
//                                     <div className="flex flex-wrap gap-2 justify-center">
//                                         {lec.alternatives.map((alt, k) => (
//                                             <button
//                                                 key={k}
//                                                 onClick={() => handleSelectSubstitute(lec.id, i, alt)}
//                                                 className="px-3 py-1 rounded-md text-sm font-medium hover:opacity-80 transition"
//                                                 style={{
//                                                     backgroundColor:
//                                                         slot.selected === alt ? "#4F46E5" : "#F3F5FF",
//                                                     color: slot.selected === alt ? "#fff" : "#1f2937",
//                                                 }}
//                                             >
//                                                 {alt}
//                                             </button>
//                                         ))}
//                                     </div>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>

//             {/* <div className="flex justify-end mt-3 mr-5">
//                 <button
//                     onClick={() => handleSave(lec.id)}
//                     className="bg-blue-600 text-white rounded-md px-4 py-1.5 hover:bg-blue-700 text-sm font-medium shadow-sm"
//                 >
//                     Save
//                 </button>
//             </div> */}
//         </div>
//     );
// };

// export default CollapsibleRow;

// import React from "react";
// import { motion } from "framer-motion";

// const CollapsibleRow = ({ lec, handleSelectSubstitute }) => {
//     return (
//         <motion.div
//             className="p-4 bg-[#fafbff]"
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.3, ease: "easeInOut" }}
//         >
//             <div className="border border-gray-200 rounded-md overflow-hidden shadow-sm mx-auto w-[90%]">
//                 <table className="w-full text-sm border-collapse">
//                     <thead className="bg-gray-100 border-b">
//                         <tr>
//                             <th className="border-r px-3 py-2 text-center w-[20%] font-semibold text-gray-700">
//                                 Time
//                             </th>
//                             <th className="border-r px-3 py-2 text-center w-[20%] font-semibold text-gray-700">
//                                 Class
//                             </th>
//                             <th className="border-r px-3 py-2 text-center w-[20%] font-semibold text-gray-700">
//                                 Subject
//                             </th>
//                             <th className="px-3 py-2 text-center font-semibold text-gray-700">
//                                 Alternatives
//                             </th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {lec.teacherSlots.map((slot, i) => (
//                             <tr
//                                 key={i}
//                                 className="border-t bg-white hover:bg-gray-50 transition-colors"
//                             >
//                                 {/* ⏰ Time */}
//                                 <td className="border-r px-3 py-2 text-center text-gray-700">
//                                     {slot.time}
//                                 </td>

//                                 {/* 🏫 Class */}
//                                 <td className="border-r px-3 py-2 text-center text-gray-700">
//                                     {slot.class}
//                                 </td>

//                                 {/* 📘 Subject */}
//                                 <td className="border-r px-3 py-2 text-center text-gray-700">
//                                     {lec.subject || "-"}
//                                 </td>

//                                 {/* 👩‍🏫 Alternatives */}
//                                 <td className="px-3 py-2 text-center">
//                                     <div className="flex flex-wrap gap-2 justify-center">
//                                         {lec.alternatives.map((alt, k) => (
//                                             <button
//                                                 key={k}
//                                                 onClick={() => handleSelectSubstitute(lec.id, i, alt)}
//                                                 className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${slot.selected === alt
//                                                     ? "bg-blue-600 text-white shadow-sm scale-105"
//                                                     : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                                                     }`}
//                                             >
//                                                 {alt}
//                                             </button>
//                                         ))}
//                                     </div>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </motion.div>
//     );
// };

// export default CollapsibleRow;


import React, { useEffect } from "react";
import { motion } from "framer-motion";

const CollapsibleRow = ({ lec, handleSelectSubstitute }) => {
    useEffect(() => {
        console.groupCollapsed(`CollapsibleRow: lec.id=${lec?.id}`);
        // console.log("lec prop:", lec);
        console.groupEnd();
    }, [lec]);

    const slots = Array.isArray(lec?.teacherSlots) ? lec.teacherSlots : [];

    return (
        <motion.div
            className="p-4 bg-[#fafbff]"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
        >
            <div className="border border-gray-200 rounded-md overflow-hidden shadow-sm mx-auto w-[90%]">
                {/* <h3 className="text-md font-semibold text-gray-700 text-center bg-gray-50 py-2 border-b">
                    {lec?.name ?? "Unknown"} — {lec?.subject ?? "-"}
                </h3> */}

                <table className="w-full text-sm border-collapse">
                    <thead className="bg-gray-100 border-b">
                        <tr>
                            <th className="border-r px-3 py-2 text-center w-[20%] font-semibold text-gray-700">Time</th>
                            <th className="border-r px-3 py-2 text-center w-[20%] font-semibold text-gray-700">Class</th>
                            <th className="border-r px-3 py-2 text-center w-[20%] font-semibold text-gray-700">Subject</th>
                            <th className="px-3 py-2 text-center font-semibold text-gray-700">Alternatives</th>
                        </tr>
                    </thead>

                    <tbody>
                        {slots.length === 0 && (
                            <tr>
                                <td colSpan={4} className="py-4 text-center text-gray-500">No slots available</td>
                            </tr>
                        )}

                        {slots.map((slot, i) => (
                            <tr key={i} className="border-t bg-white hover:bg-gray-50 transition-colors">
                                <td className="border-r px-3 py-2 text-center text-gray-700">{slot.time ?? "-"}</td>
                                <td className="border-r px-3 py-2 text-center text-gray-700">{slot.class ?? "-"}</td>
                                <td className="border-r px-3 py-2 text-center text-gray-700">{lec?.subject ?? "-"}</td>
                                <td className="px-3 py-2 text-center">
                                    <div className="flex flex-wrap gap-2 justify-center">
                                        {Array.isArray(lec?.alternatives) && lec.alternatives.length > 0 ? (
                                            lec.alternatives.map((alt, k) => (
                                                <button
                                                    key={k}
                                                    onClick={() => handleSelectSubstitute(lec.id, i, alt)}
                                                    className={`px-2 py-1 rounded-md text-sm font-medium transition-all duration-200 ${slot.selected === alt ? "bg-blue-600 text-white shadow-sm scale-105" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                                        }`}
                                                >
                                                    {alt}
                                                </button>
                                            ))
                                        ) : (
                                            <span className="text-gray-500">No alternatives</span>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </motion.div >
    );
};

export default CollapsibleRow;
