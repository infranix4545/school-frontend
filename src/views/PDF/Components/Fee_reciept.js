import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import "../pdf_print.css";
import {
  get_recipt_details_api,
  get_student_fee_details_api,
} from "services/SchoolService";
import Tr from "components/ui/Table/Tr";
import Fee_rct_comp from "./Fee_rct_comp";
import { Dialog, Spinner } from "components/ui";
import { HiX } from "react-icons/hi";
import { ImSpinner9 } from "react-icons/im";

const Fee_reciept = (props) => {
  const {
    row,
    student_profile,
    fee_data,
    setfee_data,
    row_data,
    setrow_data,
    collection_table,
    installment_months,
  } = props;
  const [dialogIsOpen, setIsOpen] = useState(false);

  const openDialog = () => {
    setIsOpen(true);
  };
  const onDialogClose = (e) => {
    // console.log('onDialogClose', e)
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    // console.log('onDialogOk', e)
    setIsOpen(false);
  };

  const ref_p = useRef(null);
  const generatepdf = useReactToPrint({
    documentTitle: "",
    content: () => ref_p.current,
  });



  useEffect(() => {
    if (fee_data.length > 0 && collection_table) {
      setTimeout(() => {
        generatepdf();
      }, 850);
    }
  }, [fee_data]);

  // console.log({fee_data});

  const installment_months_key = installment_months
    ? { installment_months }
    : {};
  const [loader, setloader] = useState(false)
  return (
    <>
      <Dialog
        // contentClassName="p-0 overflow-hidden  bg-transparent shadow-none"
        closable={false}
        isOpen={loader}
        style={{
          content: {
            marginTop: 250,
            marginLeft: "50%"
          },
        }}
        contentClassName="pb-0 px-0 bg-transparent shadow-none"
        onClose={() => { }}
        onRequestClose={() => { }}
      >
        {/* <div className="items-center justify-center mt-[20%]"> */}
        <Spinner size={"3.2rem"} indicator={ImSpinner9} />
        {/* </div> */}
      </Dialog>
      <Dialog
        contentClassName="p-0 overflow-hidden"
        closable={false}
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={600}
      >
        <div className="w-full pb-2">
          <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
            <div>&nbsp;</div>
            <h5 className="">Fee Reciept</h5>
            <h5 className="flex items-center justify-center cursor-pointer">
              <HiX onClick={onDialogClose} />
            </h5>
          </div>
          <Fee_rct_comp
            student_profile={student_profile}
            fee_data={fee_data}
            row_data={row_data}
            generatepdf={generatepdf}
            dialog={true}
            show_footer={false}
          />
        </div>
      </Dialog>
      {collection_table && (
        <span
          style={{ cursor: "pointer", width: "100%" }}
          onClick={() => {
            const param_data = {
              t_id: row.id,
            };
            setloader(true)
            setfee_data([]);
            get_recipt_details_api(param_data)
              .then((res) => {

                openDialog();
                setfee_data(res.data.result);
                setrow_data({
                  ...row,
                  ...installment_months_key,
                  rct_id: res.data.result[0]?.rct_id,
                  st_id: res.data.result[0]?.st_id,
                  scholar_no: res.data.result[0]?.scholar_no,
                });
                setloader(false)
              })
              .catch((err) => {
                console.log(err);
              });
          }}
        >
          {props.children}
        </span>
      )}
      {!collection_table && (
        <Tr
          style={{ cursor: "pointer" }}
          onClick={() => {
            // console.log((student_profile));
            const param_data = {
              t_id: row.id,
            };
            setloader(true)

            setfee_data([]);
            get_recipt_details_api(param_data)
              .then((res) => {

                setrow_data({
                  ...row,
                  installment_months: res.data.result[0]?.installment_months,
                  installments: res.data.result[0]?.installments,
                  // createdAt: res.data.result[0]?.createdAt,
                  txn_date: res.data.result[0]?.txn_date,
                  balance: res.data.result[0]?.balance,
                  session: res.data.result[0]?.session,
                  rct_id: res.data.result[0]?.rct_id,
                  class_name: res.data.result[0]?.class_name,
                  section_name: res.data.result[0]?.section_name,
                  name: res.data.result[0]?.name,
                  father_name: res.data.result[0]?.father_name,
                  st_id: res.data.result[0]?.st_id,
                  scholar_no: res.data.result[0]?.scholar_no,

                });
                // console.log({ res: res.data, student_profile, });
                setfee_data(res.data.result);
                openDialog();
                setloader(false)

              })
              .catch((err) => {
                console.log(err);
              });
          }}
        >
          {props.children}
        </Tr>
      )}
      <div className="w-full hidden">
        <div ref={ref_p} style={{ width: "100%" }}>
          <Fee_rct_comp
            student_profile={student_profile}
            fee_data={fee_data}
            row_data={row_data}
            show_footer={true}
          />
        </div>
      </div>
    </>
  );
};

export default Fee_reciept;
