import React, { useEffect, useMemo, useRef, useState } from "react";
import { Button, Dropdown, Tooltip } from "components/ui";
import { HiDownload, HiOutlineTrash } from "react-icons/hi";
import { useSelector, useDispatch } from "react-redux";
import { setSelectedRows } from "./store/stateSlice";
import StudentTableSearch from "./StudentTableSearch";
import {
  setStudentList,
  setTableData,
} from "./store/dataSlice";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import OpenNotification from "utilities/ToastNotification";
import { delete_students, get_student_list } from "services/SchoolService";
import { borderColors } from "utilities/color";
import CryptoJS from "crypto-js";
import { check_permission, getPermissionsByPath, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import Papa from "papaparse";
import { useReactToPrint } from "react-to-print";
import Student_Pdf from "./StudentPdf";
import { useLocation } from "react-router-dom";

const BatchDeleteButton = ({ selectedRows, data }) => {
  const dispatch = useDispatch();
  const tableData = useSelector((state) => state.studentList.data.tableData);

  const onBatchDelete = (e) => {
    e.preventDefault();
    Openconfirm_dialog(
      "Delete Batch",
      "Do you want to delete these students?",
      () => {
        delete_students({ students: selectedRows }).then((res) => {
          OpenNotification("success", "Successfully deleted students");
          dispatch(
            setStudentList(
              data.filter((item) => {
                return !selectedRows.includes(item.id);
              })
            )
          );
          dispatch(setSelectedRows([]));
          dispatch(
            setTableData({
              ...tableData,
              total: tableData.total - selectedRows.length,
            })
          );
        });
      }
    );
  };

  return (
    <Button
      variant="solid"
      color="red-600"
      size="sm"
      icon={<HiOutlineTrash />}
      onClick={onBatchDelete}
    ></Button>
  );
};

const StudentTableTools = ({
  classes,
  setclasses,
  setdate_range,
  settext,
  setclass_id,
  date_range,
  text,
  class_id,
}) => {
  const selectedRows = useSelector(
    (state) => state.studentList.state.selectedRows
  );
  const data = useSelector((state) => state.studentList.data.studentList);

  const renderToggle = (
    <Tooltip title={"Download"}>
      <div
        className="hover"
        style={{
          padding: "5px",
          borderRadius: "8px",
          border: "1px solid " + borderColors.gray,
          marginTop: "5px",
          cursor: "pointer",
        }}
      >
        <HiDownload size={24} />
      </div>
    </Tooltip>
  );

  const [isOpen, setisOpen] = useState(false);

  const downloadXLS = (arr) => {
    const key_array = [
      "#",
      "Reg No",
      "SRNo.",
      "DOA",
      "DOB",
      "Name",
      "Father Name",
      "Mother Name",
      "Class",
      "Section",
      "Sex",
      "House",
      "Religion",
      "Category",
      "Aadhar",
      "Address",
      "Phone",
      "is_New",
      "Blood_Group"
    ];

    const xl_data = arr.map((li, index) => {
      return [
        index + 1, // #
        li.st_id, // Reg No
        li.scholar_no, // SRNo.
        li.doa, // DOA
        li.dob, // DOB
        li.name, // Name
        li.father_name, // Father Name
        li.mother_name, // Mother Name
        li.promotion_table?.class_name || "", // Class
        li.promotion_table?.section_name || "", // Section
        li.gender === 1 ? "Male" : li.gender === 2 ? "Female" : "Other", // Sex
        li.house || "", // House
        li.religion || "", // Religion
        li.category || "", // Category
        li.adhaar || "", // Aadhar
        li.permanent_address || "", // Address
        li.primary_contact === 1
          ? li.father_phone
          : li.primary_contact === 2
            ? li.mother_phone
            : li.guardian_phone, // Phone
        li.is_new ? "Yes" : "No", // is_New
        li.blood_group || "" // Blood_Group
      ];
    });

    // Convert data to an array of arrays
    const dataArray = [key_array, ...xl_data];
    const csv = Papa.unparse(dataArray);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "student_list.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const ref_p = useRef(null);
  const [print_comp, setprint_comp] = useState(false);

  const downloadPDF = useReactToPrint({
    documentTitle: "",
    // pageStyle: `.divider { background-color:red }`,
    // onAfterPrint: () => {
    //     setprint_flag(false);
    // },
    content: () => ref_p.current,
  });
  const create_pdf = () => {
    setTimeout(() => {
      downloadPDF();
    }, 200);
  };
  const dispatch = useDispatch();
  const { pageIndex, pageSize, sort, query, total, val, cat_filter, religion_filter } = useSelector(
    (state) => state.studentList.data.tableData
  );
  const studentListDownload = useSelector(
    (state) => state.studentList.data.studentListDownload
  );
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const current_session = parsed_user_data.session_year;

  const db_name = parsed_user_data.db_name;
  const [isDataReady, setIsDataReady] = useState(false);
  const [st_data, setst_data] = useState([]);
  // const fetch_student_list = async () => {
  //   try {
  //     const param = {
  //       pageIndex,
  //       total,
  //       sort,
  //       date_range,
  //       query: text,
  //       classes,
  //       class_text: class_id ? JSON.stringify(class_id) : "",
  //       student_type: val,
  //     };
  //     const response = await get_student_list(param);
  //     setst_data(response?.data?.rows);
  //     setIsDataReady(true); // Set data ready state to true
  //   } catch (error) {
  //     console.error("Failed to fetch student list", error);
  //     setIsDataReady(false);
  //   }
  // };

  // useEffect(() => {
  //   fetch_student_list();
  // }, []);
  // const studentPdfComponent = useMemo(() => {
  //   if (isDataReady && print_comp && st_data && total == st_data.length) {
  //     return <Student_Pdf ref_p={ref_p} data={st_data} />;
  //   }
  //   return null;
  // }, [isDataReady, print_comp, st_data, ref_p]);
  const fetch_student_list = async (type) => {
    try {
      const param = {
        pageIndex,
        total,
        sort,
        date_range,
        query: text,
        classes,
        class_text: class_id ? JSON.stringify(class_id) : "",
        student_type: val,
        cat_filter: cat_filter,
        religion_filter: religion_filter
      };
      const response = await get_student_list(param);
      setst_data(response?.data?.rows);
      setIsDataReady(true);
      if (type == "pdf") {
        setprint_comp(true)
        return
      } else {
        setprint_comp(false)
        downloadXLS(response?.data?.rows)
        return
      }
    } catch (error) {
      console.error("Failed to fetch student list", error);
      setIsDataReady(false);
    }
  };
  useEffect(() => {
    if (isDataReady && print_comp && st_data.length === total) {
      // This ensures that PDF is generated only after data is ready
      create_pdf();
    }
  }, [isDataReady, print_comp, st_data, total]);

  const studentPdfComponent = useMemo(() => {
    if (isDataReady && print_comp && st_data.length === total) {
      return <Student_Pdf ref_p={ref_p} data={st_data} />;
    }
    return null;
  }, [isDataReady, print_comp, st_data, ref_p, total]);

  const handlePdfClick = async () => {
    await fetch_student_list("pdf"); // Fetch updated student data
    // setprint_comp(true); // Set print component flag to true
  };
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);


  return (
    <div className="flex flex-row items-center gap-2">
      {studentPdfComponent}

      {selectedRows.length > 0 && (
        <BatchDeleteButton selectedRows={selectedRows} data={data} />
      )}
      <StudentTableSearch
        classes={classes}
        setclasses={setclasses}
        date_range={date_range}
        text={text}
        class_id={class_id}
        setdate_range={setdate_range}
        settext={settext}
        setclass_id={setclass_id}
      />

      {/* <Dropdown placement="middle-end-top" renderTitle={renderToggle}>
        <Dropdown.Item onClick={() => downloadXLS(st_data)} eventKey="a">
          <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
        </Dropdown.Item>

        <Dropdown.Item
          onClick={() => {
            // dispatch(getSchoolDetails(db_name));
            fetch_student_list();
            setprint_comp(true);
            create_pdf();
          }}
          // eventKey="b"
        >
          <p style={{ textAlign: "center", width: "100%" }}>PDF</p>
        </Dropdown.Item>
      </Dropdown> */}
      {(check_permission(permissions, '5') || check_permission(permissions, '4')) && (
        <Dropdown placement="middle-end-top" renderTitle={renderToggle}>
          {check_permission(permissions, '5') && (
            <Dropdown.Item onClick={async () => {
              await fetch_student_list("excel");
            }} eventKey="a">
              <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
            </Dropdown.Item>
          )}
          {check_permission(permissions, '4') && (
            <Dropdown.Item onClick={handlePdfClick}>
              <p style={{ textAlign: "center", width: "100%" }}>PDF</p>
            </Dropdown.Item>
          )}
        </Dropdown>
      )}

    </div>
  );
};

export default StudentTableTools;
