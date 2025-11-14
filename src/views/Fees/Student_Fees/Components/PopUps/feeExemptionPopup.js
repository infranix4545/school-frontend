import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  FormContainer,
  FormItem,
  Select,
  Input,
  Table,
  InputGroup,
} from "components/ui";
import useMediaQuery from "@mui/material/useMediaQuery";
import Fees_Expetion_Table from "./Tables/Fees_Expetion_Table";
import fee_exemption_pic from "../../../../../assets/ui/money withdrawal.png";
import { get_st_exemptions_api } from "services/SchoolService";
const { Tr, Th, Td, THead, TBody } = Table;
const FeeExemptionPopup = (props) => {
  const {
    widthPop,
    student_fee_details,
    student_profile,
    matches,
    matches_1024,
  } = props;
  const [dialogIsOpen, setIsOpen] = useState(false);
  const [exemption_arr, setexemption_arr] = useState([]);
  const [isCalled, setisCalled] = useState(false);

  // const matches = useMediaQuery("(max-width:1023px)");
  const openDialog = () => {
    setIsOpen(true);
    if (!isCalled) {
      get_st_exemptions();
    }
  };

  const get_st_exemptions = () => {
    const class_id = student_profile?.class_id;
    const p_id = student_profile?.p_id;
    get_st_exemptions_api({ class_id, p_id })
      .then((result) => {
        if (result.data.length > 0) {
          setisCalled(true);

          setexemption_arr(result.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpen(false);
  };
  useEffect(() => {
    setisCalled(false);
  }, [student_profile]);

  const showRespImage = !matches_1024 || matches;
  return (
    <>
      {/*<Button
                disabled={student_profile.length == 0}
                size="sm" variant="solid"
                style={{ fontSize: "13px", width: widthPop }}
            onClick={() => openDialog()}>FEE EXEMPTION</Button>*/}

      <Button
        disabled={student_profile.exempted == false}
        onClick={() => openDialog()}
        // className={`mt-3 `}
        //   ${
        //   matches
        //     ? "h-[70px] w-[100%]"
        //     : matches_1024
        //     ? "h-[40px] w-[90px]"
        //     : "h-[70px] w-[100%]"
        // }
        style={{
          // height: "70px",
          // height: matches ? "70px" : matches_1024 ? "40px" : "70px",
          // width: matches ? "100%" : matches_1024 ? "84px" : "100%",
          height: matches ? "70px" : matches_1024 ? "40px" : "70px",
          // width: matches ? "100%" : matches_1024 ? "100%" : "100%",
          alignItems: "center",
          // width: "100%",
          backgroundColor: "#5247E2",

          display: matches ? "" : matches_1024 ? "flex" : "",
          gap: matches ? "" : matches_1024 ? "4px" : "",
          paddingLeft: matches ? "" : matches_1024 ? "4px" : "",
          paddingRight: matches ? "" : matches_1024 ? "4px" : "",
          flex: 1,
          justifyContent: "center",
        }}
      >
        {/* {(matches || !matches_1024) && (
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img src={fee_exemption_pic} style={{ height: "24px" }} />
          </div>
        )} */}
        {/* {!matches && ( */}
        <div
          style={{
            // width: "100%",
            width: matches ? "100%" : matches_1024 ? "16px" : "100%",
            ...(showRespImage
              ? {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }
              : {}),
          }}
        >
          <img
            src={fee_exemption_pic}
            style={{
              height: matches ? "24px" : matches_1024 ? "16px" : "24px",
            }}
          />
        </div>
        {/* )} */}
        <div
          className="mt-1"
          style={{
            fontSize: "10px",
            color: "#fff",
            ...(showRespImage
              ? {
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }
              : {}),
          }}
        >
          {/* {matches ? "MY EXEMPTIONS" : "EXEMPTIONS"} */}
          EXEMPT
        </div>
      </Button>
      <Dialog
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={650}
      >
        <h5 className="mb-4">Fee Exemption</h5>
        <div>
          <Fees_Expetion_Table exemption_arr={exemption_arr} />
        </div>
      </Dialog>
    </>
  );
};

export default FeeExemptionPopup;
