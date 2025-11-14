import { Dropdown, Tooltip } from "components/ui";
import React from "react";
import { HiDownload } from "react-icons/hi";
import { borderColors } from "./color";
import { useLocation } from "react-router-dom";
import { check_permission, getPermissionsByPath } from "constants/app.constant";

const DownloadDDL = ({ pdf_func, csv_func, disabled }) => {
  const renderToggle = (
    <Tooltip title={"Download"}>
      <div
        className="hover"
        style={{
          padding: "5px",
          borderRadius: "8px",
          border: "1px solid " + borderColors.gray,
          marginTop: "5px",
          cursor: "pointer",
        }}
      >
        <HiDownload size={24} />
      </div>
    </Tooltip>
  );
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  return (
    <>
      {(check_permission(permissions, '5') || check_permission(permissions, '4')) && (
        <Dropdown
          disabled={disabled}
          placement="middle-end-top"
          renderTitle={renderToggle}
        >
          {check_permission(permissions, '5') && (
            <Dropdown.Item onClick={csv_func} eventKey="a">
              <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
            </Dropdown.Item>
          )}
          {check_permission(permissions, '4') && (
            <Dropdown.Item eventKey="b">
              <p onClick={pdf_func} style={{ textAlign: "center", width: "100%" }}>
                PDF
              </p>
            </Dropdown.Item>
          )}
        </Dropdown>
      )}
    </>
  );
};

export default DownloadDDL;
