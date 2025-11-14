import React, { useEffect, useMemo, useState, useRef } from "react";
import { Dialog, Spinner, Tooltip } from "components/ui";
import { Changed_DataTable } from "components/shared";
import { HiX } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {
    get_table_index,
    getPermissionsByPath,
} from "constants/app.constant";
import { useMediaQuery } from "@mui/material";
import { get_login_history_api } from "services/SchoolService";
import dayjs from "dayjs";
import reducer from "./store";
import { get_login_history, setTableData } from "./store/dataSlice";
import { injectReducer } from "store";
import NavHeading from "utilities/NavHeading";
import { cloneDeep } from "lodash";

injectReducer("loginhistory", reducer);

const LoginHistoryTable = ({
}) => {


    const { pathname } = useLocation();
    const permissions = getPermissionsByPath(pathname);
    const uiMatches = useMediaQuery("(min-width:1152px)");
    const [search_text, setsearch_text] = useState("");
    const dispatch = useDispatch()

    const data = useSelector((state) => state.loginhistory.data.leaveList);

    const { pageIndex, pageSize, sort, query, total } =
        useSelector((state) => state.loginhistory?.data?.tableData) || {};

    const tableData = useMemo(
        () => ({ pageIndex, pageSize, sort, query, total }),
        [pageIndex, pageSize, sort, query, total, search_text]
    );
    const fetch_student_list = () => {
        dispatch(
            get_login_history({
                pageIndex,
                pageSize,
                query: search_text,
            })
        );
    };
    useEffect(() => {
        // Always call fetch_student_list when the other dependencies change
        if (search_text) {
            const debounceTimeout = setTimeout(() => {
                fetch_student_list(); // Call the function after the 1 second delay
            }, 1000); // 1-second debounce for text filter

            return () => {
                clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
            };
        } else {
            // Call immediately if there is no text filter (page reload or other conditions)
            fetch_student_list();
        }
    }, [pageIndex, pageSize, sort, search_text]);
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

    const columns = React.useMemo(
        () => [
            {
                Header: <div>#</div>,
                width: "4%",
                id: "action1",
                sortable: false,
                Cell: (props) => {
                    const row = props.row.original;
                    return (
                        <div className="flex items-center justify-center hover:underline cursor-pointer ">
                            <span>
                                {/* {pageSize * (pageIndex - 1) + row?.index + 1} */}
                                {pageSize * (pageIndex - 1) + props.cell?.row?.index + 1}
                            </span>
                        </div>
                    );
                },
            },
            {
                Header: <div className="w-full flex justify-start">Name</div>,
                width: "12%",
                accessor: "name",
                Cell: (props) => {
                    const row = props.row.original;
                    return (
                        <>

                            <div className="flex items-center justify-start">{row?.staff?.name}</div>

                        </>
                    )
                }
            },
            ...(uiMatches
                ? [
                    {
                        Header: "Login",
                        width: "10%",
                        accessor: "login_date_time",
                        sortable: true,

                        Cell: ({ value }) => (
                            <div className="flex items-center justify-center">  {value ? dayjs(value).format("DD-MM-YYYY hh:mm A") : "-"}</div>
                        ),
                    },
                ]
                : [
                    {
                        Header: "Login",
                        width: "5%",
                        accessor: "login_date_time",
                        sortable: true,
                        Cell: ({ value }) => (
                            <div className="flex items-center justify-center">  {value ? dayjs(value).format("DD-MM-YYYY hh:mm A") : "-"}</div>
                        ),
                    },
                ]),
            ...(uiMatches
                ? [
                    {
                        Header: "Logout",
                        width: "10%",
                        accessor: "logout_date_time",
                        sortable: true,
                        Cell: ({ value }) => (
                            <div className="flex items-center justify-center">  {value ? dayjs(value).format("DD-MM-YYYY hh:mm A") : "-"}</div>
                        ),
                    },
                ]
                : [
                    {
                        Header: "Logout",
                        width: "5%",
                        accessor: "logout_date_time",
                        sortable: true,
                        Cell: ({ value }) => (
                            <div className="flex items-center justify-center">  {value ? dayjs(value).format("DD-MM-YYYY hh:mm A") : "-"}</div>
                        ),
                    },
                ]),

            {
                Header: <div className="w-full flex justify-start">Location</div>,
                width: "14%",
                accessor: "location",
                Cell: ({ value }) => (
                    <div className="flex items-center justify-start">{value}</div>
                ),
            },
            {
                Header: <div className="w-full flex justify-start">Request_ip</div>,
                width: "10%",
                accessor: "request_ip",
                Cell: ({ value }) => (
                    <div className="flex items-center justify-start" style={{
                        maxWidth: 130, // slightly larger than before
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        padding: 0, // or small left/right padding only
                        display: 'block', // force block for width
                    }} title={value}>{value}</div>
                ),
            },
            {
                Header: <div className="w-full flex justify-start pl-2">Platform</div>,
                width: "12%",
                accessor: "platform",
                Cell: ({ value }) => (
                    <div className="flex items-center justify-start pl-2">{value}</div>
                ),
            },
        ],
        [pageSize, pageIndex,]
    );

    return (
        // data?.length > 0 && (
        <>
            {/* <div className="w-full h-full absolute top-10">
        <Spinner size="3.2rem" />
      </div> */}
            <div className=" flex w-full justify-between items-center border-b bg-white px-2 py-2">
                <span style={{ fontSize: "18px" }}>Records ({total || 0})</span>
                <NavHeading heading={"Login History"} />
                {/* <div className="flex items-center gap-2">
                    {matches && (
                        <motion.div
                            className="flex flex-wrap items-center gap-2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: FilterDialogIsOpen ? 1 : 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            style={{
                                borderRadius: "8px",
                                visibility: FilterDialogIsOpen ? "visible" : "hidden",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            >
                                <DatePicker
                                    value={new Date(start_date)}
                                    size="sm"
                                    className="w-[130px]"
                                    placeholder="Start date"
                                    onChange={handleStartDateChange}
                                    clearable={false}

                                />
                                <DatePicker
                                    onChange={handleEndDateChange}
                                    value={new Date(end_date)}
                                    size="sm"
                                    className="w-[130px]"
                                    clearable={false}

                                    placeholder="End date"
                                />
                            </div>
                            <Input
                                size="sm"
                                placeholder="Search Here"
                                className={"w-[200px]"}
                                value={search_text}
                                onChange={(e) => {
                                    setsearch_text(e.target.value);
                                }}
                            //   type={"text"}
                            />
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            ></div>
                        </motion.div>
                    )}
                    {/* {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && ( */}

                {/* )} */}
                {/* <div
                        style={{
                            padding: "5px 5px 0px 5px",
                            borderRadius: "8px",
                            border: "1px solid #D1D5DB",
                            cursor: "pointer",
                        }}
                        // onClick={openDialog}
                        onClick={matches ? openFilterDialog : handleModalOpen}
                    >
                        <Tooltip title={"Filter"}>
                            <HiOutlineFilter size={24} />
                        </Tooltip>
                    </div>  */}

                {/* <div>
                    {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
                      <Dropdown
                        disabled={!fee_arr?.length}
                        placement="middle-end-top"
                        renderTitle={renderToggle}
                      >
                        {check_permission(permissions, EXCEL) && (
                          <Dropdown.Item
                            onClick={() => {
                              downloadXLS(print_data);
                            }}
                            eventKey="a"
                          >
                            <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
                          </Dropdown.Item>
                        )}
                        {check_permission(permissions, PDF) && (
                          <Dropdown.Item eventKey="b">
                            <p
                              onClick={() => {
                                setprint_comp(true);
                                get_feeExemption("print");
                              }}
                              style={{ textAlign: "center", width: "100%" }}
                            >
                              PDF
                            </p>
                          </Dropdown.Item>
                        )}
                      </Dropdown>
                    )}
                  </div> */}
            </div>
            {/* </div> */}
            <Changed_DataTable
                columns={columns}
                data={data}
                // loading={loading}
                pagingData={tableData}
                onSelectChange={onSelectChange}
                onPaginationChange={onPaginationChange}
            // onSort={onSort}
            // pageSizes={[100, 500, 1000, 2000, 3000]}
            // bottom_filter={bottom_filter}
            // bottom_filter_value={filter_value}
            // handlebottom_filterChange={(option) => setfilter_value(option.value)}
            // selectedFilter={selectedFilter}
            // bottom_filter_2={bottom_filter_2}
            // handlebottom_filter_2_Change={(option) =>
            //   setSelectedFilter(option?.value)
            // }
            />
        </>
        // )
    );
};
export default LoginHistoryTable;







