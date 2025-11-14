import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import "../pdf_print.css";
import {
  get_fee_defaulters_api,
  get_fee_installment_options_api,
} from "services/SchoolService";
import { InputGroup, Pagination, Select } from "components/ui";
import { useDispatch, useSelector } from "react-redux";
import Get_rounded_num from "utilities/GetRoundedNum";
import DDL from "utilities/DDL";
import { get_month, month_options } from "utilities/GetMonths";
import Defaulter_list_report_comp from "./Print_Comps/Defaulters_list_comp";
import DownloadDDL from "utilities/DownloadDDL";
import Papa from "papaparse";
import NavHeading from "utilities/NavHeading";
import { get_table_index, getFormattedDate, page_options } from "constants/app.constant";
import { getSchoolDetails } from "store/base/classSlice";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
const Defaulter_list_report = ({ subNav }) => {
  const ref_p = useRef(null);
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;
  const [defaulters_arr, setdefaulters_arr] = useState([]);
  const [class_id, setclass_id] = useState(0);
  const [section_id, setsection_id] = useState(0);
  const [section_list, setsection_list] = useState([]);
  const [installment_options, setinstallment_options] = useState([]);
  const [exam_id, setexam_id] = useState(0);
  const [selected_installments, setselected_installments] = useState([]);
  const [class_name, setclass_name] = useState("");
  const [section_name, setsection_name] = useState("");
  const [installment_months, setinstallment_months] = useState("");
  const [print_comp, setprint_comp] = useState(false);
  const [print_defaulters_arr_arr, setprint_defaulters_arr_arr] = useState([]);

  const select_item = (el, status) => {
    setselected_installments([el.value]);
  };

  const remove_item = (el, status) => {
    setselected_installments(
      selected_installments.filter((li) => {
        return li !== el.value;
      })
    );
  };


  const class_data = useSelector((state) => state.base.class_data.classes);
  const { session_start } = useSelector((state) => state.base?.session_list);

  // console.log(class_data);

  // const class_options = class_data.map((item) => {
  //   return {
  //     label: item.class,
  //     value: item.id,
  //   };
  // });
  const class_options = [
    ...class_data.map((item) => {
      return {
        label: item.class,
        value: item.id,
      };
    }),
  ];


  useEffect(() => {
    if (selected_installments.length > 0) {
      setinstallment_months(
        installment_options
          .filter((li) => {
            return selected_installments.includes(li.value);
          })
          .map((li) => {
            return li.label.split("(")[1].replace(")", "");
          })
          .toString()
      );
    }
  }, [selected_installments]);
  const get_fee_defaulters = (print) => {
    if (selected_installments.length > 0)
      get_fee_defaulters_api({
        // start_date, end_date
        exam_id,
        class_id: class_id == "-1" ? class_data?.map((item) => item?.id) : [class_id],
        section_id,
        selected_installments,
        print: print,
        session_from: session_start,
        limit: print_comp ? total_count : pageSize,

        skip: offset
      })
        .then((res) => {
          // const allSubjects = [...new Set(res.data.result.map(entry => entry.date_of_exam))];
          // console.log({ allSubjects });
          if (res.data.status == 1 && res.data.result.length > 0) {
            if (print) {
              setprint_defaulters_arr_arr(res.data.result);
              create_pdf();
            } else {
              setdefaulters_arr(res.data.result);
              setcount(res.data?.total_count)
            }
            // if (onDialogClose) {
            //     onDialogClose();
            // }
          } else {
            setdefaulters_arr([]);
          }
        })
        .catch((err) => {
          console.log(err);
          // OpenNotification('danger', 'Some error occurred!');
        });
  };

  const generatepdf = useReactToPrint({
    documentTitle: "",
    // pageStyle: `.divider { background-color:red }`,
    // onAfterPrint: () => {
    //     setprint_flag(false);
    // },
    content: () => ref_p.current,
  });

  const create_pdf = () => {
    // setprint_flag(true);
    setTimeout(() => {
      generatepdf();
    }, 200);
  };

  const get_exams = (id) => {
    get_fee_installment_options_api({ classes: [id] })
      .then((res) => {
        setinstallment_options(
          res.data.result.map((el) => {
            const months = month_options
              .filter((li) => {
                return el.installment_months
                  .split(",")
                  .includes(JSON.stringify(li.value));
              })
              .map((li) => {
                return li.label;
              })
              .toString();
            return {
              label: "Installment - " + el.installment_no + " (" + months + ")",
              value: el.deposit_month,
            };
          })
        );
      })
      .catch((err) => {
        console.log(err);
      });
  };



  const downloadXLS = (arr) => {
    const key_array = [
      "#",
      "RegNo.",
      "Name",
      "Class",
      "Due From.",
      "Last Paid Inst",
      "Balance",
    ];

    const xl_data = arr.map((li, index) => {
      return [
        index + 1,
        li.regno,
        li.name,
        li.class_name,
        get_month(li?.due_from_month),
        li?.last_paid == null
          ? "-"
          : getFormattedDate(new Date(li?.last_paid)) +
          "(" +
          li?.paid_installments +
          ")",
        Get_rounded_num(li.fee_balance, 2),
      ];
    });
    const dataArray = [key_array, ...xl_data];
    const csv = Papa.unparse(dataArray);

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "data.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // useEffect(() => {
  //   get_school_schedule_api()
  //     .then((res) => {
  //       setsession_from(res?.data?.result[0]?.session_from);
  //     })
  //     .catch((err) => {
  //       console.error(err);
  //     });
  // }, []);
  const dispatch = useDispatch();
  const [pageSize, setPageSize] = useState(page_options[0].value);
  const [total_count, setcount] = useState(0);
  const [offset, setoffset] = useState(0);
  const onPageSelect = ({ value }) => {
    setpage(1);
    setoffset(0);
    setPageSize(value);
  };
  const [page, setpage] = useState(1);

  const onPaginationChange = (page) => {
    setpage(page);
    setoffset((page - 1) * pageSize);
  };
  useEffect(get_fee_defaulters, [
    exam_id,
    class_id,
    section_id,
    selected_installments,
    pageSize,
    offset
  ]);
  const [classes, setclasses] = useState([]);
  // const class_options = class_data.map((item) => {
  //     return {
  //         label: item.class,
  //         value: item.id,
  //     };
  // });
  useEffect(() => {
    if (classes && Array.isArray(classes)) {
      const section_data = class_data
        .filter((item) => classes.includes(item.id)) // Check if item.id is in the classes array
        .flatMap((item) => {
          return item.class_sections_tables.map((section) => {
            return {
              label: section.section,
              value: section.id,
            };
          });
        });
  
      setsection_list(section_data);
    }
  }, [classes]);
  
console.log("section_list",section_list);

  return (
    <>
      {print_comp && (
        <Defaulter_list_report_comp
          ref_p={ref_p}
          defaulters_arr={print_defaulters_arr_arr}
          class_name={class_name}
          section_name={section_name}
          installment_months={installment_months}
        />
      )}
      <NavHeading heading={"Fee Defaulters"} />

      <div className="pl-2 flex w-full justify-between items-center mb-2 border-b bg-white">
        <span className="text-[20px]">
          Records {"(" + total_count + ")"}
        </span>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 4,
          }}
        >
          <InputGroup size="sm" className="w-[49%]">
            {/* <Select
              placeholder="Class.."
              className="w-[200px]"
              options={class_options}
              value={
                class_id
                  ? class_options.filter((el) => {
                    return el.value == class_id;
                  })
                  : ""
              }
              onChange={(e) => {
                setclass_id(e.value);
                setsection_id(0);
                get_exams(e.value);
                setclass_name(e.label);
              }}
            /> */}
            <DDL
              className={"w-[200px]"}
              selected_arr={classes}
              defaultTitle={"Classes"}
              options={class_options}
              title={class_options
                .filter((li) => {
                  return classes.includes(parseInt(li.value));
                })
                .map((li) => {
                  return li.label;
                })
                .toString()}
              title_maxLength={16}
              checkall={(el) => {
                setoffset(0);
                setclasses(el);
              }}
              select_item={(el, status) => {
                setoffset(0);
                setclasses([...classes, parseInt(el.value)]);
              }}
              remove_item={(el, status) => {
                setoffset(0);
                setclasses(
                  classes.filter((li) => {
                    return li != parseInt(el.value);
                  })
                );
              }}
              prefix="classes"
            />
            <Select
              placeholder="Sec.."
              className="w-[100px]"
              options={section_list}
              value={
                section_id > 0
                  ? section_list.filter((el) => {
                    return el.value == section_id;
                  })
                  : ""
              }
              onChange={(e) => {
                setsection_id(e.value);
                setsection_name(e.label);
              }}
            />
          </InputGroup>
          <DDL
            select_item={select_item}
            remove_item={remove_item}
            checkall={(el) => {
              setselected_installments(el);
            }}
            options={installment_options}
            className={"w-[200px]"}
            selected_arr={selected_installments}
            defaultTitle="Installments"
            title_maxLength={10}
            title={selected_installments.toString()}
            status={1}
            disabled={!(class_id > 0)}
          />
          <DownloadDDL
            disabled={defaulters_arr?.length == 0}
            csv_func={() => {
              downloadXLS(defaulters_arr);
            }}
            pdf_func={() => {
              // dispatch(getSchoolDetails(db_name));
              setprint_comp(true);
              get_fee_defaulters("print");
            }}
          />
        </div>
      </div>
      <div className="w-full px-2">
        <table style={{ width: "100%" }}>
          <thead>
            <tr style={{ backgroundColor: "#F9FAFC" }}>
              <th
                className="py-2"
                style={{ textAlign: "end", paddingRight: "10px" }}
              >
                {"#"}
              </th>
              <th style={{ textAlign: "start", paddingRight: "10px" }}>
                {"Reg No."}
              </th>
              <th style={{ textAlign: "start", paddingLeft: "20px" }}>
                {"Name"}
              </th>
              <th style={{ textAlign: "start", paddingLeft: "20px" }}>
                {"Father Name"}
              </th>
              {/*<th style={{ textAlign: "start", paddingLeft: "20px" }}>{'Father'}</th>*/}
              <th style={{ textAlign: "start", paddingLeft: "20px" }}>
                {"Class"}
              </th>
              <th style={{ textAlign: "start", paddingLeft: "20px" }}>
                {"Due From."}
              </th>
              <th style={{ textAlign: "start", paddingRight: "10px" }}>
                {"Last Paid Inst"}
              </th>
              <th style={{ textAlign: "end", paddingRight: "10px" }}>
                {"Balance"}
              </th>
            </tr>
          </thead>
          <tbody className="border-b bg-white">
            {defaulters_arr.length > 0 &&
              defaulters_arr.map((el, index) => {
                return (
                  <tr className="border-b">
                    <td
                      className="py-2"
                      style={{ textAlign: "end", paddingRight: "10px" }}
                    >
                      {get_table_index(pageSize, page, index)}

                    </td>
                    <td style={{ textAlign: "start", paddingRight: "10px" }}>
                      {el.regno}
                    </td>
                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                      {el.name}
                    </td>
                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                      {el.father_name}
                    </td>
                    {/*<td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.fatder_name}</td>*/}
                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                      {el.class_name}
                    </td>
                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                      {get_month(el?.due_from_month)}
                    </td>
                    <td style={{ textAlign: "start", paddingRight: "10px" }}>
                      {el?.last_paid == null
                        ? "-"
                        : getFormattedDate(new Date(el?.last_paid))}
                    </td>
                    <td style={{ textAlign: "end", paddingRight: "10px" }}>
                      {Get_rounded_num(el.fee_balance, 2)}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
        <div
          className="flex items-center justify-between flex-wrap py-2 pr-3 border-t bg-white"
          style={{
            position: "fixed",
            bottom: "0px",
            right: "16px",
            width: "80.3%",
          }}
        >
          <Pagination
            pageSize={pageSize}
            total={parseInt(total_count)}
            onChange={onPaginationChange}
          />
          <div style={{ minWidth: 120 }}>
            <Select
              menuPlacement="top"
              size="sm"
              isSearchable={false}
              defaultValue={page_options[0]}
              options={page_options}
              onChange={(selected) => onPageSelect(selected)}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Defaulter_list_report;
