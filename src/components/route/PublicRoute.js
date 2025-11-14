import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import appConfig from "configs/app.config";
import useAuth from "utils/hooks/useAuth";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import { useSelector } from "react-redux";
import CryptoJS from "crypto-js";

const { authenticatedEntryPath, authenticatedAdminEntryPath } = appConfig;

const PublicRoute = () => {
  const { authenticated } = useAuth();
  // const user_data = decryptData(useSelector((state) => state.auth.user), SCHOOL_DATA_ENCRYPTION_KEY);
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data?.db_name;
  // localStorage.setItem("user_menus", JSON.stringify(res?.data?.result))
  const nav_route =
    db_name == "admin" ? authenticatedAdminEntryPath : authenticatedEntryPath;

  return authenticated ? <Navigate to={nav_route} /> : <Outlet />;
};

export default PublicRoute;
