import axios from "axios";
import {
  Button,
  DatePicker,
  Dialog,
  FormContainer,
  FormItem,
  Input,
  Radio,
  Select,
} from "components/ui";
import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import {
  create_prospectus_api,
  get_prospectus_api,
  get_recipt_details_api,
  update_prospectus_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { CleanNumText } from "utilities/remove_special_chars";
import CryptoJS from "crypto-js";
import { BASE_URL, IMG_PREFIX } from "constants/api.constant";
import Fee_rct_comp from "views/PDF/Components/Fee_rct_comp";
import { HiX } from "react-icons/hi";
import { useReactToPrint } from "react-to-print";

const Propectus_form = ({ prop_data, get_pros_students, resetStateData,openrct }) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;

  const {
    stateData,
    upd_state_data,
    list_data,
    setlist_data,
    close_formDialog,
    openDialog
  } = prop_data;

  // const [prosp_prefix, setprosp_prefix] = useState({});

  const get_prosp_prefix_data = () => {
    // if ((!(state?.reg_no > 0))) {
    axios
      .get(BASE_URL + IMG_PREFIX + db_name + "/" + db_name + ".json")
      .then((res) => {
        setprosp_prefix({
          start: res.data.prosp_prefix?.start || 0,
          digits: res.data.prosp_prefix?.digits || 0,
          prefix: res.data.prosp_prefix?.prefix || "",
        });
      })
      .catch((err) => {
        console.log({ err });
      });
    // }
  };

  // useEffect(get_prosp_prefix_data, []);

  const {
    id,
    name,
    father_name,
    class_id,
    gender,
    dob,
    phone,
    class_name,
    createdAt,
  } = stateData;
  const { prospectus_arr } = list_data;

  const class_data = useSelector((state) => state.base.class_data.classes);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  const change_border = (id_name, border) => {
    document.getElementById(id_name).style.border = border;
    document.getElementById(id_name).style.borderRadius = "5px";
  };

  const validate_form = () => {
    if (name && father_name && class_id && gender && phone) {
      return true;
    } else {
      if (!name) {
        change_border("name_comp", "2px solid red");
      }
      if (!father_name) {
        change_border("f_name_comp", "2px solid red");
      }
      if (!class_id) {
        change_border("class_comp", "2px solid red");
      }
      if (!gender) {
        change_border("gender_comp", "2px dashed red");
      }
      if (!phone) {
        change_border("phone_comp", "2px solid red");
      }

      return false;
    }
  };

  // const [rct_prefix, setrct_prefix] = useState({});
  function get_prefixs(data, type) {
    if (data?.length > 0 && data) {
      let filteredData = data?.filter((item) => item?.type == type);

      if (filteredData && filteredData.length > 0) {
        let updatedItem = {
          ...filteredData[0],
          digits: filteredData[0].digit_count,
          start: filteredData[0].starts_with,
        };
        delete updatedItem.digit_count;
        delete updatedItem.starts_with;
        return updatedItem;
      } else {
        return {};
      }
    }
  }
  const parse_prefix_data = getKeyData("px");
  const RCT_PREFIX = get_prefixs(parse_prefix_data, "RCT_PREFIX");

  const [rct_prefix, setrct_prefix] = useState({
    start: RCT_PREFIX?.start || 0,
    digits: RCT_PREFIX?.digits || 0,
    prefix: RCT_PREFIX?.prefix || "",
  });
  const PSP_PREFIX = get_prefixs(parse_prefix_data, "PROSP_PREFIX");

  const [prosp_prefix, setprosp_prefix] = useState({
    start: PSP_PREFIX?.start || 0,
    digits: PSP_PREFIX?.digits || 0,
    prefix: PSP_PREFIX?.prefix || "",
  });

  const get_rct_prefix_data = () => {
    // if ((!(state?.id > 0))) {
    axios
      .get(BASE_URL + IMG_PREFIX + db_name + "/" + db_name + ".json")
      .then((res) => {
        setrct_prefix({
          start: res.data.rct_prefix?.start || 0,
          digits: res.data.rct_prefix?.digits || 0,
          prefix: res.data.rct_prefix?.prefix || "",
        });
      })
      .catch((err) => {
        console.log({ err });
      });
    // }
  };

  // useEffect(get_rct_prefix_data, []);
  const create_pros_st = () => {
    create_prospectus_api({
      ...stateData,
      rct_prefix,
      prosp_prefix,
    })
      .then((res) => {
        // console.log("res", res?.data);

        if (res?.data?.status == "-1") {
          OpenNotification("danger", res?.data?.message);
          return;
        }
        resetStateData()
        OpenNotification("success", "Student added successfully!");
        upd_state_data({ name: "" });
        upd_state_data({ father_name: "" });
        upd_state_data({ dob: new Date() });
        upd_state_data({ class_id: "" });
        upd_state_data({ phone: 0 });
        // get_pros_students();
        setlist_data({
          prospectus_arr: [...prospectus_arr, res.data.result],
          stored_arr: [...prospectus_arr, res.data.result],
        });
        // get_data(res?.data?.result?.id)
        // setIsOpen(true)
        // get_pros_students();
        close_formDialog();
        // openDialog()
        openrct(res?.data?.result?.id)
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured!");
      });
  };

  const update_pros_st = () => {
    update_prospectus_api({
      ...stateData,
    })
      .then((res) => {
        OpenNotification("success", "Student updated successfully!");
        const res_data = prospectus_arr.map((el) => {
          if (el.id == id) {
            return {
              id,
              name,
              father_name,
              class_id,
              gender,
              dob,
              phone,
              class_name,
              createdAt,
            };
          } else {
            return el;
          }
        });
        setlist_data({
          prospectus_arr: res_data,
          stored_arr: res_data,
        });
        close_formDialog();
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured!");
      });
  };

  const submit_values = () => {
    const form_validated = validate_form();
    if (form_validated) {
      // alert('form validated!');
      if (id > 0) {
        update_pros_st();
      } else {
        create_pros_st();
      }
    }
  };
  const [dialogIsOpen, setIsOpen] = useState(false);
  // const openDialog = () => {
  //   setIsOpen(true);
  // };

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
    get_recipt_details_api(param_data)
      .then((res) => {
        setIsOpen(true)
        setrow_data({
          ...row_data,
          installment_months: res.data.result[0]?.installment_months,
          installments: res.data.result[0]?.installments,
          // createdAt: res.data.result[0]?.createdAt,
          txn_date: res.data.result[0]?.txn_date,
          balance: res.data.result[0]?.balance,
          session: res.data.result[0]?.session,
          rct_id: res.data.result[0]?.rct_id,
          class_name: res.data.result[0]?.class_name,
          section_name: res.data.result[0]?.section_name,
          name: res.data.result[0]?.name,
          father_name: res.data.result[0]?.father_name,
        });
        setIsOpen(true)
        setfee_data(res.data.result);

      })
      .catch((err) => {
        console.log(err);
      });
  };
  const ref_print = useRef(null);
  const generateprint = useReactToPrint({
    documentTitle: "",
    content: () => ref_print.current,
  });
  // console.log(dialogIsOpen);

  return (
    <div className="w-full">
      <FormContainer className="flex justify-between items-center gap-4">
        <FormItem label="Student Name">
          <Input
            id="name_comp"
            className="w-[280px]"
            value={name}
            onChange={(e) => {
              upd_state_data({ name: e.target.value });
              change_border("name_comp", "1px solid rgb(209 213 219)");
            }}
          />
        </FormItem>

        <fieldset
          id="gender_comp"
          style={{
            border: "1px dashed rgb(209 213 219)",
            position: "relative",
            backgroundColor: "#fff",
            padding: "0px 20px 5px 20px",
            borderRadius: "5px",
            marginTop: "-12px",
          }}
        >
          <legend style={{ padding: "2px 6px" }}>
            <span>Gender</span>
          </legend>
          <Radio.Group
            onChange={(e) => {
              change_border("gender_comp", "1px dashed rgb(209 213 219)");
              upd_state_data({ gender: e });
            }}
            value={gender}
            style={{ flexDirection: "colomn-reverse", width: "100%" }}
          >
            <Radio value={1}>Male</Radio>
            <Radio value={2}>Female</Radio>
            <Radio value={3}>Other</Radio>
          </Radio.Group>
        </fieldset>
      </FormContainer>
      <FormContainer className="flex justify-between items-center gap-4">
        <FormItem label="Father Name">
          <Input
            id="f_name_comp"
            className="w-[280px]"
            value={father_name}
            onChange={(e) => {
              change_border("f_name_comp", "1px solid rgb(209 213 219)");
              upd_state_data({ father_name: e.target.value });
            }}
          />
        </FormItem>

        <FormItem label="Date of birth">
          <div id="dob_comp">
            <Input
              type="date"
              className="w-[280px]"
              value={dob ? dob : ""}
              onChange={(e) => {
                change_border("dob_comp", "1px solid rgb(209 213 219)");
                const today = new Date().setHours(0, 0, 0, 0);
                const selected_date = new Date(e.target.value).setHours(
                  0,
                  0,
                  0,
                  0
                );
                if (selected_date < today) {
                  upd_state_data({ dob: e.target.value });
                } else {
                  OpenNotification(
                    "danger",
                    "Please select correct date of birth!"
                  );
                }
              }}
            // clearable={false}
            />
          </div>
        </FormItem>
      </FormContainer>
      <FormContainer className="flex justify-between items-center gap-4">
        <FormItem label="Class">
          <Select
            id="class_comp"
            className="w-[280px]"
            options={class_options}
            value={
              class_id
                ? class_options.filter((el) => {
                  return el.value == class_id;
                })
                : ""
            }
            onChange={(e) => {
              change_border("class_comp", "1px solid rgb(209 213 219)");
              upd_state_data({ class_id: e.value, class_name: e.label });
            }}
          />
        </FormItem>

        <FormItem label="Phone">
          <Input
            id="phone_comp"
            value={phone}
            maxLength="10"
            className="w-[280px]"
            onChange={(e) => {
              change_border("phone_comp", "1px solid rgb(209 213 219)");
              upd_state_data({ phone: CleanNumText(e.target.value) });
            }}
          />
        </FormItem>
      </FormContainer>
      <div className="w-full flex justify-end gap-4">
        {/*<Button variant="solid" color="red" >
                    {'Reset'}
                    </Button>*/}
        <Button variant="solid" onClick={submit_values}>
          {id > 0 ? "Update" : "Save"}
        </Button>
      </div>
      {/* <Dialog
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
      </Dialog> */}
    </div>
  );
};

export default Propectus_form;
