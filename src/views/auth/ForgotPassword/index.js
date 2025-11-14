import React from "react";
import ForgotPasswordForm from "./ForgotPasswordForm";

const ForgotPassword = () => {
  return (
    <div className="relative z-10">
      <ForgotPasswordForm disableSubmit={false} />
    </div>
  );
};

export default ForgotPassword;
