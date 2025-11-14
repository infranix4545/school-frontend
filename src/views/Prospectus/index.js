import React, { useEffect, useRef, useState } from "react";
import Prospectus_Table from "./Components/Prospectus_comp";
import { AdaptableCard } from "components/shared";
import NavHeading from "utilities/NavHeading";
import Prospectus_Filters from "./Components/Prospectus_Filters";
import { Dialog } from "components/ui";
import Propectus_form from "./Components/Propectus_form";
import { get_prospectus_api, get_recipt_details_api } from "services/SchoolService";
import { useReactToPrint } from "react-to-print";
import Fee_rct_comp from "views/PDF/Components/Fee_rct_comp";
import { HiX } from "react-icons/hi";

const Prospectus = () => {
  const [filterData, setfilterData] = useState({
    date_range: [],
    text: "",
    classes: [],
    selected_value: "-1"
  });

  const [list_data, setlist_data] = useState({
    prospectus_arr: [],
    stored_arr: [],
    total: 0,
  });

  const [stateData, setstateData] = useState({
    name: "",
    father_name: "",
    class_id: "",
    gender: 1,
    dob: new Date(),
    phone: 0,
    class_name: "",
  });

  const [paging_data, setpaging_data] = useState({
    pageIndex: 1,
    pageSize: 50,
    sort: "",
  });

  const upd_paging_data = (val_obj) => {
    setpaging_data({
      ...paging_data,
      ...val_obj,
    });
  };

  const [isOpen, setisOpen] = useState(false);

  const open_formDialog = () => {
    resetStateData()
    setisOpen(true);
  };

  const close_formDialog = () => {
    setisOpen(false);
    // setstateData({
    //   name: '',
    //   father_name: '',
    //   class_id: '',
    //   gender: '',
    //   dob: '',
    //   phone: '',
    //   class_name: ''
    // });
  };

  const upd_state_data = (val_obj) => {
    setstateData({
      ...stateData,
      ...val_obj,
    });
  };

  const upd_filter_data = (val_obj) => {
    setfilterData({
      ...filterData,
      ...val_obj,
    });
  };

  const upd_list_data = (val_obj) => {
    setlist_data({
      ...list_data,
      ...val_obj,
    });
  };

  const get_pros_students = () => {
    get_prospectus_api({ paging_data, filterData })
      .then((res) => {
        upd_list_data({
          prospectus_arr: res.data.rows,
          stored_arr: res.data.rows,
          total: res.data.count,
        });
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const { pageSize, pageIndex } = paging_data;

  // useEffect(() => {
  //   get_pros_students();
  // }, [pageSize, pageIndex, filterData]);
  const [filterTimeout, setFilterTimeout] = useState(null);

  // 1. Trigger immediately for pageSize and pageIndex


  // 2. Debounce filterData
  useEffect(() => {
    if (filterTimeout) clearTimeout(filterTimeout);

    const timeout = setTimeout(() => {
      get_pros_students();
    }, 500); // debounce delay in ms

    setFilterTimeout(timeout);

    return () => clearTimeout(timeout);
  }, [filterData, pageSize, pageIndex]);

  useEffect(() => {
    close_formDialog();
  }, []);
  const resetStateData = () => {
    setstateData({
      name: "",
      father_name: "",
      class_id: "",
      gender: 1,
      dob: new Date(),
      phone: 0,
      class_name: "",
    });
  };

  // console.log("filterData",filterData);


  const { total } = list_data;
  const [dialogIsOpen, setIsOpen] = useState(false);
  const openDialog = (id) => {
    setIsOpen(true);
    get_data(id)
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpen(false);
  };
  const [row_data, setrow_data] = useState([]);

  const [student_profile, setstudent_profile] = useState([]);
  const [fee_data, setfee_data] = useState([]);
  const get_data = (r_id) => {
    const param_data = {
      t_id: r_id,
      prosp: true
    };
    if (r_id)
      get_recipt_details_api(param_data)
        .then((res) => {
          const result = res.data?.result;
          if (Array?.isArray(result) && result?.length > 0) {
            const first = result[0];
            setIsOpen(true);
            setrow_data({
              ...row_data,
              installment_months: first.installment_months,
              installments: first.installments,
              txn_date: first.txn_date,
              balance: first.balance,
              session: first.session,
              rct_id: first.rct_id,
              class_name: first.class_name,
              section_name: first.section_name,
              name: first.name,
              father_name: first.father_name,
            });
            setfee_data(result);
            setstudent_profile({ st_id: "PS", scholar_no: r_id })
          } else {
            console.warn("No data found in result array.");
          }
        })
        .catch((err) => {
          console.error("Error fetching receipt details:", err);
        });
  };

  const ref_print = useRef(null);
  const generateprint = useReactToPrint({
    documentTitle: "",
    content: () => ref_print.current,
  });
  const prop_data = {
    upd_state_data,
    stateData,
    filterData,
    upd_filter_data,
    list_data,
    setlist_data,
    upd_list_data,
    isOpen,
    open_formDialog,
    close_formDialog,
    paging_data,
    upd_paging_data,
    resetStateData,

  };
  return (
    <>
      <AdaptableCard className="h-full bg-transparent" bodyClass="h-full">
        <NavHeading heading="PROSPECTUS" />
        <div className="flex items-center justify-between px-6 py-1 bg-white border-b">
          <span style={{ fontSize: "18px", color: "#6E7176" }}>
            Records ({total == undefined ? 0 : total})
          </span>
          <Prospectus_Filters prop_data={prop_data} />
        </div>
        <div className="px-2 pt-2">
          <Prospectus_Table prop_data={prop_data} />
        </div>
      </AdaptableCard>
      <Dialog
        isOpen={isOpen}
        onClose={close_formDialog}
        onRequestClose={close_formDialog}
        width={630}
      >
        <h5 className="mb-4">
          {stateData?.id > 0 ? "Update Student" : "Add Student"}
        </h5>
        <Propectus_form
          resetStateData={resetStateData}
          prop_data={prop_data}
          openrct={(id) => {
            openDialog(id)
          }}
          get_pros_students={get_pros_students}
        />
      </Dialog>
      <Dialog
        contentClassName="p-0 overflow-hidden"
        closable={false}
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={600}
      >
        <div className="w-full pb-2">
          <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
            <div>&nbsp;</div>
            <h5 className="">Fee Reciept</h5>
            <h5 className="flex items-center justify-center cursor-pointer">
              <HiX onClick={onDialogClose} />
            </h5>
          </div>
          <Fee_rct_comp
            student_profile={student_profile}
            fee_data={fee_data}
            row_data={row_data}
            generatepdf={generateprint}
            dialog={true}
            show_footer={false}
          />
        </div>
      </Dialog>
    </>
  );
};

export default Prospectus;
