import React, { useEffect, useMemo, useRef, useState } from "react";
import AssignmentPage from "./Components/Add_Assignment";
import AssignmentTable from "./Components/AssignmentTable_1";
import Upd_assignment from "./Components/Upd_assignment";
import NavHeading from "utilities/NavHeading";
import { get_assigments_api, get_staff_list_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { Button, Dialog } from "components/ui";
import { HiX } from "react-icons/hi";
import Assignments_Comp from "./Components/Assignment_Comp";
import DocumentDialog from "./Components/DocumentDialog";
import { useDispatch, useSelector } from "react-redux";
import reducer from "./store";
import { injectReducer } from "store";
import { setTableData } from "./store/dataSlice";
import cloneDeep from "lodash/cloneDeep";

injectReducer("assignemnts", reducer);
const Assignments = () => {
  const { pageIndex, pageSize, sort, query, total, offset } = useSelector(
    (state) => state.assignemnts.data.tableData
  );

  const [upd_data, setupd_data] = useState([]);
  const [assignment_arr, setassignment_arr] = useState([]);
  const [render_flag, setrender_flag] = useState(false);
  const [docs_dialog, setdocs_dialog] = useState(false);
  const [staff_options, setstaff_options] = useState([]);


  const [total_count, settotal_count] = useState(0);
  const [dialogIsOpen, setdialogIsOpen] = useState(false);

  const onDialogClose = () => {
    setdialogIsOpen(false);
    setdocs_dialog(false);
    setupd_data([]);
  };

  const openDialog = () => {
    setdialogIsOpen(true);
  };

  const get_assignments = () => {
    get_assigments_api(filterData)
      .then((res) => {
        setassignment_arr(res.data.rows);
        settotal_count(res.data.count);
        const newTableData = cloneDeep(tableData);
        newTableData.total = res.data.count;
        dispatch(setTableData(newTableData));
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occured!");
        console.log(err);
      });
  };

  const get_teachers = () => {
    get_staff_list_api({ staff_type: 1 })
      .then((res) => {
        setstaff_options(
          res.data.rows.map((el) => {
            return {
              label: el.name,
              value: el.id,
            };
          })
        );
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occured!");
        console.log(err);
      });
  };
  const tableData = useMemo(
    () => ({ pageIndex, pageSize, sort, query, total, offset }),
    [pageIndex, pageSize, sort, query, total, offset]
  );

  // useEffect(() => {
  //   get_teachers();
  // }, []);
  useEffect(() => {
    setfilterData((prev) => {
      if (prev.limit !== pageSize || prev.offset !== offset) {
        return {
          ...prev,
          limit: pageSize,
          offset: offset,
        };
      }
      return prev; // no update → no extra API call
    });
  }, [pageSize, offset]);

  const [filterData, setfilterData] = useState({
    text: "",
    date_range: [],
    submission_date_range: [],
    classes: [],
    subject_id: "",
    limit: pageSize,
    offset: offset,
    bottom_filter_data: 1,
  });
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      // Immediate call on first render
      get_assignments();
      isFirstRender.current = false;
    } else {
      // Debounced call on filter changes
      const timeout = setTimeout(() => {
        get_assignments();
      }, 400);

      return () => clearTimeout(timeout);
    }
  }, [filterData]);

  const dispatch = useDispatch();

  return (
    <>
      <NavHeading heading="ASSIGNMENTS" />
      <Assignments_Comp
        setupd_data={setupd_data}
        assignment_arr={assignment_arr}
        setassignment_arr={setassignment_arr}
        get_assignments={get_assignments}
        filterData={filterData}
        setfilterData={setfilterData}
        openDialog={openDialog}
        setdocs_dialog={setdocs_dialog}
        total_count={total_count}
      />
      <Dialog
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={700}
        contentClassName="p-0 overflow-hidden"
        closable={false}
      >
        <div style={{ width: "100%" }}>
          <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
            <h5 className="">
              {upd_data.length > 0 ? "Update Assignment" : "Add Assignment"}
            </h5>
            <h5 className="flex items-center justify-center cursor-pointer">
              <HiX onClick={onDialogClose} />
            </h5>
          </div>

          {upd_data.length > 0 && !docs_dialog && (
            <Upd_assignment
              assignment_arr={assignment_arr}
              setassignment_arr={setassignment_arr}
              initialData={upd_data[0]}
              setupd_data={setupd_data}
              get_assignments={get_assignments}
              staff_options={staff_options}
              onDialogClose={onDialogClose}
            />
          )}
          {upd_data.length > 0 && docs_dialog && (
            <DocumentDialog
              assignment_arr={assignment_arr}
              setassignment_arr={setassignment_arr}
              initialData={upd_data[0]}
              setupd_data={setupd_data}
              get_assignments={get_assignments}
              staff_options={staff_options}
              onDialogClose={onDialogClose}
              setdocs_dialog={setdocs_dialog}
            />
          )}
          {upd_data.length == 0 && render_flag && (
            <AssignmentPage
              assignment_arr={assignment_arr}
              setupd_data={setupd_data}
              setassignment_arr={setassignment_arr}
              get_assignments={get_assignments}
              setrender_flag={setrender_flag}
              render_flag={render_flag}
              staff_options={staff_options}
              onDialogClose={onDialogClose}
            />
          )}
          {upd_data.length == 0 && !render_flag && (
            <AssignmentPage
              assignment_arr={assignment_arr}
              setupd_data={setupd_data}
              setassignment_arr={setassignment_arr}
              get_assignments={get_assignments}
              setrender_flag={setrender_flag}
              render_flag={render_flag}
              staff_options={staff_options}
              onDialogClose={onDialogClose}
            />
          )}
          <div className="px-4 flex justify-end py-3 bg-slate-50  border-b-4">
            <Button
              className="w-24"
              variant="solid"
              type="submit"
              size={"sm"}
              style={{ visibility: "hidden" }}
            >
              {"Save"}
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default Assignments;
