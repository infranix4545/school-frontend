import { Table } from "components/ui";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setstudent_list } from "store/base/commonSlice";
import { getStudents } from "views/Fees/Student_Fees/store/dataSlice";
const { Tr, Th, Td, THead, TBody } = Table;

const Student_table = ({
  text,
  class_id,
  section_id,
  setreg_no,
  onDialogClose,
  get_student_fee_func,
  flag_1,
  get_student_details,
  setstudent_details_data,
  student_details_data,
  setstudent_details
}) => {
  const data = useSelector(
    (state) => state?.studentList_fee_profile?.data.studentList_fee_profile
  );
  const data2 = useSelector(
    (state) => state?.base?.common?.studentList_fee_profile
  );



  // const { pageIndex, pageSize, sort, query, total } = useSelector((state) => state.studentList_fee_profile.data.tableData);
  const dispatch = useDispatch();

  const fetch_student_list = () => {
    // dispatch(
    //   getStudents({
    //     query: text.toLowerCase(),
    //     pageSize: 20,
    //     class_text: class_id ? JSON.stringify(class_id) : "",
    //     section_text: section_id ? JSON.stringify(section_id) : "",
    //   })
    // );
    dispatch(
      getStudents({
        query: text.toLowerCase(),
        pageSize: 20,
        class_text: class_id ? JSON.stringify(class_id) : "",
        section_text: section_id ? JSON.stringify(section_id) : "",
      })
    )
      .then((res) => {

        const students = res?.payload?.rows || []; // Adjust this based on your response structure


        // Dispatch another action with students
        dispatch(setstudent_list(students)); // or whatever action you want to call
      })
      .catch((err) => {
        console.log("Failed to fetch students:", err);
      });

    // console.log(data);
  };

  useEffect(() => {
    // If the 'text' changes, debounce the API call by 1 second
    if (text) {
      const handler = setTimeout(() => {
        fetch_student_list();
      }, 1000);

      // Cleanup the timeout if 'text' changes again within 1 second
      return () => clearTimeout(handler);
    } else {
      // For other dependencies (dispatch, class_id, section_id), call the function immediately
      fetch_student_list();
    }
  }, [dispatch, text, class_id, section_id]);
  const selectStudent = (reg_no) => {
    setreg_no(reg_no);
    onDialogClose();
    if (flag_1) {
      get_student_fee_func(reg_no);
    } else {
      // get_student_details();
    }
  };
  const render_data = data || data2

  return (
    // <div
    //   className="w-full border"
    //   style={{ height: "337px", marginTop: "10px", overflowY: "auto" }}
    // >
    //   <Table className="">
    //     <THead>
    //       <Tr>
    //         <Th style={{ textAlign: "start" }}>#</Th>
    //         <Th style={{ textAlign: "start" }}>Reg No.</Th>
    //         <Th style={{ textAlign: "start" }}> Name</Th>
    //         <Th style={{ textAlign: "start" }}> Class</Th>
    //         <Th style={{ textAlign: "start" }}> Father Name</Th>
    //       </Tr>
    //     </THead>
    //     <TBody>
    //       {data?.length > 0 &&
    //         data?.map((row, index) => {
    //           return (
    //             <Tr
    //               key={index}
    //               style={{ cursor: "pointer" }}
    //               onClick={() => {
    //                 selectStudent(row?.id);
    //               }}
    //             >
    //               <Td
    //                 style={{
    //                   margin: "0px",
    //                   padding: "10px 0px 10px 23px",
    //                   textAlign: "start",
    //                 }}
    //               >
    //                 {index + 1}
    //               </Td>
    //               <Td
    //                 style={{
    //                   margin: "0px",
    //                   padding: "10px 0px 10px 23px",
    //                   textAlign: "start",
    //                 }}
    //               >
    //                 {row?.st_id+'/'+row?.scholar_no}
    //               </Td>
    //               <Td
    //                 style={{
    //                   margin: "0px",
    //                   padding: "10px 0px 10px 23px",
    //                   textAlign: "start",
    //                 }}
    //               >
    //                 {row.name.length > 16
    //                   ? row.name.slice(0, 16) + "..."
    //                   : row.name}
    //               </Td>
    //               <Td
    //                 style={{
    //                   margin: "0px",
    //                   padding: "10px 0px 10px 23px",
    //                   textAlign: "start",
    //                 }}
    //               >
    //                 {row.promotion_table.class_name +
    //                   " - " +
    //                   row.promotion_table.section_name}
    //               </Td>
    //               <Td
    //                 style={{
    //                   margin: "0px",
    //                   padding: "10px 0px 10px 23px",
    //                   textAlign: "start",
    //                 }}
    //               >
    //                 {row.father_name}
    //               </Td>
    //             </Tr>
    //           );
    //         })}
    //     </TBody>
    //   </Table>
    // </div>
    <div
      className="w-full border"
      style={{
        height: "337px",
        marginTop: "10px",
        overflowY: "auto",
        position: "relative",
      }}
    >
      <Table style={{ width: "100%", borderCollapse: "collapse" }}>
        <THead>
          <Tr
            style={{
              position: "sticky",
              top: "0",
              backgroundColor: "white",
              zIndex: "1",
            }}
          >
            <Th style={{ textAlign: "start", backgroundColor: "white" }}>#</Th>
            <Th style={{ textAlign: "start", backgroundColor: "white" }}>
              Reg No.
            </Th>
            <Th style={{ textAlign: "start", backgroundColor: "white" }}>
              {" "}
              Name
            </Th>
            <Th style={{ textAlign: "start", backgroundColor: "white" }}>
              {" "}
              Class
            </Th>
            <Th style={{ textAlign: "start", backgroundColor: "white" }}>
              {" "}
              Father Name
            </Th>
          </Tr>
        </THead>
        <TBody>
          {render_data?.length > 0 &&
            render_data?.map((row, index) => {
              return (
                <Tr
                  key={index}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setstudent_details_data(row)
                    setstudent_details(row)
                    selectStudent(row?.id);
                  }}
                >
                  <Td
                    style={{
                      margin: "0px",
                      padding: "10px 0px 10px 23px",
                      textAlign: "start",
                    }}
                  >
                    {index + 1}
                  </Td>
                  <Td
                    style={{
                      margin: "0px",
                      padding: "10px 0px 10px 23px",
                      textAlign: "start",
                    }}
                  >
                    {row?.st_id + "/" + row?.scholar_no}
                  </Td>
                  <Td
                    style={{
                      margin: "0px",
                      padding: "10px 0px 10px 23px",
                      textAlign: "start",
                    }}
                  >
                    {row.name.length > 16
                      ? row.name.slice(0, 16) + "..."
                      : row.name}
                  </Td>
                  <Td
                    style={{
                      margin: "0px",
                      padding: "10px 0px 10px 23px",
                      textAlign: "start",
                    }}
                  >
                    {row.promotion_table.class_name +
                      " - " +
                      row.promotion_table.section_name}
                  </Td>
                  <Td
                    style={{
                      margin: "0px",
                      padding: "10px 0px 10px 23px",
                      textAlign: "start",
                    }}
                  >
                    {row.father_name}
                  </Td>
                </Tr>
              );
            })}
        </TBody>
      </Table>
    </div>
  );
};

export default Student_table;
