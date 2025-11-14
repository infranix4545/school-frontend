// import React, { useEffect, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import "../pdf_print.css";
// import {
//   get_fee_defaulters_api,
//   get_fee_installment_options_api,
// } from "services/SchoolService";
// import { InputGroup, Pagination, Select } from "components/ui";
// import { useDispatch, useSelector } from "react-redux";
// import Get_rounded_num from "utilities/GetRoundedNum";
// import DDL from "utilities/DDL";
// import { get_month, month_options } from "utilities/GetMonths";
// import Defaulter_list_report_comp from "./Print_Comps/Defaulters_list_comp";
// import DownloadDDL from "utilities/DownloadDDL";
// import Papa from "papaparse";
// import NavHeading from "utilities/NavHeading";
// import { get_table_index, getFormattedDate, page_options } from "constants/app.constant";
// import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
// import { useMediaQuery } from "@mui/material";
// const Defaulter_list_report = ({ subNav }) => {
//   const ref_p = useRef(null);
//   const [defaulters_arr, setdefaulters_arr] = useState([]);
//   const [section_id, setsection_id] = useState(0);
//   const [section_list, setsection_list] = useState([]);
//   const [installment_options, setinstallment_options] = useState([]);
//   const [exam_id, setexam_id] = useState(0);
//   // const [selected_installments, setselected_installments] = useState([]);
//   const [class_name, setclass_name] = useState("");
//   const [section_name, setsection_name] = useState("");
//   const [installment_months, setinstallment_months] = useState("");
//   const [print_comp, setprint_comp] = useState(false);
//   const [print_defaulters_arr_arr, setprint_defaulters_arr_arr] = useState([]);
//   const getLastMonthAndNumberFromList = (months) => {
//     const monthNameToNumber = {
//       Jan: 1, Feb: 2, Mar: 3,
//       Apr: 4, May: 5, Jun: 6,
//       Jul: 7, Aug: 8, Sep: 9,
//       Oct: 10, Nov: 11, Dec: 12
//     };

//     if (!months || months.length === 0) return null;

//     const lastMonth = months[months.length - 1];
//     return {
//       name: lastMonth,
//       number: monthNameToNumber[lastMonth] || null
//     };
//   };

//   const extractMonthsFromLabel = (label) => {
//     const match = label.match(/\(([^)]+)\)/); // capture content inside ()
//     if (!match) return [];

//     return match[1].split(',').map(m => m.trim()); // split by comma and trim
//   };

//   const select_item = (el, status) => {

//     const months = extractMonthsFromLabel(el.label);
//     setselected_installments([getLastMonthAndNumberFromList(months)?.number]);
//     setselected_flag(getLastMonthAndNumberFromList(months)?.number)
//   };
//   const remove_item = (el, status) => {
//     setselected_installments(
//       selected_installments.filter((li) => {
//         return li !== el.value;
//       })
//     );
//   };
//   const class_data = useSelector((state) => state.base.class_data.classes);
//   const { session_start } = useSelector((state) => state.base?.session_list);
//   const class_options = [
//     ...class_data.map((item) => {
//       return {
//         label: item.class,
//         value: item.id,
//       };
//     }),
//   ];

//   const [classes, setclasses] = useState([class_options[0]?.value]);

//   const [selected_installments, setselected_installments] = useState([]);

//   useEffect(() => {
//     if (classes && Array.isArray(classes)) {
//       const section_data = class_data
//         .filter((item) => classes.includes(item.id)) // Check if item.id is in the classes array
//         .flatMap((item) => {
//           return item.class_sections_tables.map((section) => {
//             return {
//               label: section.section,
//               value: section.id,
//             };
//           });
//         });

//       setsection_list(section_data);
//     }
//   }, [classes]);

//   useEffect(() => {
//     if (selected_installments.length > 0) {
//       setinstallment_months(
//         installment_options
//           .filter((li) => {
//             return selected_installments.includes(li.value);
//           })
//           .map((li) => {
//             return li.label.split("(")[1].replace(")", "");
//           })
//           .toString()
//       );
//     }
//   }, [selected_installments]);
//   const [flag, setselected_flag] = useState([])

//   const get_fee_defaulters = (print) => {
//     if (selected_installments.length > 0)
//       get_fee_defaulters_api({
//         exam_id,
//         class_id: classes,
//         section_id,
//         selected_installments,
//         // print: print,
//         session_from: session_start,
//         limit: print ? total_count : pageSize,
//         skip: offset,
//         flag
//       })
//         .then((res) => {
//           if (res.data.status == 1 && res.data.result.length > 0) {
//             if (print) {
//               setprint_defaulters_arr_arr(res.data.result);
//               create_pdf();
//             } else {
//               setdefaulters_arr(res.data.result);
//               setcount(res.data?.total_count)
//             }
//           } else {
//             setdefaulters_arr([]);
//           }
//         })
//         .catch((err) => {
//           console.log(err);
//         });
//   };

//   const generatepdf = useReactToPrint({
//     documentTitle: "",
//     content: () => ref_p.current,
//   });
//   const create_pdf = () => {
//     setTimeout(() => {
//       generatepdf();
//     }, 200);
//     // setprint_comp(false)

//   };
//   const getLastMonthAndNumber = (monthString) => {
//     const monthNameToNumber = {
//       Jan: 1, Feb: 2, Mar: 3,
//       Apr: 4, May: 5, Jun: 6,
//       Jul: 7, Aug: 8, Sep: 9,
//       Oct: 10, Nov: 11, Dec: 12
//     };

//     if (!monthString) return null;

//     const months = monthString.split(',').map(m => m.trim());
//     const lastMonth = months[months.length - 1];

//     return {
//       name: lastMonth,
//       number: monthNameToNumber[lastMonth] || null
//     };
//   };


//   const get_exams = () => {
//     get_fee_installment_options_api({ classes: classes })
//       .then((res) => {
//         setinstallment_options(
//           res.data.result
//             .sort((a, b) => a.installment_no - b.installment_no) // Sort by installment_no ascending
//             .map((el) => {
//               const months = month_options
//                 .filter((li) =>
//                   el.installment_months
//                     .split(",")
//                     .includes(JSON.stringify(li.value))
//                 )
//                 .map((li) => li.label)
//                 .toString();

//               return {
//                 label: "Installment - " + el.installment_no + " (" + months + ")",
//                 value: el?.deposit_month,
//               };
//             })
//         );
//         const tt = res?.data?.result
//           .sort((a, b) => a.installment_no - b.installment_no) // Sort by installment_no ascending
//           .map((el) => {
//             const months = month_options
//               .filter((li) =>
//                 el.installment_months
//                   .split(",")
//                   .includes(JSON.stringify(li.value))
//               )
//               .map((li) => li.label)
//               .toString();

//             return {
//               label: "Installment - " + el.installment_no + " (" + months + ")",
//               value: el.deposit_month,
//             };
//           })
//         const d = new Date();
//         let month = d.getMonth();
//         const currentMonth = month + 1; // June

//         const result = getInstallmentsUpToMatchedMonth(tt, currentMonth);
//         setselected_flag(result?.lastMonthNumber)
//         setselected_installments(result?.installments?.map((i) => i?.value))
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };
//   useEffect(() => {
//     get_exams()
//   }, [classes])
//   const downloadXLS = (arr) => {
//     const key_array = [
//       "#",
//       "RegNo.",
//       "Name",
//       "Class",
//       "Due From.",
//       "Last Paid Inst",
//       "Balance",
//     ];
//     const xl_data = arr.map((li, index) => {
//       return [
//         index + 1,
//         li.regno,
//         li.name,
//         li.class_name,
//         get_month(li?.due_from_month),
//         li?.last_paid == null
//           ? "-"
//           : getFormattedDate(new Date(li?.last_paid)) +
//           "(" +
//           li?.paid_installments +
//           ")",
//         Get_rounded_num(li.fee_balance, 2),
//       ];
//     });
//     const dataArray = [key_array, ...xl_data];
//     const csv = Papa.unparse(dataArray);
//     const blob = new Blob([csv], { type: "text/csv" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "data.csv";
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
//   };
//   const [pageSize, setPageSize] = useState(page_options[0].value);
//   const [total_count, setcount] = useState(0);
//   const [offset, setoffset] = useState(0);
//   const onPageSelect = ({ value }) => {
//     setprint_comp(false)
//     setpage(1);
//     setoffset(0);
//     setPageSize(value);
//   };
//   const [page, setpage] = useState(1);
//   const onPaginationChange = (page) => {
//     setprint_comp(false)
//     setpage(page);
//     setoffset((page - 1) * pageSize);
//   };
//   useEffect(get_fee_defaulters, [
//     exam_id,
//     classes,
//     section_id,
//     selected_installments,
//     pageSize,
//     offset
//   ]);
//   const TableRow = React.memo(({ el, index }) => (
//     <tr className="border-b" key={index}>
//       <td className="py-2" style={{ textAlign: "end", paddingRight: "10px" }}>
//         {get_table_index(pageSize, page, index)}
//       </td>
//       <td style={{ textAlign: "start", paddingRight: "10px" }}>{el.regno}</td>
//       <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.name}</td>
//       <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.father_name}</td>
//       <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.class_name}</td>
//       <td style={{ textAlign: "start", paddingLeft: "20px" }}>{get_month(el?.due_from_month)}</td>
//       <td style={{ textAlign: "start", paddingRight: "10px" }}>
//         {el?.last_paid == null ? "-" : getFormattedDate(new Date(el?.last_paid))}
//       </td>
//       <td style={{ textAlign: "end", paddingRight: "10px" }}>
//         {Get_rounded_num(el.fee_balance, 2)}
//       </td>
//     </tr>
//   ));

//   // Output: { label: "Installment - 1 (Apr,May,Jun)", value: 4 }
//   // console.log("selected_installments",selected_installments);
//   // const tt = [
//   //   { label: "Installment - 1 (Apr,May,Jun)", value: 4 },
//   //   { label: "Installment - 2 (Jul,Aug,Sep)", value: 7 },
//   //   { label: "Installment - 3 (Oct,Nov,Dec)", value: 10 },
//   //   { label: "Installment - 4 (Jan,Feb,Mar)", value: 1 }
//   // ];

//   const getInstallmentsUpToMatchedMonth = (tt, currentMonth) => {
//     const monthNameToNumber = {
//       Jan: 1, Feb: 2, Mar: 3,
//       Apr: 4, May: 5, Jun: 6,
//       Jul: 7, Aug: 8, Sep: 9,
//       Oct: 10, Nov: 11, Dec: 12
//     };

//     let matchedIndex = -1;
//     let lastMonthNumber = null;

//     for (let i = 0; i < tt.length; i++) {
//       const monthPart = tt[i].label.match(/\(([^)]+)\)/)?.[1];
//       if (!monthPart) continue;

//       const monthList = monthPart.split(',').map(m => m.trim());
//       const monthNums = monthList.map(m => monthNameToNumber[m]).filter(Boolean);

//       if (monthNums.includes(currentMonth)) {
//         matchedIndex = i;
//         const lastMonth = monthList[monthList.length - 1];
//         lastMonthNumber = monthNameToNumber[lastMonth];
//         break;
//       }
//     }

//     if (matchedIndex === -1) return { installments: [], lastMonthNumber: null };

//     return {
//       installments: tt.slice(0, matchedIndex + 1),
//       lastMonthNumber
//     };
//   };






//   // Example:

//   const sideNavCollapse = useSelector(state => state.theme.layout.sideNavCollapse)
//   const isSmallScreen = useMediaQuery('(max-width:1024px)')

//   const paginationRightOffset = sideNavCollapse ? SIDE_NAV_COLLAPSED_WIDTH : SIDE_NAV_WIDTH
//   const paginationStyle = isSmallScreen
//     ? {
//       position: 'fixed',      // Make it stick to bottom
//       bottom: '0px',
//       left: '0px',
//       width: '100%',
//       backgroundColor: '#F9FAFC',
//       borderTop: '1px solid #e5e7eb', // optional border like large screens
//       padding: '12px 16px',
//     }
//     : {
//       position: 'fixed',
//       bottom: '0px',
//       right: '0px',
//       width: `calc(100% - ${paginationRightOffset}px)`,
//       transition: 'width 0.3s ease',
//       backgroundColor: '#F9FAFC',
//       borderTop: '1px solid #e5e7eb',
//       padding: '12px 16px',
//     }

//   return (
//     <>
//       {print_comp && (
//         <Defaulter_list_report_comp
//           ref_p={ref_p}
//           defaulters_arr={print_defaulters_arr_arr}
//           class_name={class_name}
//           section_name={section_name}
//           installment_months={installment_months}
//         />
//       )}
//       <NavHeading heading={"Fee Defaulter List"} />
//       <div className="pl-2 flex w-full justify-between items-center mb-2 border-b bg-white py-2">
//         <span className="text-[20px]">
//           Records {"(" + total_count + ")"}
//         </span>
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             gap: 4,
//           }}
//         >
//           {class_options && <InputGroup size="sm" className="w-[49%]">
//             <DDL
//               className={"w-[180px]"}
//               selected_arr={classes}
//               defaultTitle={"Classes"}
//               options={class_options}
//               title={
//                 class_options?.length == 0
//                   ? "No Classes"
//                   : class_options
//                     .filter((li) => classes.includes(parseInt(li.value)))
//                     .map((li) => li.label)
//                     .toString()
//               }
//               title_maxLength={16}
//               checkall={(el) => {
//                 setclasses(el);
//               }}
//               select_item={(el, status) => {
//                 setclasses([...classes, parseInt(el.value)]);
//               }}
//               remove_item={(el, status) => {
//                 setclasses(classes.filter((li) => li !== parseInt(el.value)));
//               }}
//               prefix="classes"
//             />

//             <Select
//               isDisabled={classes?.length > 1}
//               placeholder="Sec.."
//               className="w-[100px]"
//               options={section_list}
//               value={
//                 section_id > 0
//                   ? section_list.filter((el) => {
//                     return el.value == section_id;
//                   })
//                   : ""
//               }
//               onChange={(e) => {
//                 setsection_id(e.value);
//                 setsection_name(e.label);
//               }}
//             />
//           </InputGroup>
//           }
//           <DDL
//             select_item={select_item}
//             remove_item={remove_item}
//             checkall={(el) => {
//               setselected_installments(el);
//             }}
//             options={installment_options}
//             className={"w-[200px]"}
//             selected_arr={selected_installments}
//             defaultTitle="Installments"
//             title_maxLength={10}
//             title={
//               selected_installments
//                 .map((num) =>
//                   new Date(0, num - 1).toLocaleString('default', { month: 'short' })
//                 )
//                 .join(', ')
//             }
//             status={1}
//             disabled={!classes?.length > 0}
//           />
//           <DownloadDDL
//             disabled={defaulters_arr?.length == 0}
//             csv_func={() => {
//               downloadXLS(defaulters_arr);
//             }}
//             pdf_func={() => {
//               setprint_comp(true);
//               get_fee_defaulters("print");
//             }}
//           />
//         </div>
//       </div>
//       {/* <div className="w-full px-2"> */}
//       <div className="overflow-auto w-full px-2" style={{ maxHeight: "70vh" }}>
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }}>
//             <tr>
//               <th className="py-2" style={{ textAlign: "end", paddingRight: "10px" }}>#</th>
//               <th style={{ textAlign: "start", paddingRight: "10px" }}>Reg No.</th>
//               <th style={{ textAlign: "start", paddingLeft: "20px" }}>Name</th>
//               <th style={{ textAlign: "start", paddingLeft: "20px" }}>Father Name</th>
//               <th style={{ textAlign: "start", paddingLeft: "20px" }}>Class</th>
//               <th style={{ textAlign: "start", paddingLeft: "20px" }}>Due From.</th>
//               <th style={{ textAlign: "start", paddingRight: "10px" }}>Last Paid Inst</th>
//               <th style={{ textAlign: "end", paddingRight: "10px" }}>Balance</th>
//             </tr>
//           </thead>
//           <tbody className="border-b bg-white">
//             {/* {defaulters_arr.length > 0 &&
//         defaulters_arr.map((el, index) => {
//           return (
//             <tr className="border-b" key={index}>
//               <td className="py-2" style={{ textAlign: "end", paddingRight: "10px" }}>
//                 {get_table_index(pageSize, page, index)}
//               </td>
//               <td style={{ textAlign: "start", paddingRight: "10px" }}>{el.regno}</td>
//               <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.name}</td>
//               <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.father_name}</td>
//               <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.class_name}</td>
//               <td style={{ textAlign: "start", paddingLeft: "20px" }}>{get_month(el?.due_from_month)}</td>
//               <td style={{ textAlign: "start", paddingRight: "10px" }}>
//                 {el?.last_paid == null ? "-" : getFormattedDate(new Date(el?.last_paid))}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "10px" }}>
//                 {Get_rounded_num(el.fee_balance, 2)}
//               </td>
//             </tr>
//           );
//         })} */}
//             {defaulters_arr.length > 0 &&
//               defaulters_arr.map((el, index) => {
//                 return <TableRow key={index} el={el} index={index} />;
//               })}
//           </tbody>
//         </table>
//       </div>


//       <div
//         className="flex items-center justify-between flex-wrap py-2 pr-3 border-t bg-white"
//         // style={{
//         //   position: "fixed",
//         //   bottom: "0px",
//         //   right: "16px",
//         //   width: "80.3%",
//         // }}
//         style={paginationStyle}
//       >

//         <Pagination
//           pageSize={pageSize}
//           total={parseInt(total_count)}
//           onChange={onPaginationChange}
//         />
//         <div style={{ minWidth: 120 }}>
//           <Select
//             menuPlacement="top"
//             size="sm"
//             isSearchable={false}
//             defaultValue={page_options[0]}
//             options={page_options}
//             onChange={(selected) => onPageSelect(selected)}
//           />
//         </div>
//       </div>
//       {/* </div> */}
//     </>
//   );
// };

// export default Defaulter_list_report;

































//---------------------
import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import "../pdf_print.css";
import {
  get_fee_defaulters_api,
  get_fee_installment_options_api,
  get_student_fee_history_api,
} from "services/SchoolService";
import { Dialog, InputGroup, Pagination, Select } from "components/ui";
import { useDispatch, useSelector } from "react-redux";
import Get_rounded_num, { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import DDL from "utilities/DDL";
import { get_month, month_options } from "utilities/GetMonths";
import Defaulter_list_report_comp from "./Print_Comps/Defaulters_list_comp";
import DownloadDDL from "utilities/DownloadDDL";
import Papa from "papaparse";
import NavHeading from "utilities/NavHeading";
import { get_table_index, getFormattedDate, page_options } from "constants/app.constant";
import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
import { useMediaQuery } from "@mui/material";
import OpenNotification from "utilities/ToastNotification";
import { HiX } from "react-icons/hi";
import Fee_history_table from "views/Fees/Student_Fees/Components/PopUps/Tables/Fee_history_table";
const Defaulter_list_report = ({ subNav }) => {
  const ref_p = useRef(null);
  const [defaulters_arr, setdefaulters_arr] = useState([]);
  const [section_id, setsection_id] = useState(0);
  const [section_list, setsection_list] = useState([]);
  const [installment_options, setinstallment_options] = useState([]);
  const [exam_id, setexam_id] = useState(0);
  // const [selected_installments, setselected_installments] = useState([]);
  const [class_name, setclass_name] = useState("");
  const [section_name, setsection_name] = useState("");
  const [installment_months, setinstallment_months] = useState("");
  const [print_comp, setprint_comp] = useState(false);
  const [print_defaulters_arr_arr, setprint_defaulters_arr_arr] = useState([]);
  const getLastMonthAndNumberFromList = (months) => {
    const monthNameToNumber = {
      Jan: 1, Feb: 2, Mar: 3,
      Apr: 4, May: 5, Jun: 6,
      Jul: 7, Aug: 8, Sep: 9,
      Oct: 10, Nov: 11, Dec: 12
    };

    if (!months || months.length === 0) return null;

    const lastMonth = months[months.length - 1];
    return {
      name: lastMonth,
      number: monthNameToNumber[lastMonth] || null
    };
  };

  const extractMonthsFromLabel = (label) => {
    const match = label.match(/\(([^)]+)\)/); // capture content inside ()
    if (!match) return [];

    return match[1].split(',').map(m => m.trim()); // split by comma and trim
  };

  const select_item = (el, status) => {

    const months = extractMonthsFromLabel(el.label);
    setselected_installments([getLastMonthAndNumberFromList(months)?.number]);
    setselected_flag(getLastMonthAndNumberFromList(months)?.number)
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
  const class_options = [
    ...class_data.map((item) => {
      return {
        label: item.class,
        value: item.id,
      };
    }),
  ];

  const [classes, setclasses] = useState([class_options[0]?.value]);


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
  const [selected_installments, setselected_installments] = useState([]);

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
  const [flag, setselected_flag] = useState([])

  const get_fee_defaulters = (print) => {
    if (selected_installments.length > 0 && classes?.length > 0)
      get_fee_defaulters_api({
        exam_id,
        class_id: classes,
        section_id,
        selected_installments,
        // print: print,
        session_from: session_start,
        limit: print ? total_count : pageSize,
        skip: offset,
        flag
      })
        .then((res) => {
          if (res.data.status == 1 && res.data.result.length > 0) {
            if (print) {
              setprint_defaulters_arr_arr(res.data.result);
              if (print == "excel") {
                downloadXLS(res.data.result)
                return
              } else {
                create_pdf();
              }
            } else {
              setdefaulters_arr(res.data.result);
              setcount(res.data?.total_count)
              setsection_id(0)
            }
          } else {
            setdefaulters_arr([]);
            setcount(0)
          }
        })
        .catch((err) => {
          console.log(err);
        });
  };

  const generatepdf = useReactToPrint({
    documentTitle: "",
    content: () => ref_p.current,
  });
  const create_pdf = () => {
    setTimeout(() => {
      generatepdf();
    }, 200);
    // setprint_comp(false)

  };
  const getLastMonthAndNumber = (monthString) => {
    const monthNameToNumber = {
      Jan: 1, Feb: 2, Mar: 3,
      Apr: 4, May: 5, Jun: 6,
      Jul: 7, Aug: 8, Sep: 9,
      Oct: 10, Nov: 11, Dec: 12
    };

    if (!monthString) return null;

    const months = monthString.split(',').map(m => m.trim());
    const lastMonth = months[months.length - 1];

    return {
      name: lastMonth,
      number: monthNameToNumber[lastMonth] || null
    };
  };


  const get_exams = () => {
    if (classes?.length == 0) return
    get_fee_installment_options_api({ classes: [] })
      .then((res) => {
        setinstallment_options(
          res.data.result
            .sort((a, b) => a.installment_no - b.installment_no) // Sort by installment_no ascending
            .map((el) => {
              const months = month_options
                .filter((li) =>
                  el.installment_months
                    .split(",")
                    .includes(JSON.stringify(li.value))
                )
                .map((li) => li.label)
                .toString();

              return {
                label: "Installment - " + el.installment_no + " (" + months + ")" + '_' + el?.class_id,
                value: el?.deposit_month,
              };
            })
        );
        const tt = res?.data?.result
          .sort((a, b) => a.installment_no - b.installment_no) // Sort by installment_no ascending
          .map((el) => {
            const months = month_options
              .filter((li) =>
                el.installment_months
                  .split(",")
                  .includes(JSON.stringify(li.value))
              )
              .map((li) => li.label)
              .toString();

            return {
              label: "Installment - " + el.installment_no + " (" + months + ")",
              value: el.deposit_month,
            };
          })
        const d = new Date();
        let month = d.getMonth();
        const currentMonth = month + 1; // June

        const result = getInstallmentsUpToMatchedMonth(tt, currentMonth);
        // setselected_flag(result?.lastMonthNumber)
        // setselected_installments([currentMonth])
        setselected_flag(result?.lastMonthNumber);

        setselected_installments((prev) => {
          if (prev && prev.length > 0) {
            return prev; // already set, don't overwrite
          }
          return [currentMonth]; // only set if empty
        });

      })
      .catch((err) => {
        console.log(err);
      });
  };
  useEffect(() => {
    get_exams()
  }, [])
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
  const [pageSize, setPageSize] = useState(page_options[0].value);
  const [total_count, setcount] = useState(0);
  const [offset, setoffset] = useState(0);
  const onPageSelect = ({ value }) => {
    setprint_comp(false)
    setpage(1);
    setoffset(0);
    setPageSize(value);
  };
  const [page, setpage] = useState(1);
  const onPaginationChange = (page) => {
    setprint_comp(false)
    setpage(page);
    setoffset((page - 1) * pageSize);
  };
  useEffect(() => {
    get_fee_defaulters();
  }, [classes, selected_installments, section_id, pageSize, offset]);

  const TableRow = React.memo(({ el, index }) => (
    <tr className={`border-b ${uiMatches ? "" : "text-[12px]"}`} key={index}>
      <td
        className={`h-[40px]`}
        style={{ textAlign: "center", paddingRight: "10px" }}
      >
        {get_table_index(pageSize, page, index)}
      </td>
      <td onClick={() => {
        openDialog(el?.s_reg_no, el?.class_id, el?.p_id)
      }} style={{ textAlign: "start", paddingRight: "10px", cursor: "pointer" }}>{el.regno}</td>
      <td style={{ textAlign: "start" }}>{el.name}</td>
      {uiMatches ? (
        <td style={{ textAlign: "start" }}>{el.father_name}</td>
      ) : (
        ""
      )}
      <td style={{ textAlign: "start" }}>{el.class_name}</td>
      <td style={{ textAlign: "start" }}>{get_month(el?.due_from_month)}</td>
      <td style={{ textAlign: "center", paddingRight: "10px" }}>
        {el?.last_paid == null
          ? "-"
          : getFormattedDate(new Date(el?.last_paid))}
      </td>
      <td style={{ textAlign: "center", paddingRight: "10px" }}>
        {Get_rounded_num(el.fee_balance, 2)}
      </td>
    </tr>
  ));

  // Output: { label: "Installment - 1 (Apr,May,Jun)", value: 4 }
  // console.log("selected_installments",selected_installments);
  // const tt = [
  //   { label: "Installment - 1 (Apr,May,Jun)", value: 4 },
  //   { label: "Installment - 2 (Jul,Aug,Sep)", value: 7 },
  //   { label: "Installment - 3 (Oct,Nov,Dec)", value: 10 },
  //   { label: "Installment - 4 (Jan,Feb,Mar)", value: 1 }
  // ];

  const getInstallmentsUpToMatchedMonth = (tt, currentMonth) => {
    const monthNameToNumber = {
      Jan: 1, Feb: 2, Mar: 3,
      Apr: 4, May: 5, Jun: 6,
      Jul: 7, Aug: 8, Sep: 9,
      Oct: 10, Nov: 11, Dec: 12
    };

    let matchedIndex = -1;
    let lastMonthNumber = null;

    for (let i = 0; i < tt.length; i++) {
      const monthPart = tt[i].label.match(/\(([^)]+)\)/)?.[1];
      if (!monthPart) continue;

      const monthList = monthPart.split(',').map(m => m.trim());
      const monthNums = monthList.map(m => monthNameToNumber[m]).filter(Boolean);

      if (monthNums.includes(currentMonth)) {
        matchedIndex = i;
        const lastMonth = monthList[monthList.length - 1];
        lastMonthNumber = monthNameToNumber[lastMonth];
        break;
      }
    }

    if (matchedIndex === -1) return { installments: [], lastMonthNumber: null };

    return {
      installments: tt.slice(0, matchedIndex + 1),
      lastMonthNumber
    };
  };






  // Example:

  const sideNavCollapse = useSelector(state => state.theme.layout.sideNavCollapse)
  const isSmallScreen = useMediaQuery('(max-width:1024px)')

  const paginationRightOffset = sideNavCollapse ? SIDE_NAV_COLLAPSED_WIDTH : SIDE_NAV_WIDTH
  const paginationStyle = isSmallScreen
    ? {
      position: 'fixed',      // Make it stick to bottom
      bottom: '0px',
      left: '0px',
      width: '100%',
      backgroundColor: '#F9FAFC',
      borderTop: '1px solid #e5e7eb', // optional border like large screens
      padding: '12px 16px',
    }
    : {
      position: 'fixed',
      bottom: '0px',
      right: '0px',
      width: `calc(100% - ${paginationRightOffset}px)`,
      transition: 'width 0.3s ease',
      backgroundColor: '#F9FAFC',
      borderTop: '1px solid #e5e7eb',
      padding: '12px 16px',
    }

  const uiMatches = useMediaQuery("(min-width:1152px)");
  const [history_arr, sethistory_arr] = useState([]);

  const get_fee_history = (reg_no, class_id, p_id) => {
    get_student_fee_history_api({
      reg_no: reg_no,
      class_id: class_id,
      p_id: p_id,
    })
      .then((result) => {
        // console.log(result);

        if (result.data) {

          const resp_ins_data = result.data?.filter((el) => {
            return el.installment_months != null;
          });
          const resp_non_ins_data = result.data?.filter((el) => {
            return el.installment_months == null;
          });
          // let new_result;
          if (resp_ins_data.length > 0) {
            let combinedData = {};

            // Iterate through the original
            // console.log('resp_ins_data',resp_ins_data);
            resp_ins_data.forEach((entry) => {
              if (!combinedData[entry.id]) {
                // If 'id' not in the combined data, add a new entry without 'id'
                combinedData[entry.id] = {
                  ...entry,
                  installment_months: entry.installment_months
                    .split(",")
                    .map((el) => {
                      return el;
                    }),
                };
              } else {
                // If 'id' is already in the combined data, update the 'installment_months' field

                combinedData[entry.id].installment_months = Array.from(
                  new Set([
                    ...combinedData[entry.id].installment_months,
                    ...entry.installment_months.split(",").map((el) => {
                      return el;
                    }),
                  ])
                );
              }
            });

            // Convert the combined data object into an array and remove 'id' field
            let new_result = Object.values(combinedData).map((entry) => {
              // delete entry.id;
              return entry;
            });
            if (resp_non_ins_data.length > 0) {
              sethistory_arr([...new_result, ...resp_non_ins_data]);
            } else {
              sethistory_arr(new_result);
            }
          } else {
            sethistory_arr(resp_non_ins_data);
          }
          // sethistory_arr([...new_result, ...resp_non_ins_data]);
        } else {
          setIsOpen(false)
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured!");
      });
  };

  const [dialogIsOpen, setIsOpen] = useState(false);
  const openDialog = (reg_no, class_id, p_id) => {
    setIsOpen(true)
    get_fee_history(reg_no, class_id, p_id);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };
  const filter_class_data = (arr, class_id) => {
    return arr
      .filter((item) => item?.label?.split('_')[1] == class_id)
      .map((item) => ({
        ...item,
        label: item?.label?.split('_')[0],
      }));
  };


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
      <NavHeading heading={"Fee Defaulter List"} />
      <div className="pl-2 flex w-full justify-between items-center border-b bg-white">
        {uiMatches ? (
          <span style={{ fontSize: "18px" }}>
            Records {"(" + total_count + ")"}
            {" | Amount"}{" "}
            {"₹" +
              Get_rounded_num_inr(
                defaulters_arr?.reduce((accumulator, currentValue) => {
                  return accumulator + Number(currentValue.fee_balance);
                }, 0)
              )}
          </span>
        ) : (
          <span style={{ fontSize: "18px" }}>
            {"₹" +
              Get_rounded_num_inr(
                defaulters_arr?.reduce((accumulator, currentValue) => {
                  return accumulator + Number(currentValue.fee_balance);
                }, 0)
              )}
          </span>
        )}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 4,
          }}
        >
          <InputGroup size="sm" className="w-[49%]">
            <DDL
              className={"w-[180px]"}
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
                setclasses(el);
              }}
              select_item={(el, status) => {
                setclasses([...classes, parseInt(el.value)]);
              }}
              remove_item={(el, status) => {
                setclasses(
                  classes.filter((li) => {
                    return li != parseInt(el.value);
                  })
                );
              }}
              prefix="classes"
            />
            <Select
              isDisabled={classes?.length > 1}
              placeholder="Sec.."
              className="w-[100px]"
              options={section_list.sort((a, b) =>
                a.label.localeCompare(b.label, undefined, { numeric: true })
              )
              }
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
            hide_all_flag={true}
            select_item={select_item}
            remove_item={remove_item}
            checkall={(el) => {
              setselected_installments(el);
            }}
            options={filter_class_data(installment_options?.filter((item) => item?.value != 'All'), classes[0])}
            className={"w-[200px]"}
            selected_arr={selected_installments}
            defaultTitle="Installments"
            title_maxLength={10}
            title={selected_installments
              .map((num) =>
                new Date(0, num - 1).toLocaleString("default", {
                  month: "short",
                })
              )
              .join(", ")}
            status={1}
            disabled={!classes?.length > 0}
          />
          <DownloadDDL
            disabled={defaulters_arr?.length == 0}
            csv_func={() => {
              // downloadXLS(print_defaulters_arr_arr);
              get_fee_defaulters("excel");
            }}
            pdf_func={() => {
              setprint_comp(true);
              get_fee_defaulters("print");
            }}
          />
        </div>
      </div>
      {/* <div className="w-full px-2"> */}
      <div className="w-full">
        <table
          // style={{ width: "100%", borderCollapse: "collapse" }}
          style={{
            width: "100%",
            borderCollapse: "collapse",
            tableLayout: "fixed",
          }}
        >
          <colgroup>
            <col style={{ width: "5%" }} />
            <col style={{ width: uiMatches ? "15%" : "15%" }} />
            <col style={{ width: uiMatches ? "18%" : "20%" }} />
            {uiMatches ? <col style={{ width: "18%" }} /> : ""}
            <col style={{ width: uiMatches ? "12.5%" : "15%" }} />
            <col style={{ width: "5%" }} />
            <col style={{ width: "10%" }} />
            <col style={{ width: "10%" }} />
          </colgroup>
          <thead
            style={{
              position: "sticky",
              top: 0,
              backgroundColor: "#F9FAFC",
              zIndex: 10,
            }}
          >
            <tr className={`${uiMatches ? "" : "text-[13px]"}`}>
              <th
                onClick={() => {
                  // openDialog()
                }}
                className="py-2"
                style={{ textAlign: "center", paddingRight: "10px" }}
              >
                #
              </th>
              <th style={{ textAlign: "start", paddingRight: "10px" }}>Reg#</th>
              <th style={{ textAlign: "start" }}>Name</th>
              {uiMatches ? (
                <th style={{ textAlign: "start" }}>Father Name</th>
              ) : (
                ""
              )}
              <th style={{ textAlign: "start" }}>Class</th>
              <th style={{ textAlign: "start" }}>Due</th>
              <th style={{ textAlign: "center", paddingRight: "10px" }}>
                Last Paid
              </th>
              <th style={{ textAlign: "center", paddingRight: "10px" }}>
                Balance
              </th>
            </tr>
          </thead>
        </table>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "calc(100dvh - 208px)",
          }}
        >
          <div style={{ flex: 1, overflowY: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                tableLayout: "fixed",
              }}
            >
              <colgroup>
                <col style={{ width: "5%" }} />
                <col style={{ width: uiMatches ? "15%" : "15%" }} />
                <col style={{ width: uiMatches ? "18%" : "20%" }} />
                {uiMatches ? <col style={{ width: "18%" }} /> : ""}
                <col style={{ width: uiMatches ? "12.5%" : "15%" }} />
                <col style={{ width: "5%" }} />
                <col style={{ width: "10%" }} />
                <col style={{ width: "10%" }} />
              </colgroup>
              <tbody
                className={`border-b bg-white ${uiMatches ? "" : "text-[12px]"
                  }`}
              >
                {/* {defaulters_arr.length > 0 &&
        defaulters_arr.map((el, index) => {
          return (
            <tr className="border-b" key={index}>
              <td className="py-2" style={{ textAlign: "end", paddingRight: "10px" }}>
                {get_table_index(pageSize, page, index)}
              </td>
              <td style={{ textAlign: "start", paddingRight: "10px" }}>{el.regno}</td>
              <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.name}</td>
              <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.father_name}</td>
              <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.class_name}</td>
              <td style={{ textAlign: "start", paddingLeft: "20px" }}>{get_month(el?.due_from_month)}</td>
              <td style={{ textAlign: "start", paddingRight: "10px" }}>
                {el?.last_paid == null ? "-" : getFormattedDate(new Date(el?.last_paid))}
              </td>
              <td style={{ textAlign: "end", paddingRight: "10px" }}>
                {Get_rounded_num(el.fee_balance, 2)}
              </td>
            </tr>
          );
        })} */}
                {defaulters_arr.length > 0 &&
                  defaulters_arr.map((el, index) => {
                    return <TableRow key={index} el={el} index={index} />;
                  })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div
        className="flex items-center justify-between flex-wrap py-2 pr-3 border-t bg-white"
        // style={{
        //   position: "fixed",
        //   bottom: "0px",
        //   right: "16px",
        //   width: "80.3%",
        // }}
        style={paginationStyle}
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
      {/* </div> */}
      {history_arr.length > 0 &&
        <Dialog
          contentClassName="p-0 overflow-hidden"
          closable={false}
          isOpen={dialogIsOpen}
          onClose={onDialogClose}
          onRequestClose={onDialogClose}
          width={560}
        >
          <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
            <h5 className="">Fee History</h5>
            <h5 className="flex items-center justify-center cursor-pointer">
              <HiX onClick={onDialogClose} />
            </h5>
          </div>
          {history_arr.length > 0 && (
            <Fee_history_table
              data={history_arr}
              student_profile={{}}
            />
          )}
        </Dialog>
      }
    </>
  );
};

export default Defaulter_list_report;