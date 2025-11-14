import React, { useEffect, useCallback, useMemo, useState } from "react";
import {
  Dropdown,
  Tooltip,
} from "components/ui";
import {
  HiOutlineDotsVertical,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlinePencilAlt,
  HiOutlineTrash,
} from "react-icons/hi";
import { shallowEqual, useDispatch, useSelector } from "react-redux";
import useThemeClass from "utils/hooks/useThemeClass";
import { useNavigate } from "react-router-dom";
import cloneDeep from "lodash/cloneDeep";
import axios from "axios";
import { BASE_URL, IMG_PREFIX } from "constants/api.constant";
import {
  changeStatus,
  deleteSchools,
  getSchools,
  setTableData,
} from "./store/dataSlice";
import StudentTableTools from "./SchoolTableTools";
import { addRowItem, removeRowItem, setSelectedRows } from "./store/stateSlice";
import OpenNotification from "utilities/ToastNotification";
import {
  get_m_boards_api,
  upd_School_status_api,
} from "services/SchoolService";
import { get_table_index } from "utilities/Get_table_index";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import { Changed_DataTable } from "components/shared";
import { VscBracketError } from "react-icons/vsc";
import { log_file_name } from "utilities/getst_img_name";


const TextDiv = ({ text, justifyContent }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: justifyContent || "start",
        paddingLeft: justifyContent ? "" : "10px",
      }}
    >
      {text}
    </div>
  );
};

const StudentTable = () => {
  const [board_options, setboard_options] = useState([]);

  const get_boards = () => {
    get_m_boards_api()
      .then((res) => {
        setboard_options(
          res.data.map((el) => {
            return {
              label: el.board_name,
              value: el.id,
            };
          })
        );
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(get_boards, []);
  const {
    pageIndex,
    pageSize,
    sort,
    query,
    total,
    paginationData,
    filterData,
  } = useSelector((state) => state.schoolsList.data.tableData);
  const onClick = (db_name) => {
    localStorage.removeItem("keys");
  };
  const getSchoolDetails = async (data) => {
    try {
      const response = await axios.post(
        BASE_URL + "/get-school-details",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return response;
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      return null;
    }
  };
  // const columns = React.useMemo(
  //   () => [
  //     {
  //       Header: "#",
  //       accessor: "index",
  //       // sortable: true,
  //       Cell: (props) => (
  //         <div
  //           onClick={() => { }}
  //           style={{
  //             display: "flex",
  //             width: "40px",
  //             paddingLeft: "7px",
  //             cursor: "pointer",
  //             alignItems: "center",
  //             justifyContent: "center",
  //           }}
  //         >
  //           {get_table_index(pageSize, pageIndex, props.cell.row.index)}
  //         </div>
  //       ),
  //     },
  //     {
  //       Header: "Code",
  //       accessor: "id",
  //       // sortable: true,
  //       Cell: (props) => (
  //         <div
  //           onClick={() => {
  //             // console.log(props.row.original);
  //             onClick(props.row.original.db_name);
  //             navigate("/school-profile", {
  //               state: {
  //                 ...props.row.original,
  //                 reg_db_name: props.row.original.db_name,
  //               },
  //             });
  //           }}
  //           style={{
  //             display: "flex",
  //             cursor: "pointer",
  //             alignItems: "center",
  //             justifyContent: "center",
  //           }}
  //         >
  //           {props.row.original.id}
  //         </div>
  //       ),
  //     },
  //     {
  //       Header: "School Name",
  //       accessor: "name",
  //       sortable: true,
  //       Cell: (props) => (
  //         <div
  //           onClick={() => {
  //             // console.log(props.row.original);
  //             onClick(props.row.original.db_name);
  //             // if (localStorage.getItem("keys")) {
  //             const param = {
  //               m_id: props.row.original?.id,
  //               reg_db_name: props.row.original.db_name,
  //               contact: true,
  //               session_data: {
  //                 db_name: "admin",
  //               },
  //             };
  //             getSchoolDetails(param)
  //               .then((res) => {
  //                 const schoolData = res?.data?.result?.[0];
  //                 const contact_info = res?.data?.contacts;
  //                 const store_data = {
  //                   sd: schoolData,
  //                   sc: contact_info,
  //                 };
  //                 const updated_store_data = CryptoJS.AES.encrypt(
  //                   JSON.stringify(store_data),
  //                   SCHOOL_DATA_ENCRYPTION_KEY
  //                 ).toString();
  //                 localStorage.setItem("keys", updated_store_data);
  //                 navigate("/school-profile", {
  //                   state: {
  //                     ...props.row.original,
  //                     reg_db_name: props.row.original.db_name,
  //                   },
  //                 });
  //               })
  //               .catch((err) => {
  //                 console.error(err);
  //               });

  //           }}
  //           style={{
  //             display: "flex",
  //             cursor: "pointer",
  //             alignItems: "center",
  //             justifyContent: "start",
  //             paddingLeft: "35px",
  //             position: "relative",
  //           }}
  //         >
  //           <img
  //             src={
  //               BASE_URL +
  //               IMG_PREFIX +
  //               props.row.original.db_name +
  //               "/" +
  //               props.row.original.logo_name
  //             }
  //             style={{
  //               height: "22px",
  //               border:
  //                 "2px solid " +
  //                 (props.row.original.status == 1 ? "#c9c9c9" : "red"),
  //               borderRadius: "50%",
  //               width: "22px",
  //               borderRadius: "50%",
  //               position: "absolute",
  //               left: "5px",
  //             }}
  //           />
  //           <p className="hover:underline">{props.row.original.name}</p>
  //         </div>
  //       ),
  //     },
  //     {
  //       Header: "Affiliated Board",
  //       accessor: "board",
  //       sortable: true,
  //       Cell: (props) => (
  //         <TextDiv
  //           text={
  //             board_options.length > 0
  //               ? board_options.filter((el) => {
  //                 return el.value == props.row.original.board;
  //               })[0]?.label
  //               : "-"
  //           }
  //         />
  //       ),
  //     },
  //     {
  //       Header: "Contact Person",
  //       accessor: "cp",
  //       sortable: true,
  //       Cell: (props) => <TextDiv text={props.row.original.contact_person} />,
  //     },
  //     {
  //       Header: "Email",
  //       accessor: "email",
  //       sortable: true,
  //       Cell: (props) => (
  //         <TextDiv text={props.row.original.email} justifyContent="center" />
  //       ),
  //     },

  //     {
  //       Header: "Phone",
  //       accessor: "phone",
  //       sortable: true,
  //       Cell: (props) => (
  //         <TextDiv text={props.row.original.phone} justifyContent="center" />
  //       ),
  //     },
  //     {
  //       Header: "City",
  //       accessor: "city",
  //       sortable: true,
  //       Cell: (props) => (
  //         <TextDiv
  //           text={props.row.original.city + "," + props.row.original.state}
  //         />
  //       ),
  //     },
  //     {
  //       Header: "",
  //       id: "vc",
  //       accessor: (row) => row,
  //       Cell: (props) => <ActionColumn row={props.row.original} />,
  //     },
  //   ],
  //   [board_options, pageIndex, pageSize]
  // );
  const columns = React.useMemo(
    () => [
      {
        Header: "#",
        width: "4%",
        textAlign: "center",
        accessor: "index",
        // sortable: true,
        Cell: (props) => (
          <div
            onClick={() => { }}
            style={{
              display: "flex",
              width: "40px",
              // paddingLeft: "7px",
              // cursor: "pointer",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {get_table_index(pageSize, pageIndex, props.cell.row.index)}
          </div>
        ),
      },
      {
        Header: "Code",
        width: "5%",
        accessor: "id",
        // sortable: true,
        Cell: (props) => (
          <div
            onClick={() => {
              // console.log(props.row.original);
              onClick(props.row.original.db_name);
              navigate("/school-profile", {
                state: {
                  ...props.row.original,
                  reg_db_name: props.row.original.db_name,
                },
              });
            }}
            style={{
              display: "flex",
              cursor: "pointer",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {props.row.original.id}
          </div>
        ),
      },
      {
        Header: <div style={{ textAlign: "start" }}>School Name</div>,
        width: "15%",
        accessor: "name",
        sortable: true,
        Cell: (props) => (
          <div
            onClick={() => {
              // console.log(props.row.original);
              onClick(props.row.original.db_name);
              // if (localStorage.getItem("keys")) {
              const param = {
                m_id: props.row.original?.id,
                reg_db_name: props.row.original.db_name,
                contact: true,
                session_data: {
                  db_name: "admin",
                },
              };
              getSchoolDetails(param)
                .then((res) => {
                  const schoolData = res?.data?.result?.[0];
                  const contact_info = res?.data?.contacts;
                  const store_data = {
                    sd: schoolData,
                    sc: contact_info,
                  };
                  const updated_store_data = CryptoJS.AES.encrypt(
                    JSON.stringify(store_data),
                    SCHOOL_DATA_ENCRYPTION_KEY
                  ).toString();
                  localStorage.setItem("keys", updated_store_data);
                  navigate("/school-profile", {
                    state: {
                      ...props.row.original,
                      reg_db_name: props.row.original.db_name,
                    },
                  });
                })
                .catch((err) => {
                  console.error(err);
                });
            }}
            style={{
              display: "flex",
              cursor: "pointer",
              alignItems: "center",
              justifyContent: "start",
              paddingLeft: "35px",
              position: "relative",
            }}
          >
            <img
              src={
                BASE_URL +
                IMG_PREFIX +
                props.row.original.db_name +
                "/" +
                props.row.original.logo_name
              }
              style={{
                height: "22px",
                border:
                  "2px solid " +
                  (props.row.original.status == 1 ? "#c9c9c9" : "red"),
                borderRadius: "50%",
                width: "22px",
                borderRadius: "50%",
                position: "absolute",
                left: "5px",
              }}
            />
            <p className="hover:underline">{props.row.original.name}</p>
          </div>
        ),
      },
      {
        Header: "Board",
        width: "8%",
        accessor: "board",
        sortable: true,
        Cell: (props) => (
          <TextDiv
            text={
              board_options.length > 0
                ? board_options.filter((el) => {
                  return el.value == props.row.original.board;
                })[0]?.label
                : "-"
            }
          />
        ),
      },
      {
        Header: "Contact Person",
        width: "15%",
        accessor: "cp",
        sortable: true,
        Cell: (props) => <TextDiv text={props.row.original.contact_person} />,
      },
      {
        Header: "Email",
        width: "12%",
        accessor: "email",
        sortable: true,
        Cell: (props) => {
          // <TextDiv text={props.row.original.email} justifyContent="center" />
          const email = props.row.original.email || "";
          const maxChars = 22;
          const displayEmail =
            email.length > maxChars ? email.substring(0, maxChars) + "..." : email;

          return (
            <div
              className="whitespace-nowrap overflow-hidden text-ellipsis"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "start",
                margin: "0px 5px",
                // whiteSpace: "nowrap",
                // textOverflow: "ellipsis",
                // overflow: "hidden",
              }}
              title={email}
            >
              {displayEmail}
            </div>
          )
        },
      },

      {
        Header: "Phone",
        width: "10%",
        accessor: "phone",
        sortable: true,
        Cell: (props) => (
          <TextDiv text={props.row.original.phone} justifyContent="center" />
        ),
      },
      {
        Header: "City",
        width: "13%",
        accessor: "city",
        sortable: true,
        Cell: (props) => {
          const city = props.row.original.city || "";
          const state = props.row.original.state || "";
          const fullText = `${city}, ${state}`;

          const maxChars = 22; // 👈 adjust this to your design
          const displayText =
            fullText.length > maxChars ? fullText.substring(0, maxChars) + "..." : fullText;
          return (
            // <TextDiv
            //   text={props.row.original.city + "," + props.row.original.state}
            // />
            <div
              // className="truncate"
              className="whitespace-nowrap overflow-hidden text-ellipsis"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "start",
                // paddingLeft: "10px",
              }}
              title={fullText}
            >
              {/* {props.row.original.city}, {props.row.original.state} */}
              {displayText}
            </div>
          )
        },
      },
      {
        Header: "",
        width: "3%",
        id: "vc",
        accessor: (row) => row,
        Cell: (props) => <ActionColumn row={props.row.original} />,
      },
    ],
    [board_options, pageIndex, pageSize]
  );






  const navigate = useNavigate();
  const dispatch = useDispatch();
  const data = useSelector(
    (state) => state.schoolsList.data.schoolList,
    shallowEqual
  );
  const fetchData = useCallback(() => {
    dispatch(getSchools({ sort, query, pageSize, pageIndex }));
  }, [dispatch, pageIndex, pageSize, sort, query]);
  const delete_Schools = (ids) => {
    const db_names = data
      .filter((el) => {
        return ids.includes(el.id);
      })
      .map((el) => {
        return el.db_name;
      });
    deleteSchools({ ids: ids, db_names });
    OpenNotification("danger", "School deleted successfully", "delete");
    dispatch(setSelectedRows([]));
    fetchData();
  };
  const ups_school_status = (id, status) => {
    upd_School_status_api({ id, status }).then((res) => {
      OpenNotification(
        "success",
        "School " + (status == 1 ? "activated" : "disabled") + " successfully"
      );
      fetchData();
    });
  };

  useEffect(() => {
    fetchData();
  }, [dispatch, fetchData, sort, pageIndex, pageSize, query]);

  const tableData = useMemo(
    () => ({
      pageIndex,
      pageSize,
      sort,
      query,
      total,
      paginationData,
      filterData,
    }),
    [pageIndex, pageSize, sort, query, total]
  );

  const onPaginationChange = (page) => {
    const newTableData = cloneDeep(tableData);
    newTableData.pageIndex = page;
    dispatch(setTableData(newTableData));
  };

  const onSelectChange = (value) => {
    const newTableData = cloneDeep(tableData);
    newTableData.pageSize = Number(value);
    newTableData.pageIndex = 1;
    dispatch(setTableData(newTableData));
  };

  const { selectedRows, selectedRow } = useSelector(
    (state) => state.schoolsList.state
  );
  const onRowSelect = (checked, row) => {
    if (checked) {
      dispatch(addRowItem([row.id]));
    } else {
      dispatch(removeRowItem(row.id));
    }
  };

  const onAllRowSelect = useCallback(
    (checked, rows) => {
      if (checked) {
        const originalRows = rows.map((row) => row.original);
        const selectedIds = [];
        originalRows.forEach((row) => {
          selectedIds.push(row.id);
        });
        dispatch(setSelectedRows(selectedIds));
        console.log(selectedRows);
      } else {
        dispatch(setSelectedRows([]));
      }
    },
    [dispatch]
  );

  const onSearch = (value) => {
    const newTableData = cloneDeep(tableData);
    newTableData.query = value;
    newTableData.pageIndex = 1;
    dispatch(setTableData(newTableData));
  };

  const onSort = (value) => {
    const newTableData = cloneDeep(tableData);
    newTableData.sort = value;
    dispatch(setTableData(newTableData));
  };

  const ActionColumn = ({ row }) => {
    const { textTheme } = useThemeClass();
    const openErrorLog = (db_name) => {
      const logUrl = log_file_name(db_name);
      window.open(logUrl, "_blank"); // open in new tab
    };
    return (
      <div className="flex justify-center text-lg">
        <Dropdown
          renderTitle={<HiOutlineDotsVertical className="cursor-pointer" />}
          placement="middle-end-bottom"
          title="Hover"
          trigger="hover"
        >
          <Dropdown.Item eventKey="a">
            <div style={{ display: "flex", alignItems: "center" }}>
              <Tooltip title={"Edit"}>
                <span
                  className={`cursor-pointer p-2 hover:${textTheme}`}
                  onClick={() => {
                    navigate("/school-registration", {
                      state: { ...row, db_name: row.db_name, m_id: row.id, board_options: board_options },
                    });
                  }}
                >
                  <HiOutlinePencilAlt />
                </span>
              </Tooltip>
              <Tooltip title={"Delete"}>
                <span
                  className={`cursor-pointer p-2 hover:${textTheme}`}
                  onClick={() => {
                    if (
                      window.confirm(
                        "Do you really want to delete this school?"
                      )
                    ) {
                      delete_Schools([row.id]);
                    }
                  }}
                >
                  <HiOutlineTrash />
                </span>
              </Tooltip>
              <Tooltip title={row.status == 1 ? "Activated" : "Blocked"}>
                <span
                  className={`cursor-pointer p-2 hover:${textTheme}`}
                  onClick={() => {
                    ups_school_status(row.id, row.status == 1 ? 0 : 1);
                  }}
                >
                  {row.status == 0 ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                </span>
              </Tooltip>
              <Tooltip title="Open Error Log">
                <span
                  className="cursor-pointer p-2 hover:text-red-500"
                  onClick={() => openErrorLog(row.db_name)}
                >
                  <VscBracketError />
                </span>
              </Tooltip>
            </div>
          </Dropdown.Item>
        </Dropdown>
      </div>
    );
  };

  return (
    <>
      <div className="flex items-center justify-between px-6 py-2 bg-white border-b">
        <span style={{ fontSize: "20px", color: "#6E7176" }}>
          {"Schools (" + total + ")"}
        </span>
        <StudentTableTools
          onSearch={onSearch}
          selectedRows={selectedRows}
          selectedRow={selectedRow}
          delete_Schools={delete_Schools}
        />
      </div>
      <div className="w-full px-2 pt-2">
        <Changed_DataTable
          columns={columns}
          data={data}
          pagingData={tableData}
          onPaginationChange={onPaginationChange}
          onSelectChange={onSelectChange}
          onCheckBoxChange={onRowSelect}
          onIndeterminateCheckBoxChange={onAllRowSelect}
          onSort={onSort}
          selectBoxStyle={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        />
      </div>
    </>
  );
};
export default React.memo(StudentTable);

