import { Tooltip } from 'components/ui';
import React from 'react'
import { AiFillCheckCircle, AiOutlineCheckCircle } from 'react-icons/ai';
import { HiOutlineTrash } from 'react-icons/hi';
import Openconfirm_dialog from 'utilities/Confirm_Dialog';
import { subtract_days } from 'utilities/Inc_dec_days';

const Attendance_table = ({ prop_data }) => {

  const { state_data, upd_state_data } = prop_data;
  const { attendance_arr, attendance_date } = state_data;

  const today = new Date(new Date()?.toISOString().slice(0, 10)).getTime();
  const selected_date = new Date(new Date(new Date(attendance_date)?.getTime() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10)).getTime();
  const date_difference = selected_date - today;
  const attendance_flag = date_difference >= 0;



  const upd_attendance = (item, status) => {
    if (attendance_flag) {
      const attendance_item = status == 1 ?
        [
          {
            p_id: item.id,
            present: true,
            present_date: subtract_days(new Date(), 1)
          }
        ]
        : [
          {
            p_id: item.id,
            present: false,
            present_date: item.present_date
          }
        ];
      const new_arr = attendance_arr?.map((el) => {
    
        if (el == item) {
          return {
            ...el,
            m_attendances: attendance_item
          }
        }
        else {
          return el
        }
      });
      upd_state_data({ attendance_arr: new_arr });
    }
  };


  return (
    <>
      <div className='col-span-1'>
        <div className="table-wrp block max-h-[76vh] overflow-auto  mx-2 ">
          <table className="w-full">
            <thead className="  border sticky -top-1 " style={{ backgroundColor: "#F9FAFC", zIndex: "10" }} >
              <tr >
                <th scope="col" className="text-[14px] font-semibold   px-2 py-[7px] text-left w-20 ">
                  {"Reg No."}
                </th>
                <th scope="col" className="text-[14px] font-semibold  px-2 py-[7px] text-center min-w-[100px] ">

                  {"Name"}
                </th>
                <th scope="col" className="text-[14px] font-semibold px-2 py-[7px] text-center min-w-[100px]  ">

                  {"Father Name"}
                </th>
                <th scope="col" className="text-[14px] font-semibold px-2 py-[7px] text-center w-24 ">
                  {"Action"}
                </th>

              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 ">
              {
                attendance_arr?.length > 0 &&
                attendance_arr?.map((el, index) => {

                  const st_data = el?.student;
                  const attendance_data = el?.m_attendances[0];
                  return (
                    <tr key={index} className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100">
                      <td className="px-2 pl-3 py-[6px] text-left font-normal text-[14px]">
                        {st_data?.id}
                      </td>
                      <td className="px-2 pl-3 py-[6px] text-center font-normal text-[14px]">
                        {st_data?.name}
                      </td>
                      <td className="px-2 pl-3 py-[6px] text-center font-normal text-[14px]">
                        {st_data?.father_name}
                      </td>
                      <td className=" font-normal text-[14px]  px-2 py-[6px] text-center">
                        {
                          (attendance_data?.present == true) &&
                          <Tooltip title={"Click to mark absent"} placement='left-start'>
                            <span
                              className={`cursor-pointer  hover:text-blue-500 border `}
                              style={{ opacity: !attendance_flag && "0.7", color: "#5cb85c" }}
                            >
                              <AiFillCheckCircle size={24} className='text-lg' onClick={() => {
                                upd_attendance(el, 0);
                              }} />
                            </span>
                          </Tooltip>
                        }
                        {
                          (attendance_data?.present == false) &&
                          <Tooltip title={"Click to mark present"} placement='left-start'>
                            <span
                              className={`cursor-pointer  hover:text-blue-500 border `}
                              style={{ opacity: !attendance_flag && "0.7" }}
                            >
                              <AiOutlineCheckCircle size={24} className='text-lg ' onClick={() => {
                                upd_attendance(el, 1);
                              }} />
                            </span>
                          </Tooltip>
                        }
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

export default Attendance_table