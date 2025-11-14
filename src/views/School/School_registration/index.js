import React, { forwardRef, useState, useRef, useEffect } from "react";
import { FormContainer, Button, hooks, Steps } from "components/ui";
import { StickyFooter, ConfirmDialog, Loading } from "components/shared";
import * as Yup from "yup";
import { useLocation, useNavigate } from "react-router-dom";
import NavHeading from "utilities/NavHeading";
import OpenNotification from "utilities/ToastNotification";
import {
  get_school_data,
  register_school,
  update_school,
} from "services/SchoolService";
import Form_container_page from "./Form_container_page";
import { getKeyData, updateKeyData } from "constants/app.constant";

const { useUniqueId } = hooks;

const dummyForm = forwardRef((props, ref) => {
  const location = useLocation();
  const { state } = location;
  // console.log("state",state?.board);
  const [school_data, setschool_data] = useState({});
  const stepRef = useRef(0);
  const [step, setstep] = useState(0);
  const navigate = useNavigate();

  const { type, initialData, onFormSubmit, onDiscard, onDelete } = props;

  const newId = useUniqueId("product-");

  const step_2_validations =
    step == 2
      ? {
        week_off_from: Yup.string().required("Required"),
        week_off_to: Yup.string().required("Required"),
        session_from: Yup.number().required("Required"),
        session_to: Yup.number().required("Required"),
      }
      : {};

  const step_1_validations =
    step == 0
      ? {
        name: Yup.string().required("Required"),
        desc: Yup.string().max(2000).required("Required"),
        // website: Yup.string().required('Required'),
        phone: Yup.string()
        .required('Phone number is required')
        .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
        email: Yup.string()
        .required('Email is required')
        .email('Enter a valid email address'),
        board: Yup.string().required("Required"),
        branch_code: Yup.string().required("Required"),
        address: Yup.string().required("Required"),
        state: Yup.string().required(" "),
        city: Yup.string().required(" "),
        short_name: Yup.string().required("Required"),
        // affiliation_no: Yup.string().required('Required')
        // lat: Yup.number().required('Required'),
        // long: Yup.number().required('Required')
      }
      : {};

  const validationSchema = Yup.object().shape({
    ...step_1_validations,
    ...step_2_validations,
  });
  const [loader, setloader] = useState(false)
  // const school_reg = async (values, func) => {
  //   if (values.id) {
  //     setloader(true)
  //     update_school(values)
  //       .then((res) => {
  //         const school_update = {
  //           sd: values,
  //         };
  //         updateKeyData(school_update);
  //         if (func) {
  //           func();
  //         }
  //         setstep(step + 1);
  //         values.step = parseInt(values.step) + 1;
  //         if (step == 1) {
  //           values.contact_info = res?.data.contact_info
  //             ?.filter((item) => {
  //               return !item.deleted || item.deleted == false;
  //             })
  //             ?.map((item) => {
  //               return {
  //                 id: item.id,
  //                 type: item.type,
  //                 name: item.name,
  //                 email: item.email,
  //                 phone: item.phone,
  //                 qualification: item.qualification,
  //                 primary: item.primary,
  //                 pic_file: item.profile,
  //                 profile: item.profile,
  //                 deleted: false,
  //               };
  //             });
  //           const school_update_contact = {
  //             sc: values.contact_info,
  //           };
  //           updateKeyData(school_update_contact);
  //           OpenNotification("success", "School Created Succesfully")
  //         } else if (step == 2) {
  //           values.shift_settings = [
  //             ...values.shift_settings.filter((item) => {
  //               const item_id = item.id ? item.id : 0;
  //               return item_id != 0;
  //             }),
  //             ...res.data.new_shifts_response,
  //           ];
  //         }
  //         setloader(true)

  //       })
  //       .catch((Err) => {
  //         console.log(Err);
  //       });
  //   } else {
  //     setloader(true)
  //     register_school(values)
  //       .then((res) => {
  //         if (func) {
  //           func();
  //         }
  //         setstep(step + 1);
  //         values.m_id = res.data.m_id;
  //         values.id = res.data.data.id;
  //         values.reg_db_name = res.data.db_name;
  //         values.logo_name = res.data.logo;
  //         values.cover_name = res.data.cover;
  //         values.logo = "";
  //         values.cover = "";
  //         values.step = parseInt(values.step) + 1;
  //         setloader(false)
  //         OpenNotification("success", "School Registered Succesfully")
  //         // setstep(step + 1);
  //         // console.log(res);
  //       })
  //       .catch((Err) => {
  //         console.log(Err);
  //       });
  //   }
  // };
  const school_reg = async (values, func) => {
    setloader(true);

    if (values.id) {
      update_school(values)
        .then((res) => {
          const school_update = { sd: values };
          updateKeyData(school_update);

          if (func) func();

          values.step = parseInt(values.step) + 1;
          setstep(step + 1);

          if (step === 1) {
            values.contact_info = res?.data.contact_info
              ?.filter(item => !item.deleted)
              ?.map(item => ({
                id: item.id,
                type: item.type,
                name: item.name,
                email: item.email,
                phone: item.phone,
                qualification: item.qualification,
                primary: item.primary,
                pic_file: item.profile,
                profile: item.profile,
                deleted: false,
              }));

            updateKeyData({ sc: values.contact_info });
            OpenNotification("success", "School Updated Successfully");
          } else if (step === 2) {
            values.shift_settings = [
              ...values.shift_settings.filter(item => item.id),
              ...res.data.new_shifts_response,
            ];
          }

          setloader(false);
        })
        .catch((err) => {
          console.error("Update School Error:", err);
          setloader(false);
          OpenNotification("error", err?.response?.data?.message || "Failed to update school.");
        });
    } else {
      register_school(values)
        .then((res) => {
          if (func) func();

          values.m_id = res.data.m_id;
          values.id = res.data.data.id;
          values.reg_db_name = res.data.db_name;
          values.logo_name = res.data.logo;
          values.cover_name = res.data.cover;
          values.logo = "";
          values.cover = "";
          values.step = parseInt(values.step) + 1;

          setstep(step + 1);
          setloader(false);

          OpenNotification("success", "Success");
        })
        .catch((err) => {
          console.error("Register School Error:", err);
          setloader(false);
          OpenNotification("error", err?.response?.data?.message || "Failed to register school.");
        });
    }
  };

  const update_school_details = async (data) => {
    update_school(data)
      .then((res) => {
        setstep(step + 1);
        console.log(res);
      })
      .catch((Err) => {
        console.log(Err);
      });
  };

  const [err_name, seterr_name] = useState("");
  const getUpdate_values = () => {
    if (state) {
      get_school_data({
        ...state,
        reg_db_name: state?.db_name,
      })
        .then((res) => {
          if (
            res.data.length > 0 &&
            !(res.data.name == "SequelizeConnectionError")
          ) {
            const new_obj = {
              ...res.data[0],
              m_id: state?.m_id,
              week_off_from: res.data[0]?.shift_settings[0]?.week_off_from || "",
              week_off_to: res.data[0]?.shift_settings[0]?.week_off_to || "",
              session_to: res.data[0]?.shift_settings[0]?.session_to || "",
              session_from: res.data[0]?.shift_settings[0]?.session_from || "",
              reg_db_name: res.data[0].db_name,
            };
            setschool_data(new_obj);
          } else {
            seterr_name("SequelizeConnectionError");
            setschool_data({
              ...state,
              m_id: state?.m_id,
              reg_db_name: state.db_name,
            });
          }
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  useEffect(() => {
    getUpdate_values();
  }, []);
  return (
    <div
      style={{
        padding:
          Object.keys(school_data).length > 0
            ? "32px 0px 20px 0px"
            : "20px 0px",
        position: "relative",
      }}
    >
      <NavHeading heading="SCHOOL REGISTRATION" />
      {state &&
        err_name != "SequelizeConnectionError" &&
        Object.keys(school_data).length == 0 && <Loading loading={true} />}
      {Object.keys(school_data).length > 0 && (
        <Form_container_page
          state={state}
          ref={ref}
          step={step}
          setstep={setstep}
          initialData={{
            ...school_data,
            m_id: state?.m_id,
            step: 0,
            // reg_db_name: state.db_name
          }}
          loader={loader}
          school_data={school_data}
          school_reg={school_reg}
          onDelete={onDelete}
          type={type}
          validationSchema={validationSchema}
        // DeleteProductButton={<DeleteProductButton/>}
        />
      )}
      {Object.keys(school_data)?.length == 0 && (
        <Form_container_page
          state={state}
          ref={ref}
          step={step}
          setstep={setstep}
          initialData={{
            ...initialData,
            m_id: "",
          }}
          school_data={school_data}
          school_reg={school_reg}
          onDelete={onDelete}
          type={type}
          validationSchema={validationSchema}
          loader={loader}

        // DeleteProductButton={<DeleteProductButton/>}
        />
      )}
      <div style={{ width: "100%", height: "20px" }}></div>
    </div>
  );
});

dummyForm.defaultProps = {
  type: "edit",
  initialData: {
    id: "",
    m_id: "",
    reg_db_name: "",
    step: 0,
    name: "",
    short_name: "",
    website: "",
    board: "",
    branch_code: "",
    desc: "",
    address: "",
    state: "",
    city: "",
    lat: "",
    long: "",
    logo: "",
    cover: "",
    logo_name: "",
    cover_name: "",
    week_off_from: "",
    week_off_to: "",
    session_from: "",
    session_to: "",
    shift_settings: [],
    contact_info: [],
    google_address: "",
    affiliation_no: null,
    affiliation_no: "",
  },
};

export default dummyForm;
