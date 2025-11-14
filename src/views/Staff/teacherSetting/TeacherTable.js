import React, { useState, useEffect } from 'react';
import { Tooltip } from 'components/ui';
import { HiOutlinePencilAlt, HiOutlineTrash } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { delete_teacher_subject_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
import Openconfirm_dialog from 'utilities/Confirm_Dialog';

const TeacherTable = ({ stateData, teacher_subjects, setstateData, get_subject_list, get_Sections, setteacher_subjects }) => {
  const [selectedData, setSelectedData] = useState({});
  const navigate = useNavigate();

  const handleSelect = (data) => {
    console.log(data);
    setSelectedData(data);
  };

  const arr = [
    {

      name: "Kavita Bajpaiye",
      class: "12th",
      sec: "A",
      subject: "Physics",

    }]

  const handleNavigate = () => {
    console.log('Selected Data:', selectedData);

    navigate('/teacher', {
      state: {
        selectedData: selectedData,
      },
    });
  };

  const class_data = useSelector((state) => state.base.class_data.classes)
  const get_class_name = (id) => {
    return class_data.filter((li) => {
      return li.id == id
    })[0].class_name
  };

  const delete_teacher_subject = (id) => {
    delete_teacher_subject_api({ id }).then((res) => {
      OpenNotification('success', 'Successfully removed assigned subject from teacher!');
      setteacher_subjects(teacher_subjects.filter((li) => {
        return li.id != id
      }))
    }).catch((err) => {
      console.log(err);
    })
  }


  return (
    <>
      <div className='col-span-2 m-2'>
        <div className='table-wrp block max-h-[76vh] overflow-auto '>
          <table className='w-full'>
            <thead className='border sticky -top-1' style={{ backgroundColor: '#F9FAFC', zIndex: '10' }}>
              <tr>
                <th scope='col' className='pl-3 text-[14px] font-semibold px-2 py-[7px] text-left'>
                  {'#'}
                </th>
                <th scope='col' className='text-[14px] font-semibold px-2 py-[7px] text-left'>
                  {'Subject'}
                </th>
                <th scope='col' className='text-[14px] font-semibold px-2 py-[7px] text-left'>
                  {'Teacher'}
                </th>
                <th scope='col' className='text-[14px] font-semibold px-2 py-[7px] text-left'>
                  {'Class Teacher'}
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-200'>
              {teacher_subjects.length > 0 &&
                teacher_subjects.map((item, index) => {
                  const sr_no = index + 1;
                  return (<tr key={index} className='bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100'>
                    <td className='pl-3 font-normal text-[14px] px-2 py-[6px] text-left'>
                      {sr_no > 9 ? sr_no : '0' + sr_no}
                    </td>
                    <td className='px-2 py-[6px] text-left font-normal text-[14px]'>
                      {item.staff.name}
                    </td>
                    <td className='font-normal text-[14px] px-2 py-[6px] text-left'>{get_class_name(item.class_id)} {"/" + item.class_sections_table.section}</td>
                    <td className='font-normal text-[14px] px-2 py-[6px] text-left'>{item.m_subject_table.subject}</td>
                    <td className='font-normal text-[14px] px-2 py-[6px] text-left'>
                      <Tooltip title={'Delete'}>
                        <span className={`cursor-pointer hover:text-red-500 border`}>
                          <HiOutlineTrash className='text-lg ' onClick={() => {
                            Openconfirm_dialog('Delete!', 'Do you want to remove the assigned subject from this teacher?', () => {
                              delete_teacher_subject(item.id);
                            })
                          }} />
                        </span>
                      </Tooltip>
                      <Tooltip title={'Edit'}>
                        <span
                          className={`cursor-pointer hover:text-blue-500 border ml-1`}
                          onClick={() => {
                            setstateData('')
                            setTimeout(() => {
                              setstateData({
                                id: item.id,
                                class_id: item.class_id,
                                subject_id: item.subject_id,
                                section_id: item.section_id,
                                teacher_id: item.teacher_id
                              });
                              get_subject_list(item.class_id);
                              get_Sections(item.class_id);
                            }, 50);
                          }}
                        >
                          <HiOutlinePencilAlt className='text-lg ' />
                        </span>
                      </Tooltip>
                    </td>
                  </tr>)
                })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default TeacherTable;
