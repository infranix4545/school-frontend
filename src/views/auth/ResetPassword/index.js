import React from "react";
import ResetPasswordForm from "./ResetPasswordForm";

const ResetPassword = () => {
  return (
    <div className="relative z-10">
      <ResetPasswordForm disableSubmit={false} />
    </div>
  );
};

export default ResetPassword;
