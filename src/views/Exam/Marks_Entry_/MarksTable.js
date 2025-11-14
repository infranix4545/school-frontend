import React, { useState, useEffect } from 'react'

import { DatePicker, Input, Tooltip } from 'components/ui'
import { HiOutlinePencilAlt, HiOutlineTrash } from 'react-icons/hi'
import NumberFormat from 'react-number-format'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'

const MarksTable = ({ handleChange, valChange, setValChange, prop_data }) => {
  const { stateData, update_state_data } = prop_data;
  const { filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
  const { class_id, section_id } = filterData;

  const update_st_marks = (item, val) => {
    update_state_data({
      st_marks_arr: st_marks_arr.map((li) => {
        if (li == item) {
          return {
            ...li,
            student_marks: [{
              ...li.student_marks[0],
              exam_schedule_id: selected_exam,
              obtained_marks: val,
              promotion_id: li.id,
              subject_id,
            }]
          }
        }
        else {
          return li
        }
      })
    })
  };

  const delete_item = (item) => {
    const upd_data = st_marks_arr.map((li) => {
      if (li == item) {
        return {
          ...li,
          student_marks: []
        }
      }
      else {
        return li
      }
    });
    // console.log(upd_data);
    update_state_data({ st_marks_arr: [] });
    setTimeout(() => {
      console.log({ upd_data });
      update_state_data({
        st_marks_arr: upd_data
      })
    }, 50);
  };


  return (
    <>
      <div className='col-span-1'>

        <div className="table-wrp block max-h-[76vh] overflow-auto  mx-2 ">
          <table className="w-full">
            <thead className="  border sticky -top-1 " style={{ backgroundColor: "#F9FAFC", zIndex: "10" }} >
              <tr >

                <th scope="col" className="pl-3 text-[14px] font-semibold px-2 py-[7px] text-left w-16 ">
                  {"Id"}
                </th>
                <th scope="col" className="text-[14px] font-semibold   px-2 py-[7px] text-left w-20 ">
                  {"Reg No."}
                </th>
                <th scope="col" className="text-[14px] font-semibold  px-2 py-[7px] text-center min-w-[100px] ">

                  {"Name"}
                </th>
                <th scope="col" className="text-[14px] font-semibold px-2 py-[7px] text-center min-w-[100px]  ">

                  {"Father Name"}
                </th>
                <th scope="col" className="text-[14px] font-semibold   px-2 py-[7px] text-center  w-36 ">

                  {"Min"}
                </th>
                <th scope="col" className="text-[14px] font-semibold   px-2 py-[7px] text-center w-36 ">

                  {"Max"}
                </th>
                <th scope="col" className="text-[14px] font-semibold   px-2 py-[7px] text-center w-24 ">

                  {"Obt"}
                </th>
                <th scope="col" className="text-[14px] font-semibold px-2 py-[7px] text-center w-24 ">
                  {"Action"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 ">
              {
                st_marks_arr.length > 0 &&
                st_marks_arr.map((el, index) => {

                  const st_data = el.student;
                  const st_marks_data = el.student_marks.filter((li) => {
                    return li.exam_schedule_id == selected_exam
                  })[0];

                  return (
                    <tr key={index} className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100">

                      <td className="pl-3 font-normal text-[14px]  px-2 py-[6px] text-left ">
                        {index + 1}
                      </td>
                      <td className="px-2 pl-3 py-[6px] text-left font-normal text-[14px]">
                        {el.s_reg_no}
                      </td>
                      <td className="px-2 pl-3 py-[6px] text-center font-normal text-[14px]">
                        {st_data?.name}
                      </td>
                      <td className="px-2 pl-3 py-[6px] text-center font-normal text-[14px]">
                        {st_data?.father_name}
                      </td>
                      <td className="px-2 pl-3 py-[6px] text-center font-normal text-[14px]">
                        {selected_exam_obj?.min_marks}
                      </td>
                      <td className="font-normal text-[14px]  px-2 py-[6px] text-center  ">
                        {selected_exam_obj?.max_marks}
                      </td>
                      <td className="font-normal text-[14px]  px-2 py-[6px] text-center  ">
                        {<NumberFormat
                          id="selectInput"
                          className="w-24 border-2 text-center rounded-sm "
                          size="sm"
                          name="inputValue"
                          value={st_marks_data?.obtained_marks}
                          onChange={(e) => {
                            document.querySelector("#selectInput").autoFocus = "autoFocus"
                            update_st_marks(el, e.target.value);
                          }}
                        />}
                      </td>
                      <td className=" font-normal text-[14px]  px-2 py-[6px] text-center">

                        <Tooltip title={"Delete"}>
                          <span
                            className={`cursor-pointer  hover:text-red-500 border `}

                          >

                            <HiOutlineTrash className='text-lg ' onClick={() => {
                              Openconfirm_dialog('delete', 'Do you want remove the marks of this student?', () => {
                                delete_item(el);
                              })
                            }} />
                          </span>
                        </Tooltip>
                      </td>


                    </tr>
                  )
                })
              }
            </tbody>
          </table>
        </div >
      </div>
    </>
  )
}

export default MarksTable