import { Button, Dialog, Radio, Select } from "components/ui";
import React, { useEffect, useState } from "react";
import { HiX } from "react-icons/hi";
import { useSelector } from "react-redux";
import {
  get_count_installment_no_api,
  promote_student_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { get_classes } from "services/SchoolService";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
const Promotion_popup = ({
  selected_list,
  setselected_list,
  setdemotion_list,
  demotion_list,
  get_demotion_list,
  get_promotion_list,
  is_new_filter_created,
  selected_class
}) => {
  const [dialogIsOpen, setIsOpen] = useState(false);

  const [section_options, setsection_options] = useState([]);
  const [section_id, setsection_id] = useState(0);
  const [class_id, setclass_id] = useState(0);
  const [m_class_id, set_m_class_id] = useState(0);

  const [new_class_flag, setnew_class_flag] = useState(true);
  const [max_installments, setmax_installments] = useState(0);
  const [starting_installment, setstarting_installment] = useState(0);

  useEffect(() => {
    if (class_id > 0) {
      // console.log();
      const section_data = next_class_option
        .filter((item) => {
          return item.id == class_id;
        })
        .map((item) => {
          return item.class_sections_tables.map((item) => {
            return {
              label: item.section,
              value: item.id,
            };
          });
        })[0];
      setsection_options(section_data);
    }
  }, [class_id]);

  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);

  const openDialog = () => {
    if (selected_list.length > 0) {
      setIsOpen(true);
      setsection_id(0);
      setclass_id(0);
      setsection_options([]);
    } else {
      OpenNotification("danger", "Select students first!");
    }
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const session_data = useSelector((state) => state);
  const session_options = useSelector(
    (state) => state.base.session_list.session_options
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
  const [class_name, setclass_name] = useState("");
  const [section_name, setsection_name] = useState("");

  const getNextSession = (current_session, session_options) => {
    let d;
    const currentIndex = session_options.findIndex(
      (session) => session.value === current_session
    );

    if (currentIndex !== -1 && currentIndex < session_options.length - 1) {
      d = session_options[currentIndex + 1].value;
    }
    return d;
  };
  const { session_list } = useSelector(state => state?.base)

  const [next_class_option, setnext_class_option] = useState([]);
  const sessionOptions = session_list?.session_options || [];

  const sortedSessions = sessionOptions
    .map((item) => item?.value)
    .filter(Boolean)
    .sort((a, b) => {
      const [aStart] = a.split('-').map(Number);
      const [bStart] = b.split('-').map(Number);
      return aStart - bStart;
    });

  const currentIndex = sortedSessions.findIndex((val) => val === current_session);
  const nextSession = sortedSessions[currentIndex + 1] || null;
  useEffect(() => {
    get_classes()
      .then((res) => {
        setnext_class_option(res?.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);
  const class_options = next_class_option?.map((item) => {
    return {
      label: item.class_name,
      value: item.id + '_' + item?.m_class_id,
    };
  }).filter((item) => item?.value?.split("_")[0] > selected_list[0]?.class_id);
  const [loader, setloader] = useState(false)
  const onDialogOk = (e) => {
    //  console.log({
    //   selected_list,
    //   class_id,
    //   class_name,
    //   section_name,
    //   section_id,
    //   max_installments,
    //   starting_installment,
    //   m_class_id,
    // });

    setloader(true)
    promote_student_api({
      selected_list,
      class_id,
      class_name,
      section_name,
      section_id,
      max_installments,
      starting_installment,
      m_class_id,
    })
      .then((result) => {
        if (result?.data?.status == 2) {
          OpenNotification("danger", result?.data?.message)
          return
        }
        // get_demotion_list();
        get_promotion_list()
        setIsOpen(false);
        setselected_list([]);
        OpenNotification("success", "Promotion successfull!");
        setloader(false)
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const get_installment_count = (class_id) => {
    get_count_installment_no_api({ class_id, promotion: true })
      .then((result) => {
        setmax_installments(result.data.count);
        setstarting_installment(result.data.rows[0].deposit_month);
      })
      .catch((err) => {
        console.log(err);
      });
  };


  return (
    <>
      <Button
        size="sm"
        style={{ backgroundColor: "green", color: "#fff" }}
        onClick={openDialog}
        disabled={is_new_filter_created?.length == 0}
      >
        Promote
      </Button>
      <Dialog
        contentClassName="p-0 pb-5"
        closable={false}
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
      >
        <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
          <h5 className="">Promote Students from Class {selected_class[0]?.label}</h5>

          <h5 className="flex items-center justify-center cursor-pointer">
            <HiX onClick={onDialogClose} />
          </h5>
        </div>
        <div className="w-full p-4 pb-0">
          <fieldset
            className=" mb-4 border"
            style={{
              backgroundColor: "#fff",
              padding: "5px 20px 5px 20px",
              width: "100%",
              borderRadius: "6px",
            }}
          >
            <legend
              style={{
                backgroundColor: "#fff",
                padding: "2px 6px",
                borderRadius: "4px",
                border: "1px solid #D8D8D8",
              }}
            >
              <b>Promote to</b>
            </legend>
            <Radio.Group
              value={new_class_flag}
              onChange={(e) => {
                setnew_class_flag(!new_class_flag);
                // console.log(e);
                if (e == false) {
                  setclass_id(selected_list[0]?.class_id)
                } else {
                  setclass_id(0)
                }

              }}
            >
              <Radio value={true}>New Class</Radio>
              <Radio value={false}>Same class</Radio>
            </Radio.Group>
          </fieldset>
          <fieldset
            className="mb-4 border"
            style={{
              backgroundColor: "#fff",
              padding: "5px 20px 5px 20px",
              width: "100%",
              borderRadius: "6px",
            }}
          >
            <legend
              style={{
                backgroundColor: "#fff",
                padding: "2px 6px",
                borderRadius: "4px",
                border: "1px solid #D8D8D8",
              }}
            >
              <b>Promote to class</b>
            </legend>
            <Select
              size="sm"
              isDisabled={!new_class_flag}
              options={class_options}
              value={
                class_options?.length > 0
                  ? class_options.filter((li) => {
                    return li?.value?.split('_')[0] == class_id;
                  })[0]
                  : ""
              }
              onChange={(e) => {
                setclass_id(e?.value?.split("_")?.[0]);
                set_m_class_id(e?.value?.split("_")?.[1])
                setsection_id(0);

                setclass_name(e.label);
                get_installment_count(e?.value?.split("_")?.[0]);
              }}
              className="mb-2 mt-1"
              placeholder="Select class"
            />
            <Select
              size="sm"
              options={section_options}
              value={
                section_id && section_options?.length > 0
                  ? section_options.find((li) => li.value == section_id)
                  : null
              }
              onChange={(e) => {
                setsection_id(e?.value ?? 0);
                setsection_name(e?.label ?? "");
              }}
              className="mb-2"
              placeholder="Select section"
            />

          </fieldset>
          <div className="w-full flex justify-between items-center">
            <Button
              size="sm"
              style={{ backgroundColor: "red", color: "#fff" }}
              onClick={onDialogClose}
            >
              Cancel
            </Button>
            <Button
              disabled={!class_id || !section_id}
              loading={loader}
              size="sm"
              style={{ backgroundColor: "green", color: "#fff" }}
              onClick={onDialogOk}
            >
              Promote
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default Promotion_popup;
