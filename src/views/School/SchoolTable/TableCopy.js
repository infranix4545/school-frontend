import React, { useEffect, useCallback, useMemo, useState } from "react";
import {
  Badge,
  Button,
  Dropdown,
  Input,
  Notification,
  toast,
  Tooltip,
} from "components/ui";
import { Changed_DataTable, DataTable } from "components/shared";
import {
  HiOutlineDotsVertical,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlinePencilAlt,
  HiOutlineTrash,
} from "react-icons/hi";
import NumberFormat from "react-number-format";
import { useDispatch, useSelector } from "react-redux";
// import { getOrders, setOrderList, setTableData, updateJobName } from '../store/dataSlice'
// import { setSelectedRows, addRowItem, removeRowItem, setDeleteMode, setSelectedRow, setstatus } from '../store/stateSlice'
import useThemeClass from "utils/hooks/useThemeClass";
import { useNavigate } from "react-router-dom";
import cloneDeep from "lodash/cloneDeep";
import dayjs from "dayjs";
// import { apigetJobData, apiupdateJobName } from 'services/SalesService'
import axios from "axios";
import { BASE_URL, IMG_PREFIX } from "constants/api.constant";
import { btnStyle, tableInputStyle } from "./Style";
import studentData from "./schoolData";
import { TbSend } from "react-icons/tb";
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
  get_desgination_prefix_api,
  get_m_boards_api,
  upd_School_status_api,
} from "services/SchoolService";
import { get_table_index } from "utilities/Get_table_index";
import { encryptData } from "utilities/Store_data";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import { getSchoolDetails } from "store/base/classSlice";
import CryptoJS from "crypto-js";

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

const StudentColumn = (props) => {
  // let id = props.id
  const { textTheme } = useThemeClass();
  const navigate = useNavigate();
  // console.log({row});

  // const onView = useCallback(() => {
  // 	navigate(`/app/sales/order-details/${id}`);
  // }, [navigate, row])
  // parseInt(props.id) ? parseInt(props.id) + 1 : "";
  return (
    <span
      className={`cursor-pointer select-none font-semibold hover:${textTheme}`}
    // onClick={onView}
    >
      #{props.id}
    </span>
  );
};

const TextDiv = ({ text, justifyContent }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: justifyContent || "start",
        paddingLeft: justifyContent ? "" : "20px",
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
    get_desgination_prefix_api({ db_name: db_name })
      .then((res) => {
        const raw_data = {
          dg: res?.data?.designations, // Store as objects (no stringification needed)
          px: res?.data?.school_prefixes,
          fs: res?.data?.fee_settingsResult,
        };
        const encryptedData = encryptData(
          SCHOOL_DATA_ENCRYPTION_KEY,
          JSON.stringify(raw_data)
        );
        localStorage.setItem("keys", encryptedData);
      })
      .catch((err) => {
        console.error(err);
      });
    localStorage.removeItem("keys");

  };
  const getSchoolDetails = async (data) => {
    try {
      const response = await axios.post(
        BASE_URL + "get-school-details",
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
  const columns = React.useMemo(
    () => [
      {
        Header: "#",
        accessor: "index",
        // sortable: true,
        Cell: (props) => (
          <div
            onClick={() => { }}
            style={{
              display: "flex",
              width: "40px",
              paddingLeft: "7px",
              cursor: "pointer",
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
        Header: "School Name",
        accessor: "name",
        sortable: true,
        Cell: (props) => (
          <div
            onClick={() => {
              // console.log(props.row.original);
              // onClick(props.row.original.db_name);
              // if (localStorage.getItem("keys")) {
              // const param = {
              //   m_id: props.row.original?.id,
              //   reg_db_name: props.row.original.db_name,
              //   contact: true,
              //   session_data: {
              //     db_name: "admin",
              //   },
              // };
              // getSchoolDetails(param)
              //   .then((res) => {
              //     const schoolData = res?.data?.result?.[0];
              //     const contact_info = res?.data?.contacts;
              //     const store_data = {
              //       sd: schoolData,
              //       sc: contact_info,
              //     };
              //     const updated_store_data = CryptoJS.AES.encrypt(
              //       JSON.stringify(store_data),
              //       SCHOOL_DATA_ENCRYPTION_KEY
              //     ).toString();
              //     localStorage.setItem("keys", updated_store_data);
              //     // navigate("/school-profile", {
              //     //   state: {
              //     //     ...props.row.original,
              //     //     reg_db_name: props.row.original.db_name,
              //     //   },
              //     // });
              //   })
              //   .catch((err) => {
              //     console.error(err);
              //   });
              // navigate("/school-profile", {
              //   state: {
              //     ...props.row.original,
              //     reg_db_name: props.row.original.db_name,
              //   },
              // });
              // } else {
              // }
              const param = {
                m_id: props.row.original.id,
                contact: true,
                session_data: {
                  session_year: "",
                  db_name: props.row.original.db_name,
                },
              };
              get_desgination_prefix_api({ db_name: props.row.original.db_name })
                .then((res) => {
                  const raw_data = {
                    dg: res?.data?.designations,
                    px: res?.data?.school_prefixes,
                    fs: res?.data?.fee_settingsResult,
                  };
                  const updated_store_data = CryptoJS.AES.encrypt(
                    JSON.stringify(raw_data),
                    SCHOOL_DATA_ENCRYPTION_KEY
                  ).toString();
                  localStorage.setItem("keys", updated_store_data);
                  getSchoolDetails(param)
                    .then((res) => {
                      const schoolData = res?.data?.result?.[0];
                      const contact_info = res?.data?.contacts;
                      const existingData = localStorage.getItem("keys");
                      let dummy_data = {};
                      if (existingData) {
                        try {
                          const decryptedData = CryptoJS.AES.decrypt(
                            existingData,
                            SCHOOL_DATA_ENCRYPTION_KEY
                          ).toString(CryptoJS.enc.Utf8);
                          if (decryptedData) {
                            dummy_data = JSON.parse(decryptedData);
                          }
                        } catch (error) {
                          console.error("Decryption or Parsing Error:", error);
                          dummy_data = {};
                        }
                      }
                      const store_data = {
                        ...dummy_data,
                        sd: schoolData,
                        sc: contact_info,
                      };
                      // dispatch(setschoolprofile(store_data));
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
        Header: "Affiliated Board",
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
        accessor: "cp",
        sortable: true,
        Cell: (props) => <TextDiv text={props.row.original.contact_person} />,
      },
      {
        Header: "Email",
        accessor: "email",
        sortable: true,
        Cell: (props) => (
          <TextDiv text={props.row.original.email} justifyContent="center" />
        ),
      },

      {
        Header: "Phone",
        accessor: "phone",
        sortable: true,
        Cell: (props) => (
          <TextDiv text={props.row.original.phone} justifyContent="center" />
        ),
      },
      {
        Header: "City",
        accessor: "city",
        sortable: true,
        Cell: (props) => (
          <TextDiv
            text={props.row.original.city + "," + props.row.original.state}
          />
        ),
      },
      {
        Header: "",
        id: "vc",
        accessor: (row) => row,
        Cell: (props) => <ActionColumn row={props.row.original} />,
      },
    ],
    [board_options, pageIndex, pageSize]
  );

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.schoolsList.data.loading);
  const data = useSelector((state) => state.schoolsList.data.schoolList);

  const fetchData = useCallback(() => {
    dispatch(getSchools({ sort, query, pageSize, pageIndex }));
  }, [dispatch, pageIndex, pageSize, sort, query]);

  const actionSchools = (status, id) => {
    changeStatus({ _id: id, status: status }).then((res) => {
      fetchData();
    });
  };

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
      // dispatch(setSelectedRows([]));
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
    // newTableData.paginationData.pageIndex = page;
    newTableData.pageIndex = page;
    dispatch(setTableData(newTableData));
  };

  const onSelectChange = (value) => {
    const newTableData = cloneDeep(tableData);
    newTableData.pageSize = Number(value);
    newTableData.pageIndex = 1;
    dispatch(setTableData(newTableData));
  };

  const { selectedRows, selectedRow, deleteMode } = useSelector(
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
                      state: { ...row, db_name: row.db_name, m_id: row.id },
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
                    // actionSchools(row.status == 1 ? 0 : 1, row.id)
                    ups_school_status(row.id, row.status == 1 ? 0 : 1);
                  }}
                >
                  {row.status == 0 ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                </span>
              </Tooltip>
              {/*<Tooltip title={"Send Notification"}>
							<span
								className={`cursor-pointer p-2 hover:${textTheme}`}
							>
								<TbSend />
							</span>
	</Tooltip>*/}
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

export default StudentTable;
