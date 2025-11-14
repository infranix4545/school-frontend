import React, { useEffect, useState } from "react";
import {
  Input,
  Button,
  Checkbox,
  FormItem,
  FormContainer,
  Alert,
} from "components/ui";
import { PasswordInput, ActionLink } from "components/shared";
import useTimeOutMessage from "utils/hooks/useTimeOutMessage";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import useAuth from "utils/hooks/useAuth";
import { useDispatch } from "react-redux";
import {
  setClasses,
  setschooldetails,
} from "store/base/classSlice";
import {
  get_classes,
} from "services/SchoolService";
import { BASE_URL } from "constants/api.constant";
import axios from "axios";
import CryptoJS from "crypto-js";
import { useNavigate } from "react-router-dom";
const validationSchema = Yup.object().shape({
  user_name: Yup.string().required("Please enter your user name"),
  password: Yup.string().required("Please enter your password"),
  rememberMe: Yup.bool(),
});


const SignInForm = (props) => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const {
    disableSubmit = false,
    className,
    forgotPasswordUrl = "/forgot-password",
    signUpUrl = "/sign-up",
  } = props;

  const [message, setMessage] = useTimeOutMessage();
  const [db_name, setdb_name] = useState();
  const { signIn } = useAuth();


  // const ongoing = findOngoingSession(sessions);
  // console.log("Ongoing Session:", ongoing);

  // return CryptoJS.AES.encrypt(data, key).toString(); // Encrypt and return as a string
  const getUserIP = async () => {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch (error) {
      console.error('Error fetching IP:', error);
      return null;
    }
  };
  const getPlatformInfo = () => {

    return {
      platform: navigator.platform, // OS info (e.g., "Win32", "Linux", "MacIntel")
      userAgent: navigator.userAgent, // Full user agent string
      browser: navigator.userAgent.includes('Chrome') ? 'Chrome' : 'Other',
    };
  };

  const getLocation = async () => {
    try {
      const response = await fetch('https://ipapi.co/json/');
      if (!response.ok) throw new Error("Failed to fetch location");
      const data = await response.json();
      return {
        location: `${data?.city || ""}, ${data?.country_name || ""}`,
        ipv6: data?.ip || "",
      };
    } catch (error) {
      console.error("Location fetch error:", error.message);
      return {
        location: "",
        ipv6: "",
      };
    }
  };


  const onSignIn = async (values, setSubmitting) => {
    const { user_name, password, employee_id } = values;
    if (values.rememberMe) {
      localStorage.setItem('rememberedUser', JSON.stringify({
        user_name: values.user_name,
        password: values.password,
        rememberMe: true,
      }));
    } else {
      localStorage.removeItem('rememberedUser');
    }

    setSubmitting(true);
    const { location, ipv6 } = await getLocation();
    const ip = ipv6;
    const platformInfo = getPlatformInfo();
    const city = location


    const payload = {
      user_id: employee_id, // Example user ID
      request_ip: ip,
      platform: platformInfo.platform + '/' + platformInfo.browser,
      location: city, // You can fetch from ipapi if needed
    };
    const result = await signIn({ ...payload, staff_id: employee_id, user_name, password, db_name });
    console.log(result);

    if (result.status == "failed") {
      setMessage(result.message);
    } else {
      if (result.db_name != "admin") {
        get_classes({
          db_name_1: result.db_name,
          session_y: result.session_year,
        })
          .then((res) => {
         console.log("ramukaka",res)
            dispatch(
              setClasses(
                res.data.map((li) => {
                  return {
                    ...li,
                    class: li.class_name,
                  };
                })
              )
            );  

          })
          .catch((err) => {
            console.log(err);
          });
      }
    }
    setSubmitting(false);
  };

 // const host_name = "demo.schoolmantra.in";
  // const host_name = "upsadmin.schoolmantra.in"
  // const host_name = "admin.shafipublicschool.com"
  //  const host_name = window.location.hostname
   const host_name = "lhps.schoolmantra.in";



  const secretKey = "schoolmantra"; // Keep this key secure

  useEffect(() => {
    if (host_name == "admin.schoolmantra.com") {
      navigate("/admin-sign-in")
    } else {
      const loginLanding = async () => {
        try {
          const response = await axios.post(`${BASE_URL}login-landing`, {
            admin_url: host_name,
          });
          console.log("utkarsh",response)
          const bytes = CryptoJS.AES.decrypt(response.data?.schoolData, secretKey);
          const decryptedText = bytes.toString(CryptoJS.enc.Utf8);
          setdb_name(JSON.parse(decryptedText)?.db_name);
                    // console.log("utkarsh",decryptedText)

          dispatch(setschooldetails(JSON.parse(decryptedText)));
        } catch (error) {
          console.error(
            "Error:",
            error.response ? error.response.data : error.message
          );

        }
      };
      loginLanding();
    }
  }, []);
  function sortMenus(menus) {
    // Sort main menus based on parent_sequence
    menus.sort((a, b) => a.parent_sequence - b.parent_sequence);

    // Sort submenus recursively based on sequence
    const sortSubMenus = (menu) => {
      if (menu.subMenu && menu.subMenu.length > 0) {
        menu.subMenu.sort((a, b) => a.sequence - b.sequence);
        menu.subMenu.forEach(sortSubMenus);
      }
    };

    menus.forEach(sortSubMenus);
    return menus;
  }

  const savedUser = JSON.parse(localStorage.getItem('rememberedUser'));


  return (
    <>
      {/* {loader ? <Loader loading={loader} />
        : */}
      <div className="mb-6">
        {message && (
          <Alert className="mb-4" type="danger" showIcon>
            {message}
          </Alert>
        )}
        <Formik
          // initialValues={{
          //   employee_id: "1",
          //   userName: "admin",
          //   user_name: "",
          //   password: "",
          //   rememberMe: true,
          // }}
          initialValues={{
            employee_id: "1",
            userName: "admin",
            user_name: savedUser?.user_name || "",
            password: savedUser?.password || "",
            rememberMe: savedUser?.rememberMe || false,
          }}


          validationSchema={validationSchema}
          onSubmit={(values, { setSubmitting }) => {
            if (!disableSubmit) {
              onSignIn(values, setSubmitting);
            } else {
              setSubmitting(false);
            }
          }}
        >
          {({ touched, errors, isSubmitting }) => (
            <Form>
              <FormContainer>

                <FormItem
                  label="Email"
                  invalid={errors.user_name && touched.user_name}
                  errorMessage={errors.user_name}
                >
                  {/* <Field
                    type="text"
                    autoComplete="off"
                    name="user_name"
                    placeholder="User name"
                    component={Input}
                  /> */}
                  <Field
                    type="text"
                    autoComplete="username"
                    name="user_name"
                    placeholder="User name"
                    component={Input}
                  />

                </FormItem>
                <FormItem
                  label="Password"
                  invalid={errors.password && touched.password}
                  errorMessage={errors.password}
                >
                  {/* <Field
                    autoComplete="off"
                    name="password"
                    placeholder="Password"
                    component={PasswordInput}
                  /> */}
                  <Field
                    autoComplete="current-password"
                    name="password"
                    placeholder="Password"
                    component={PasswordInput}
                  />

                </FormItem>
                <div className="flex justify-between mb-6">
                  <Field className="mb-0" name="rememberMe">
                    {({ field, form }) => (
                      <Checkbox
                        color="green-500"
                        checked={field.value}
                        onChange={(e) => {
                          form.setFieldValue(field.name, e);
                        }}
                      >
                        Remember Me
                      </Checkbox>
                    )}
                  </Field>
                  <ActionLink to={forgotPasswordUrl}>Forgot Password?</ActionLink>
                </div>
                <Button
                  block
                  loading={isSubmitting}
                  variant="solid"
                  type="submit"
                >
                  {isSubmitting ? "Signing in..." : "Sign In"}
                </Button>

              </FormContainer>
            </Form>
          )}
        </Formik>
      </div>

    </>
  );
};
export default SignInForm;
