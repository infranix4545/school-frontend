


import React, { useEffect, useMemo, useState, useRef } from "react";
import { Dialog, Spinner, Tooltip } from "components/ui";
import { Changed_DataTable } from "components/shared";
import { HiX } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
// import { getOrders, setOrderList, setTableData, updateJobName } from '../store/dataSlice'
// import { setSelectedRows, addRowItem, removeRowItem, setDeleteMode, setSelectedRow, setstatus } from '../store/stateSlice'
import { useLocation, useNavigate } from "react-router-dom";
import cloneDeep from "lodash/cloneDeep";
// import { apigetJobData, apiupdateJobName } from 'services/SalesService'
import { getFees, setTableData } from "./store/dataSlice";
import {
  cancel_latest_transaction_api,
  cancel_prospectus,
  get_recipt_details_api,
  latest_transaction_rct,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import CryptoJS from "crypto-js";
import { setfeeReport } from "./store/dataSlice";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { add_days } from "utilities/Inc_dec_days";
import Fee_reciept from "views/PDF/Components/Fee_reciept";

import { GiCancel } from "react-icons/gi";
import {
  SCHOOL_DATA_ENCRYPTION_KEY,
  check_permission,
  getFormattedDate,
  getKeyData,
  getPermissionsByPath,
} from "constants/app.constant";
import Fee_rct_comp from "views/PDF/Components/Fee_rct_comp";
import { useReactToPrint } from "react-to-print";
import FeeCancellationDialog from "./FeeCancellationDialog";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import FeeHistoryModal from "./FeeHistoryModal";
import { FaReceipt } from "react-icons/fa";
import {
  MdOutlineCurrencyRupee,
  MdQrCode2,
  MdSendToMobile,
} from "react-icons/md";
import { IoMdCash } from "react-icons/io";
import { useMediaQuery } from "@mui/material";
const orderStatusColor = {
  0: {
    label: "Paid",
    dotClass: "bg-emerald-500",
    textClass: "text-emerald-500",
  },
  1: {
    label: "Pending",
    dotClass: "bg-amber-500",
    textClass: "text-amber-500",
  },
  2: { label: "Failed", dotClass: "bg-red-500", textClass: "text-red-500" },
};

const FeeTable = ({
  date_changed,
  date_range,
  text,
  class_id,
  classes,
  from_date_range,
  end_date_range,
  bottom_filter,
  setfilter_value,
  filter_value,
  setSelectedFilter,
  selectedFilter,
  bottom_filter_2,
}) => {
  const data = useSelector((state) => state.feeReport.data.feeReport);
  const loading = useSelector((state) => state.feeReport.data.loading);

  const { pageIndex, pageSize, sort, query, total, pageOffset } = useSelector(
    (state) => state.feeReport.data.tableData
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [row_data, setrow_data] = useState([]);
  const [fee_data, setfee_data] = useState([]);

  const start_date =
    from_date_range && end_date_range
      ? from_date_range
        ? add_days(from_date_range, 1)
        : from_date_range
      : "";
  const end_date =
    from_date_range && end_date_range
      ? end_date_range
        ? add_days(end_date_range[1], 2)
        : add_days(end_date_range[1], 1)
      : "";
  const formatLocalDate = (date) => {
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${month}-${day}`;
  };

  const fetch_student_list = () => {
    dispatch(
      getFees({
        pageIndex,
        pageSize,
        sort,
        pageOffset,
        date_range,
        start_date: formatLocalDate(from_date_range),
        end_date: formatLocalDate(end_date_range),
        query: text.toLowerCase(),
        class_text: class_id ? JSON.stringify(class_id) : "",
        classes,
        page_component: true,
        cancel_status: filter_value,
        pay_mode: selectedFilter,
        is_prospectus: filter_value == 2 ? 1 : 0,
      })
    );
  };
  // console.log(data);

  const tableData = useMemo(
    () => ({ pageIndex, pageSize, sort, query, total }),
    [pageIndex, pageSize, sort, query, total]
  );

  useEffect(() => {
    let delayFetch;

    if (text) {
      // Set a timeout to fetch when `text` changes
      delayFetch = setTimeout(() => {
        from_date_range && end_date_range && fetch_student_list();
      }, 1000);
    } else {
      // Immediate fetch for other dependencies if text is empty
      if (from_date_range && end_date_range) {
        fetch_student_list();
      }
    }

    // Cleanup timeout if `text` changes before the timeout completes
    return () => clearTimeout(delayFetch);
  }, [
    dispatch,
    pageIndex,
    pageSize,
    sort,
    text,
    class_id,
    classes,
    from_date_range,
    end_date_range,
    filter_value,
    selectedFilter,
  ]);
  const [cancel_params, setcancel_params] = useState();
  const Fee_reciept_comp = (props) => {
    const { row } = props;
    return (
      <Fee_reciept
        setrow_data={setrow_data}
        row_data={row_data}
        row={row}
        collection_table={true}
        student_profile={[
          {
            ...row,
            st_id: row.promotion_table.student?.st_id,
            fee_balance: row.balance,
            name: row.promotion_table.student?.name,
            father_name: row.promotion_table.student?.father_name,
            class_name: row.promotion_table?.class_name,
            section_name: row.promotion_table?.section_name,
          },
        ]}
        fee_data={fee_data}
        setfee_data={setfee_data}
      >
        {props.children}
      </Fee_reciept>
    );
  };
  const { user } = useSelector((state) => state?.auth);
  const [deltedModal, setDeletedModal] = useState(false);
  const [openhistory_modal, setopenhistory_modal] = useState(false);
  const [isCalled, setisCalled] = useState(false);
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);

  const uiMatches = useMediaQuery("(min-width:1152px)");
  const columns = React.useMemo(
    () => [
      {
        Header: <div>#</div>,
        width: "4%",
        id: "action2",
        sortable: false,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center hover:underline cursor-pointer ">
              <span>
                {pageSize * (pageIndex - 1) + props.cell?.row?.index + 1}
              </span>
            </div>
          );
        },
      },

      ...(uiMatches
        ? [
          {
            Header: "Date",
            width: "10%",
            accessor: "txn_date",
            sortable: true,
            Cell: (props) => {
              const row = props.row?.original;
              return (
                <div
                  className="flex items-center justify-center "
                  onClick={() => {
                    // navigate("/student-profile", {
                    // 	state: row
                    // })
                  }}
                >
                  <span
                    style={{
                      fontWeight: row.student_type == 1 ? "bold" : "",
                    }}
                  >
                    {getFormattedDate(new Date(row?.txn_date))}
                  </span>
                </div>
              );
            },
          },
        ]
        : [
          {
            Header: "Date",
            width: "5%",
            accessor: "txn_date",
            sortable: true,
            Cell: (props) => {
              const row = props.row?.original;
              const formatted = getFormattedDate(new Date(row?.txn_date)); // e.g., "09-12-25"
              const trimmedDate = formatted.split("-").slice(0, 2).join("-"); // removes the third part

              return (
                <div className="flex items-center justify-center">
                  <span
                    style={{
                      fontWeight: row.student_type == 1 ? "bold" : "",
                    }}
                  >
                    {trimmedDate}
                  </span>
                </div>
              );
            },
          },
        ]),

      ...(uiMatches
        ? [
          {
            Header: <div style={{}}>RCT#</div>,
            width: "10%",
            accessor: "rct_id",
            sortable: true,
            Cell: (props) => {
              const row = props.row.original;
              return (
                // <Fee_reciept_comp row={row}>
                <div
                  className="flex items-center justify-center w-full hover:underline cursor-pointer"
                  onClick={() => {
                    setstudent_profile([
                      {
                        name: row?.promotion_table?.student?.name,
                        father_name:
                          row?.promotion_table?.student?.father_name,
                        class_name: row?.promotion_table?.class_name,
                        section_name: row?.promotion_table?.section_name,
                        st_id:
                          row?.promotion_table?.student?.st_id +
                          "/" +
                          row?.promotion_table?.student?.scholar_no,
                      },
                    ]);
                    get_data(row?.id);
                  }}
                >
                  <span>{row?.rct_id}</span>
                </div>
              );
            },
          },
        ]
        : [
          {
            Header: <div style={{}}>RCT#</div>,
            width: "6%",
            accessor: "rct_id",
            sortable: true,
            Cell: (props) => {
              const row = props.row.original;
              let receiptId = row?.rct_id || "";
              console.log("receiptId", receiptId);
              // Remove 'RCT-' prefix and leading zeros
              if (receiptId.startsWith("RCT-")) {
                receiptId = receiptId.replace("RCT-", "");
                receiptId = Number(receiptId).toString(); // Remove leading zeros
              }
              return (
                // <Fee_reciept_comp row={row}>
                <div
                  className="flex items-center justify-center w-full hover:underline cursor-pointer"
                  onClick={() => {
                   
                    get_data(row?.id);
                  }}
                >
                  <span>{receiptId}</span>
                </div>
              );
            },
          },
        ]),

      
      {
        Header: "Reg#",
        width: "8%",
        accessor: "p_id",
        sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          const student = row?.promotion_table?.student;


          let stId = "";
          if (student?.st_id) {
            // Remove 'ST-' and convert to number to remove leading zeros
            const cleaned = student.st_id.replace("ST-", "");
            stId = Number(cleaned).toString(); // This removes leading zeros
          }

          const scholarNo = student?.scholar_no
            ? `/${student.scholar_no}`
            : "";

          return (
            <div className="flex items-center justify-center pr-2">
              <span>
                {stId || scholarNo ? `${stId}${scholarNo}` : ""}
              </span>
            </div>
          );
        },
      },
      // ]),
      {
        Header: <div className="w-full flex justify-start">Name</div>,
        width: "15%",
        accessor: "name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            // <Fee_reciept_comp row={row}>
            <div className="flex items-center justify-start">
              {row?.promotion_table?.student?.name}
            </div>
            // </Fee_reciept_comp>
          );
        },
      },

      ...(uiMatches
        ? [
          {
            Header: (
              <div className="w-full flex justify-start">Father Name</div>
            ),
            width: "15%",
            accessor: "class",
            // sortable: true,
            Cell: (props) => {
              const row = props.row.original;
              return (
                // <Fee_reciept_comp row={row}>
                <div className="flex items-center justify-start">
                  <span>{row?.promotion_table?.student?.father_name}</span>
                </div>
              );
            },
          },
        ]
        : []),
      {
        Header: "Class",
        width: "10%",
        accessor: "promotion_table.class_name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          const abbreviateClassName = (className) => {
            let result = className;

            if (/science/i.test(result)) {
              result = result.replace(/science/i, "SCI.");
            }

            if (/commerce/i.test(result)) {
              result = result.replace(/commerce/i, "COM.");
            }

            if (/humanities/i.test(result)) {
              result = result.replace(/humanities/i, "HUM.");
            }

            return result.toUpperCase(); // Ensure final output is in uppercase
          };

          return (
            <div className="flex items-center justify-center">
              <span>
                {row?.promotion_table?.class_name ||
                  row?.promotion_table?.section_name
                  ? `${abbreviateClassName(row?.promotion_table?.class_name)}  ${(row?.promotion_table?.section_name &&
                    "/" + row?.promotion_table?.section_name) ||
                  ""
                  }`
                  : ""}
              </span>
            </div>
          );
        },
      },
      {
        Header: "Transport",
        width: "8%",
        accessor: "",
        sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center">
              {Get_rounded_num_inr(row?.transaction_detail_tables[0]?.amount || 0)}
            </div>
          );
        },
      },
      {
        Header: "Amount",
        width: "8%",
        accessor: "paid_amt",
        sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          return (
            <div className="flex items-center justify-center">
              {Get_rounded_num_inr(row?.paid_amt)}
            </div>
          );
        },
      },
      {
        Header: "Balance",
        width: "8%",
        accessor: "balance",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;

          return (
            <div className="flex items-center justify-center">
              {Get_rounded_num_inr(row?.balance)}
            </div>
          );
        },
      },
     
      {
        Header: "",
        width: "4%",
        id: "action",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;

          const parsed_user_data = user
            ? JSON.parse(
              CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
                CryptoJS.enc.Utf8
              )
            )
            : {};
          const current_session = parsed_user_data?.session_year;
          
          return (
            <div
              className={`flex justify-center items-center cursor-pointer gap-1 `}
            >
              {check_permission(permissions, "6") && (
                <>
                  {!row?.cancel_status && (
                    <Tooltip
                      title={
                        filter_value == 2 ? "Cancel Prospectus" : "Cancel Fee"
                      }
                    >
                      <GiCancel
                        onClick={() => {
                          if (filter_value == 2) {
                            Openconfirm_dialog(
                              "Cancel",
                              "Do you want to cancel this Prospectus ?",
                              () => {
                                const param = {
                                  p_id: row?.id,
                                };
                                cancel_prospectus(param)
                                  .then((res) => {
                                    if (res) {
                                      OpenNotification(
                                        "success",
                                        "Prospectus Cancel"
                                      );
                                      fetch_student_list();
                                    }
                                  })
                                  .catch((err) => {
                                    console.error(err);
                                  });
                              }
                            );
                            return;
                          }
                          setupdated_id(0);
                          // check_latest_installment(
                          //   row?.promotion_table?.s_reg_no,
                          //   row?.id
                          // );
                          const param = {
                            promotion_id: row?.p_id,
                          };
                          setisCalled(false);
                          setcancel_params(param);
                          setopenhistory_modal(true);
                        }}
                      />
                    </Tooltip>
                  )}
                </>
              )}
              {row?.pay_mode == 1 && (
                <Tooltip title="Cash">
                  <MdOutlineCurrencyRupee size={18} />
                </Tooltip>
              )}
              {row?.pay_mode == 2 && (
                <Tooltip title="Online/Qr">
                  <MdQrCode2 size={18} />
                </Tooltip>
              )}
              {row?.pay_mode == 3 && (
                <Tooltip title="Cheque/DD">
                  <IoMdCash size={18} />
                </Tooltip>
              )}
              {row?.pay_mode == 4 && (
                <Tooltip title="App">
                  <MdSendToMobile size={18} />
                </Tooltip>
              )}
            </div>
          );
        },
      },
    ],
    [fee_data, row_data, pageSize, pageIndex, deltedModal, filter_value]
  );
  const onPaginationChange = (page) => {
    // alert(page);
    const newTableData = cloneDeep(tableData);
    newTableData.pageIndex = page;
    newTableData.pageOffset = (page - 1) * pageSize;
    dispatch(setTableData(newTableData));
  };
  const onSelectChange = (value) => {
    const newTableData = cloneDeep(tableData);
    newTableData.pageSize = value;
    newTableData.pageIndex = 1;
    newTableData.pageOffset = 0;
    dispatch(setTableData(newTableData));
  };
  const [dialogIsOpen, setIsOpen] = useState(false);

  const openDialog = () => {
    setIsOpen(true);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpen(false);
  };

  const [student_profile, setstudent_profile] = useState([]);
  const get_data = (r_id) => {
    const param_data = {
      t_id: r_id,
      prosp: filter_value == 2 ? true : false,
    };
    get_recipt_details_api(param_data)
      .then((res) => {
        openDialog();
        setrow_data({
          ...row_data,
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
        });
        setfee_data(res.data.result);
        openDialog();
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const ref_print = useRef(null);
  const generateprint = useReactToPrint({
    documentTitle: "",
    content: () => ref_print.current,
  });
  function extractNumber(str) {
    // Use a regular expression to match the digits at the end of the string
    const match = str.match(/(\d+)$/);
    if (match) {
      // Convert the matched string to a number to remove leading zeros
      return parseInt(match[0], 10);
    }
    return null; // Return null if no match is found
  }
  const onSort = (sort, sortingColumn) => {
    const newTableData = cloneDeep(data);
    newTableData.sort((a, b) => {
      const valueA = a[sortingColumn.id];
      const valueB = b[sortingColumn.id];
      if (sort.order === "asc") {
        return valueA > valueB ? 1 : valueA < valueB ? -1 : 0;
      } else if (sort.order === "desc") {
        return valueA < valueB ? 1 : valueA > valueB ? -1 : 0;
      } else {
        return 0; // If sort type is neither 'asc' nor 'desc', do nothing
      }
    });
    dispatch(setfeeReport(newTableData));
  };
  // console.log(deltedModal);
  const onDialogClosedelte = () => {
    setDeletedModal(false);
  };
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const [updated_id, setupdated_id] = useState(0);
  const [loader, setloader] = useState(false)
  const cancel_receipt = (i, j) => {
    setloader(true)
    const param = {
      ...cancel_params,
      cancel_remark: i?.value === 3 ? j : i?.label,
      cancelled_by_id: parsed_user_data?.id,
    };

    cancel_latest_transaction_api(param)
      .then((res) => {
        if (res) {
          setloader(false)
          setupdated_id(param?.cancel_rct_id);
          setDeletedModal(false);
          OpenNotification("success", "Receipt Cancel");
          fetch_student_list();
        }
      })
      .catch((err) => {
        setloader(false)
        console.error(err);
      });
  };
  const fee_setting_data = getKeyData("fs");
  const updatedData = fee_setting_data?.filter(
    (item) => item?.fee_type == "Receipt Printing"
  );
  return (
    // data?.length > 0 && (
    <>
      {/* <div className="w-full h-full absolute top-10">
        <Spinner size="3.2rem" />
      </div> */}
      <Changed_DataTable
        columns={columns}
        data={data}
        loading={loading}
        pagingData={tableData}
        onSelectChange={onSelectChange}
        onPaginationChange={onPaginationChange}
        onSort={onSort}
        pageSizes={[100, 500, 1000, 2000, 3000]}
        bottom_filter={bottom_filter}
        bottom_filter_value={filter_value}
        handlebottom_filterChange={(option) => setfilter_value(option.value)}
        selectedFilter={selectedFilter}
        bottom_filter_2={bottom_filter_2}
        handlebottom_filter_2_Change={(option) =>
          setSelectedFilter(option?.value)
        }
      />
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
            generatepdf={generateprint}
            dialog={true}
            show_footer={false}
          />
        </div>
      </Dialog>
      <div className="w-full hidden">
        <div ref={ref_print} style={{ width: "100%" }}>
          <Fee_rct_comp
            student_profile={student_profile}
            fee_data={fee_data}
            row_data={row_data}
            double_flag={updatedData?.[0]?.particulars == 2}
            show_footer={true}
          />
        </div>
      </div>
      <Dialog
        isOpen={openhistory_modal}
        onClose={() => setopenhistory_modal(false)}
        onRequestClose={() => setopenhistory_modal(false)}
        width={850}
        contentClassName="p-0 overflow-hidden"
        closable={false}
      >
        <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
          <h5 className="">Fee History</h5>
          <h5 className="flex items-center justify-center cursor-pointer">
            <HiX onClick={() => setopenhistory_modal(false)} />
          </h5>
        </div>
        <FeeHistoryModal
          isCalled={isCalled}
          setisCalled={setisCalled}
          setcancel_params={setcancel_params}
          updated_id={updated_id}
          dummy_data={cancel_params}
          onCancel={() => {
            setDeletedModal(true);
          }}
        />
      </Dialog>
      <Dialog
        isOpen={deltedModal}
        onClose={onDialogClosedelte}
        onRequestClose={onDialogClosedelte}
      >
        <FeeCancellationDialog
          onDialogCancel={onDialogClosedelte}
          onDialogsubmit={cancel_receipt}
          loader={loader}
        />
      </Dialog>
    </>
    // )
  );
};

export default FeeTable;