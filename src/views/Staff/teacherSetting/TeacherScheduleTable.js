import React, { useState } from 'react';

/**
 * Props:
 * absentTeachers: Array of { id, name, schedule: [8 items], substitutes: Array< { id, name, availablePeriods: [number] } > }
 */
export default function TeacherScheduleTable({ absentTeachers }) {
  const [openId, setOpenId] = useState(null);

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-200">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 border">Teacher</th>
            {Array.from({ length: 8 }).map((_, idx) => (
              <th key={idx} className="px-4 py-2 border">Period {idx + 1}</th>
            ))}
            <th className="px-4 py-2 border">Substitutes</th>
          </tr>
        </thead>
        <tbody>
          {absentTeachers.map((teacher) => (
            <React.Fragment key={teacher.id}>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-2 border font-medium">{teacher.name}</td>
                {teacher.schedule.map((subject, idx) => (
                  <td key={idx} className="px-4 py-2 border">
                    {subject || <span className="text-gray-400">Free</span>}
                  </td>
                ))}
                <td className="px-4 py-2 border">
                  <button
                    className="text-blue-600 hover:underline"
                    onClick={() => toggleAccordion(teacher.id)}
                  >
                    {openId === teacher.id ? 'Hide' : 'Show'}
                  </button>
                </td>
              </tr>
              {openId === teacher.id && (
                <tr>
                  <td colSpan={10} className="px-4 py-2 border bg-gray-50">
                    {teacher.substitutes.length ? (
                      <table className="w-full border border-gray-200">
                        <thead className="bg-gray-200">
                          <tr>
                            <th className="px-3 py-1 border">Substitute</th>
                            <th className="px-3 py-1 border">Available Periods</th>
                          </tr>
                        </thead>
                        <tbody>
                          {teacher.substitutes.map((sub) => (
                            <tr key={sub.id} className="hover:bg-gray-100">
                              <td className="px-3 py-1 border">{sub.name}</td>
                              <td className="px-3 py-1 border">
                                {sub.availablePeriods.map(p => `P${p}`).join(', ')}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className="text-gray-500">No substitutes available.</div>
                    )}
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
