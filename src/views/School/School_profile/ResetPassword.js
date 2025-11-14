import React, { useState } from "react";


import {
    Input,
    Button,
} from "components/ui";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { apiForgotPassword, apiResetPassword } from "services/AuthService";
import useTimeOutMessage from "utils/hooks/useTimeOutMessage";
import NavHeading from "utilities/NavHeading";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";

const ResetPassword = () => {
    const dbName = useSelector(
        (state) => state.base?.class_data?.schoolDbDetails?.db_name
    );

    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user
        ? JSON.parse(
            CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
                CryptoJS.enc.Utf8
            )
        )
        : {};
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [message, setMessage] = useTimeOutMessage();

    const EmailSchema = Yup.object().shape({
        email: Yup.string().email("Invalid email").required("Email is required"),
    });

    const OtpSchema = Yup.object().shape({
        otp: Yup.string()
            .matches(/^\d{4}$/, "OTP must be 4 digits")
            .required("OTP is required"),
    });

    const PasswordSchema = Yup.object().shape({
        password: Yup.string()
            .min(6, "Password must be at least 6 characters")
            .required("Password is required"),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref("password")], "Passwords must match")
            .required("Confirm password is required"),
    });

    const handleSendEmail = async (values, setSubmitting) => {
        try {
            const resp = await apiForgotPassword({ ...values, db_name: dbName });
            setEmail(values.email);
            setOtp(resp?.data?.otp || ""); // for testing only
            setStep(2);
        } catch (err) {
            setMessage(err?.response?.data?.message || "Error sending email");
        } finally {
            setSubmitting(false);
        }
    };

    const handleVerifyOtp = async (values, setSubmitting) => {
        try {
            // if (values.otp === otp) {
            if (values.otp.trim() === otp.toString().trim()) {
                setStep(3); // Move to Reset Password step
            } else {
                setMessage("Invalid OTP");
            }
        } catch (err) {
            setMessage("Failed to verify OTP");
        } finally {
            setSubmitting(false);
        }
    };

    const handleResetPassword = async (values, setSubmitting) => {
        try {
            const payload = {
                db_name: dbName,
                email,
                new_password: values.password,
            };
            await apiResetPassword(payload);
            setStep(4);
        } catch (err) {
            setMessage(err?.response?.data?.message || "Failed to reset password");
        } finally {
            setSubmitting(false);
        }
    };


    return (
        <div className="max-w-sm mx-auto mt-10 p-6 border rounded-xl shadow-lg bg-white">
            <NavHeading heading={"Change Password"} />
            {step === 1 && (
                <>
                    <h2 className="text-xl font-semibold mb-2">Change Password</h2>
                    <p className="text-gray-600 mb-4">
                        Enter your email to receive a verification code.
                    </p>
                    <Formik
                        initialValues={{ email: "" }}
                        validationSchema={EmailSchema}
                        // onSubmit={(values) => {
                        //   setEmail(values.email);
                        //   setStep(2);
                        // }}
                        onSubmit={(values, { setSubmitting }) =>
                            handleSendEmail(values, setSubmitting)
                        }
                    >
                        {({ errors, touched, isSubmitting }) => (
                            <Form>
                                <div className="mb-4">
                                    <Field
                                        // name="email"
                                        // type="email"
                                        // placeholder="Enter your email"
                                        // className="w-full px-4 py-2 border rounded-md"
                                        name="email"
                                        type="email"
                                        placeholder="Email"
                                        className="w-full"
                                        component={Input}
                                    />
                                    {errors.email && touched.email && (
                                        <div className="text-red-500 text-sm mt-1">
                                            {errors.email}
                                        </div>
                                    )}
                                </div>
                                <Button
                                    loading={isSubmitting}
                                    variant="solid"
                                    type="submit"
                                    className="w-full bg-blue-600 text-white py-2 rounded-md"
                                >
                                    Send Email
                                </Button>
                            </Form>
                        )}
                    </Formik>
                </>
            )}

            {step === 2 && (
                <>
                    <h2 className="text-xl font-semibold mb-2">Verify Email</h2>
                    <p className="text-gray-600 mb-4">
                        Enter the 4-digit OTP sent to <strong>{email}</strong>
                    </p>
                    <Formik
                        initialValues={{ otp: "" }}
                        validationSchema={OtpSchema}
                        onSubmit={(values, { setSubmitting }) => {
                            handleVerifyOtp(values, setSubmitting);
                        }}
                    // onSubmit={(values, { setSubmitting }) => {
                    //   // setOtp(values.otp);
                    //   // setStep(3);
                    //   handleVerifyOtp(values, setSubmitting);
                    // }}
                    >
                        {({ errors, touched, isSubmitting }) => (
                            <Form>
                                <div className="mb-4">
                                    <Field
                                        name="otp"
                                        type="text"
                                        placeholder="Enter OTP"
                                        maxLength="4"
                                        onInput={(e) => {
                                            e.target.value = e.target.value.replace(/\D/g, ""); // Only digits
                                        }}
                                        className="w-full px-4 py-2 border rounded-md"
                                    />
                                    {errors.otp && touched.otp && (
                                        <div className="text-red-500 text-sm mt-1">
                                            {errors.otp}
                                        </div>
                                    )}
                                </div>
                                <Button
                                    block
                                    loading={isSubmitting}
                                    type="submit"
                                    variant="solid"
                                    className="w-full bg-blue-600 text-white py-2 rounded-md"
                                >
                                    Verify OTP
                                </Button>
                            </Form>
                        )}
                    </Formik>
                </>
            )}

            {step === 3 && (
                <>
                    <h2 className="text-xl font-semibold mb-2">Set New Password</h2>
                    <p className="text-gray-600 mb-4">Enter your new password below.</p>
                    <Formik
                        initialValues={{ password: "", confirmPassword: "" }}
                        validationSchema={PasswordSchema}
                        onSubmit={(values, { setSubmitting }) =>
                            handleResetPassword(values, setSubmitting)
                        }
                    >
                        {({ errors, touched, isSubmitting }) => (
                            <Form>
                                <div className="mb-4">
                                    <Field
                                        // name="password"
                                        // type="password"
                                        // placeholder="New Password"
                                        // className="w-full px-4 py-2 border rounded-md"
                                        name="password"
                                        type="password"
                                        placeholder="New Password"
                                        className="w-full"
                                        component={Input}
                                    />
                                    {errors.password && touched.password && (
                                        <div className="text-red-500 text-sm mt-1">
                                            {errors.password}
                                        </div>
                                    )}
                                </div>
                                <div className="mb-4">
                                    <Field
                                        // name="confirmPassword"
                                        // type="password"
                                        // placeholder="Confirm Password"
                                        // className="w-full px-4 py-2 border rounded-md"
                                        name="confirmPassword"
                                        type="password"
                                        placeholder="Confirm Password"
                                        className="w-full"
                                        component={Input}
                                    />
                                    {errors.confirmPassword && touched.confirmPassword && (
                                        <div className="text-red-500 text-sm mt-1">
                                            {errors.confirmPassword}
                                        </div>
                                    )}
                                </div>
                                <Button
                                    block
                                    loading={isSubmitting}
                                    type="submit"
                                    variant="solid"
                                    className="w-full bg-green-600 text-white py-2 rounded-md"
                                >
                                    Submit
                                </Button>
                            </Form>
                        )}
                    </Formik>
                </>
            )}

            {step === 4 && (
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-green-600 mb-2">
                        Password Reset Successful
                    </h2>
                    <p className="text-gray-600">
                        Your password has been successfully reset
                    </p>
                </div>
            )}
        </div>
    );
};

export default ResetPassword;