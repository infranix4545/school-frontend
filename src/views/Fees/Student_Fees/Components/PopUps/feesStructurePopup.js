import React, { useEffect, useState } from "react";

import {
  InputGroup,
  Button,
  Dialog,
  FormContainer,
  FormItem,
  Select,
  Input,
  Table,
  DatePicker,
} from "components/ui";
import { Field, Formik, Form } from "formik";
import useMediaQuery from "@mui/material/useMediaQuery";
import FeeStructureTable from "./Tables/feesStructureTable";
import fee_structure_pic from "../../../../../assets/ui/invoice.png";
import {
  get_fee_headers_api,
  get_fee_structure_api,
} from "services/SchoolService";
import Fee_chart_table from "./Tables/Fee_chart_table";
import { HiX } from "react-icons/hi";
import { useSelector } from "react-redux";
import Fee_chart_table_pdf from "./Tables/Fee_chart_table_pdf";
import { useReactToPrint } from "react-to-print";
import { MdOutlinePrint } from "react-icons/md";
const { Addon } = InputGroup;
const { Tr, Th, Td, THead, TBody } = Table;
const FeeStrcturePopup = (props) => {
  const {
    widthPop,
    classPop,
    student_fee_details,
    student_profile,
    flag,
    matches,
    matches_1024,
  } = props;
  const [dialogIsOpen, setIsOpen] = useState(false);
  // const matches = useMediaQuery("(max-width:1023px)");
  const startMonth = useSelector(
    (state) => state.base.session_list.session_start
  );

  const [fee_structure, setfee_structure] = useState([]);
  const [isCalled, setisCalled] = useState(false);
  const get_fee_structure = (class_id) => {
    get_fee_structure_api({ class_id })
      .then((result) => {
        setisCalled(true);
        const resp = result.data[0];
        const transformedData = {};
        resp.forEach((item) => {
          const { month, fee_header, amount } = item;

          if (!transformedData[month]) {
            transformedData[month] = {};
          }

          if (fee_header === "Tuition") {
            transformedData[month].tuition = amount;
          } else {
            transformedData[month][fee_header.toLowerCase()] = amount;
          }
        });

        const finalResult = Object.entries(transformedData).map(
          ([month, values]) => {
            return {
              month: parseInt(month),
              ...values,
            };
          }
        );

        // Find the index of the starting month
        let startIndex = finalResult.findIndex(
          (item) => item.month == startMonth
        );

        // Reorder the array
        let reorderedData = finalResult
          .slice(startIndex)
          .concat(finalResult.slice(0, startIndex));

        setfee_structure(reorderedData);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const openDialog = () => {
    setIsOpen(true);
    // console.log(student_profile);
    if (!isCalled) {
      get_fee_structure(student_profile?.class_id);
      get_headers();
    }
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpen(false);
  };
  const ref_p = React.useRef(null);
  const [print_comp, setprint_comp] = useState(false);

  const downloadPDF = useReactToPrint({
    documentTitle: "",
    // pageStyle: `.divider { background-color:red }`,
    // onAfterPrint: () => {
    //     setprint_flag(false);
    // },
    content: () => ref_p.current,
  });
  const create_pdf = () => {
    setprint_comp(true);
    setTimeout(() => {
      downloadPDF();
    }, 200);
  };
  const [header_arr, setheader_arr] = useState([]);

  const get_headers = () => {
    get_fee_headers_api({
      no_extra: true,
    })
      .then((res) => {
        // console.log(res.data);
        setheader_arr(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  useEffect(() => {
    setisCalled(false);
  }, [student_profile]);

  const showRespImage = !matches_1024 || matches;
  return (
    <>
      <Button
        disabled={student_profile.length == 0}
        onClick={() => openDialog()}
        // className={`mt-3`}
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
            <img src={fee_structure_pic} style={{ height: "24px" }} />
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
          {/* <img src={fee_structure_pic} style={{ height: "24px" }} /> */}
          <img
            src={fee_structure_pic}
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
          FEE SLAB
        </div>
      </Button>
      <Dialog
        contentClassName="p-0 overflow-hidden "
        closable={false}
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={"100%"}
      >
        <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
          <h5 className="">
            Fee Structure - Class {student_profile?.class_name}
          </h5>

          <h5 className="flex items-center justify-center cursor-pointer gap-2">
            <MdOutlinePrint onClick={create_pdf} className="mx-1" />
            <HiX onClick={onDialogClose} />
          </h5>
        </div>
        <div>
          <div className="border" style={{ width: "100%", overflowY: "auto" }}>
            <Fee_chart_table
              fee_structure={fee_structure}
              header_arr={header_arr}
            />
          </div>
        </div>
      </Dialog>
      {print_comp && (
        <Fee_chart_table_pdf
          ref_p={ref_p}
          fee_structure={fee_structure}
          header_arr={header_arr}
        />
      )}
    </>
  );
};

export default FeeStrcturePopup;
