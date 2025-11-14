// import React, { forwardRef, useMemo, useRef, useEffect } from "react";
// import PropTypes from "prop-types";
// import { Table, Pagination, Select, Checkbox } from "components/ui";
// import TableRowSkeleton from "./loaders/TableRowSkeleton";
// import Loading from "./Loading";
// import { useTable, usePagination, useSortBy, useRowSelect } from "react-table";
// import { useSelector } from "react-redux";
// import { useMediaQuery } from "@mui/material";
// import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
// const { Tr, Th, Td, THead, TBody, Sorter } = Table;

// const IndeterminateCheckbox = forwardRef((props, ref) => {
//   const {
//     indeterminate,
//     onChange,
//     onCheckBoxChange,
//     onIndeterminateCheckBoxChange,
//     ...rest
//   } = props;

//   const defaultRef = useRef();
//   const resolvedRef = ref || defaultRef;

//   useEffect(() => {
//     resolvedRef.current.indeterminate = indeterminate;
//   }, [resolvedRef, indeterminate]);

//   const handleChange = (e) => {
//     onChange(e);
//     onCheckBoxChange?.(e);
//     onIndeterminateCheckBoxChange?.(e);
//   };

//   return (
//     <Checkbox
//       className="mb-0"
//       ref={resolvedRef}
//       onChange={(_, e) => handleChange(e)}
//       {...rest}
//     />
//   );
// });

// const Changed_DataTable = (props) => {
//   const {
//     skeletonAvatarColumns,
//     columns,
//     data,
//     loading,
//     onCheckBoxChange,
//     onIndeterminateCheckBoxChange,
//     onPaginationChange,
//     onSelectChange,
//     onSort,
//     pageSizes,
//     selectable,
//     selectBoxStyle,
//     skeletonAvatarProps,
//     pagingData,
//     autoResetSelectedRows,
//     paddingTop,
//     paddingBottom,
//     show_total,
//     backgroundColor,
//     hide_footer,
//     bottom_filter,
//     handlebottom_filterChange,
//     bottom_filter_value,
//     handlebottom_filter_2_Change,
//     bottom_filter_2,
//     selectedFilter,
//     cat_options,
//     handlecat_filterChange,
//     cat_filter_value,
//     religion_options,
//     handlereligion_filterChange,
//     religion_filter_value
//   } = props;

//   const { pageSize, pageIndex, total } = pagingData;

//   const pageSizeOption = useMemo(
//     () =>
//       pageSizes.map((number) => ({ value: number, label: `${number} / page` })),
//     [pageSizes]
//   );

//   const handleCheckBoxChange = (checked, row) => {
//     if (!loading) {
//       onCheckBoxChange?.(checked, row);
//     }
//   };

//   const handleIndeterminateCheckBoxChange = (checked, rows) => {
//     if (!loading) {
//       onIndeterminateCheckBoxChange?.(checked, rows);
//     }
//   };

//   const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page } =
//     useTable(
//       {
//         columns,
//         data,
//         manualPagination: true,
//         manualSortBy: true,
//         autoResetSelectedRows,
//       },
//       useSortBy,
//       usePagination,
//       useRowSelect,
//       (hooks) => {
//         if (selectable) {
//           hooks.visibleColumns.push((columns) => [
//             {
//               id: "selection",
//               Header: (props) => (
//                 <div style={selectBoxStyle}>
//                   <IndeterminateCheckbox
//                     {...props.getToggleAllRowsSelectedProps()}
//                     onIndeterminateCheckBoxChange={(e) =>
//                       handleIndeterminateCheckBoxChange(
//                         e.target.checked,
//                         props.rows
//                       )
//                     }
//                   />
//                 </div>
//               ),
//               Cell: ({ row }) => (
//                 <div style={selectBoxStyle}>
//                   <IndeterminateCheckbox
//                     {...row.getToggleRowSelectedProps()}
//                     onCheckBoxChange={(e) =>
//                       handleCheckBoxChange(e.target.checked, row.original)
//                     }
//                   />
//                 </div>
//               ),
//               sortable: false,
//             },
//             ...columns,
//           ]);
//         }
//       }
//     );

//   const handlePaginationChange = (page) => {
//     if (!loading) {
//       onPaginationChange?.(page);
//     }
//   };

//   const handleSelectChange = (value) => {
//     if (!loading) {
//       onSelectChange?.(Number(value));
//     }
//   };

//   const handleSort = (column) => {
//     if (!loading) {
//       const { id, isSortedDesc, toggleSortBy, clearSortBy } = column;
//       const sortOrder = isSortedDesc ? "desc" : "asc";
//       toggleSortBy(!isSortedDesc);
//       onSort?.({ order: sortOrder, key: id }, { id, clearSortBy });
//     }
//   };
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
//     <div style={{ backgroundColor: "#fff", height: "74vh", overflow: "auto" }}>
//       <Loading loading={loading && data.length !== 0} type="cover">
//         {/* <div style={{ maxHeight: "520px", overflowY: "auto" }}>
//           <table style={{ width: "100%" }}> */}
//         <div className="overflow-x-auto">
//           <table className="w-full table-auto border-collapse whitespace-nowrap">

//             <thead
//               style={{
//                 backgroundColor: "#F9FAFC",
//                 position: "sticky",
//                 top: 0,
//                 zIndex: 1,
//               }}
//             >
//               {headerGroups.map((headerGroup, index) => (
//                 <tr>
//                   {headerGroup.headers.map((column) => (
//                     <th
//                       style={{ paddingTop: "10px", paddingBottom: "10px" }}
//                       className={index === 0 ? "!text-center" : ""}
//                     >
//                       {column.render("Header") &&
//                         (column.sortable ? (
//                           <div
//                             className="cursor-pointer flex items-center gap-1 justify-center"
//                             onClick={() => handleSort(column)}
//                           >
//                             {column.render("Header")}
//                             <span>
//                               <Sorter sort={column.isSortedDesc} />
//                             </span>
//                           </div>
//                         ) : (
//                           <div>{column.render("Header")}</div>
//                         ))}
//                     </th>
//                   ))}
//                 </tr>
//               ))}
//             </thead>
//             {loading && data.length === 0 ? (
//               <TableRowSkeleton
//                 columns={columns.length}
//                 rows={pagingData.pageSize}
//                 avatarInColumns={skeletonAvatarColumns}
//                 avatarProps={skeletonAvatarProps}
//               />
//             ) : (
//               <tbody style={{ backgroundColor: "#fff" }}>
//                 {page.map((row, i) => {
//                   prepareRow(row);
//                   return (
//                     <tr
//                       key={row.id}
//                       // className="hover:bg-[#e5e7eb]"
//                       className="border transition duration-300 ease-in-out hover:bg-gray-100"
//                     >
//                       {row.cells.map((cell) => {
//                         return (
//                           <td
//                             className={`border-b ${cell.row.original.promotion_table?.status === 2 &&
//                               "bg-gray-300"
//                               }`}
//                             style={{
//                               paddingTop: paddingTop || "9px",
//                               paddingBottom: paddingBottom || "9px",
//                             }}
//                           >
//                             {cell.render("Cell")}
//                           </td>
//                         );
//                       })}
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             )}
//           </table>
//         </div>

//         {!hide_footer && (
//           <div
//             className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
//             // style={{
//             //   position: "fixed",
//             //   bottom: "0px",
//             //   right: "16px",
//             //   width: "80.3%",
//             // }}
//             // className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
//             // className="flex items-center justify-between py-3 border-t bg-white"
//             // style={{
//             //   position: "fixed",
//             //   bottom: "0px",
//             //   right: "16px",
//             //   width: "80.3%",
//             // }}
//             style={paginationStyle}
//           >
//             <Pagination
//               pageSize={pageSize}
//               currentPage={pageIndex}
//               total={total}
//               onChange={handlePaginationChange}
//             />

//             <div
//               style={{
//                 minWidth: 130,
//                 display: "flex",
//                 flexDirection: "row",
//                 alignItems: "center",
//                 justifyContent: "center",
//               }}
//             >
//               <div className="p-5">
//                 {show_total && (
//                   <span
//                     style={{
//                       margin: 0,
//                       fontSize: "18px",
//                       color: "#6E7176",
//                       paddingRight: "45px",
//                     }}
//                   >
//                     {"Total (" + show_total + ")"}
//                   </span>
//                 )}
//               </div>
//               {bottom_filter_2 && (
//                 <div className="mx-2">
//                   <Select
//                     size="sm"
//                     menuPlacement="top"
//                     className="w-[130px]"
//                     isSearchable={false}
//                     value={bottom_filter_2.filter(
//                       (option) => option.value == selectedFilter
//                     )}
//                     options={bottom_filter_2}
//                     onChange={handlebottom_filter_2_Change}
//                   />
//                 </div>
//               )}
//               {bottom_filter && (
//                 <div className="mx-2">
//                   <Select
//                     size="sm"
//                     menuPlacement="top"
//                     className="w-[100px]"
//                     isSearchable={false}
//                     value={bottom_filter.filter(
//                       (option) => option.value === bottom_filter_value
//                     )}
//                     options={bottom_filter}
//                     onChange={handlebottom_filterChange}
//                   />
//                 </div>
//               )}
//               {cat_options
//                 && (
//                   <div className="mx-2">
//                     <Select
//                       size="sm"
//                       menuPlacement="top"
//                       className="w-[100px]"
//                       isSearchable={false}
//                       value={cat_options.filter(
//                         (option) => option.value == cat_filter_value
//                       )}
//                       options={cat_options}
//                       onChange={handlecat_filterChange}
//                     />
//                   </div>
//                 )
//               }
//               {religion_options
//                 && (
//                   <div className="mx-2">
//                     <Select
//                       size="sm"
//                       menuPlacement="top"
//                       className="w-[100px]"
//                       isSearchable={false}
//                       value={religion_options.filter(
//                         (option) => option.value == religion_filter_value
//                       )}
//                       options={religion_options}
//                       onChange={handlereligion_filterChange}
//                     />
//                   </div>
//                 )
//               }

//               <Select
//                 size="sm"
//                 menuPlacement="top"
//                 isSearchable={false}
//                 value={pageSizeOption.filter(
//                   (option) => option.value === pageSize
//                 )}
//                 options={pageSizeOption}
//                 onChange={(option) => handleSelectChange(option.value)}
//               />
//             </div>
//           </div>
//         )}
//       </Loading>
//     </div>
//   );
// };

// Changed_DataTable.propTypes = {
//   columns: PropTypes.array,
//   data: PropTypes.array,
//   loading: PropTypes.bool,
//   onCheckBoxChange: PropTypes.func,
//   onIndeterminateCheckBoxChange: PropTypes.func,
//   onPaginationChange: PropTypes.func,
//   onSelectChange: PropTypes.func,
//   onSort: PropTypes.func,
//   pageSizes: PropTypes.arrayOf(PropTypes.number),
//   selectable: PropTypes.bool,
//   skeletonAvatarColumns: PropTypes.arrayOf(PropTypes.number),
//   skeletonAvatarProps: PropTypes.object,
//   pagingData: PropTypes.shape({
//     total: PropTypes.number,
//     pageIndex: PropTypes.number,
//     pageSize: PropTypes.number,
//   }),
//   autoResetSelectedRows: PropTypes.bool,
//   selectBoxStyle: PropTypes.object,
//   paddingTop: PropTypes.string,
//   paddingBottom: PropTypes.string,
// };

// Changed_DataTable.defaultProps = {
//   // pageSizes: [15, 25, 50, 100],
//   pageSizes: [50, 100, 200, 500, 1000, 'All'],

//   pagingData: {
//     total: 0,
//     pageIndex: 1,
//     pageSize: 50,
//   },
//   data: [],
//   columns: [],
//   selectable: false,
//   loading: false,
//   autoResetSelectedRows: true,
//   selectBoxStyle: {},
// };

// export default Changed_DataTable;
















// import React, { forwardRef, useMemo, useRef, useEffect } from "react";
// import PropTypes from "prop-types";
// import { Table, Pagination, Select, Checkbox } from "components/ui";
// import TableRowSkeleton from "./loaders/TableRowSkeleton";
// import Loading from "./Loading";
// import { useTable, usePagination, useSortBy, useRowSelect } from "react-table";
// import { useSelector } from "react-redux";
// import { useMediaQuery } from "@mui/material";
// import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
// const { Tr, Th, Td, THead, TBody, Sorter } = Table;

// const IndeterminateCheckbox = forwardRef((props, ref) => {
//   const {
//     indeterminate,
//     onChange,
//     onCheckBoxChange,
//     onIndeterminateCheckBoxChange,
//     ...rest
//   } = props;

//   const defaultRef = useRef();
//   const resolvedRef = ref || defaultRef;

//   useEffect(() => {
//     resolvedRef.current.indeterminate = indeterminate;
//   }, [resolvedRef, indeterminate]);

//   const handleChange = (e) => {
//     onChange(e);
//     onCheckBoxChange?.(e);
//     onIndeterminateCheckBoxChange?.(e);
//   };

//   return (
//     <Checkbox
//       className="mb-0"
//       ref={resolvedRef}
//       onChange={(_, e) => handleChange(e)}
//       {...rest}
//     />
//   );
// });

// const Changed_DataTable = (props) => {
//   const {
//     skeletonAvatarColumns,
//     columns,
//     data,
//     loading,
//     onCheckBoxChange,
//     onIndeterminateCheckBoxChange,
//     onPaginationChange,
//     onSelectChange,
//     onSort,
//     pageSizes,
//     selectable,
//     selectBoxStyle,
//     skeletonAvatarProps,
//     pagingData,
//     autoResetSelectedRows,
//     paddingTop,
//     paddingBottom,
//     show_total,
//     backgroundColor,
//     hide_footer,
//     bottom_filter,
//     handlebottom_filterChange,
//     bottom_filter_value,
//     handlebottom_filter_2_Change,
//     bottom_filter_2,
//     selectedFilter,
//     cat_options,
//     handlecat_filterChange,
//     cat_filter_value,
//     religion_options,
//     handlereligion_filterChange,
//     religion_filter_value
//   } = props;

//   const { pageSize, pageIndex, total } = pagingData;

//   const pageSizeOption = useMemo(
//     () =>
//       pageSizes.map((number) => ({ value: number, label: `${number} / page` })),
//     [pageSizes]
//   );

//   const handleCheckBoxChange = (checked, row) => {
//     if (!loading) {
//       onCheckBoxChange?.(checked, row);
//     }
//   };

//   const handleIndeterminateCheckBoxChange = (checked, rows) => {
//     if (!loading) {
//       onIndeterminateCheckBoxChange?.(checked, rows);
//     }
//   };

//   const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page } =
//     useTable(
//       {
//         columns,
//         data,
//         manualPagination: true,
//         manualSortBy: true,
//         autoResetSelectedRows,
//       },
//       useSortBy,
//       usePagination,
//       useRowSelect,
//       (hooks) => {
//         if (selectable) {
//           hooks.visibleColumns.push((columns) => [
//             {
//               id: "selection",
//               Header: (props) => (
//                 <div style={selectBoxStyle}>
//                   <IndeterminateCheckbox
//                     {...props.getToggleAllRowsSelectedProps()}
//                     onIndeterminateCheckBoxChange={(e) =>
//                       handleIndeterminateCheckBoxChange(
//                         e.target.checked,
//                         props.rows
//                       )
//                     }
//                   />
//                 </div>
//               ),
//               Cell: ({ row }) => (
//                 <div style={selectBoxStyle}>
//                   <IndeterminateCheckbox
//                     {...row.getToggleRowSelectedProps()}
//                     onCheckBoxChange={(e) =>
//                       handleCheckBoxChange(e.target.checked, row.original)
//                     }
//                   />
//                 </div>
//               ),
//               sortable: false,
//             },
//             ...columns,
//           ]);
//         }
//       }
//     );

//   const handlePaginationChange = (page) => {
//     if (!loading) {
//       onPaginationChange?.(page);
//     }
//   };

//   const handleSelectChange = (value) => {
//     if (!loading) {
//       onSelectChange?.(Number(value));
//     }
//   };

//   const handleSort = (column) => {
//     if (!loading) {
//       const { id, isSortedDesc, toggleSortBy, clearSortBy } = column;
//       const sortOrder = isSortedDesc ? "desc" : "asc";
//       toggleSortBy(!isSortedDesc);
//       onSort?.({ order: sortOrder, key: id }, { id, clearSortBy });
//     }
//   };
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

//   const uiMatches = useMediaQuery("(min-width:1152px)");

//   return (
//     <div style={{ backgroundColor: "#fff", height: "74vh", overflow: "auto" }}>
//       <Loading loading={loading && data.length !== 0} type="cover">
//         {/* <div style={{ maxHeight: "520px", overflowY: "auto" }}>
//           <table style={{ width: "100%" }}> */}
//         <div className="overflow-x-auto">
//           <div className="relative w-full overflow-auto" style={{ maxHeight: "500px" }}>
//             <table className="w-full table-auto border-collapse whitespace-nowrap">
//               <thead
//                 style={{
//                   backgroundColor: "#F9FAFC",
//                   position: "sticky",
//                   top: 0,
//                   zIndex: 1,
//                 }}
//               >
//                 {headerGroups.map((headerGroup, index) => (
//                   <tr key={index}>
//                     {headerGroup.headers.map((column, i) => (
//                       <th
//                         key={i}
//                         style={{ paddingTop: "10px", paddingBottom: "10px" }}
//                         className={`${index === 0 ? "!text-center" : ""} h-[35px] ${!uiMatches ? "text-[13px]" : ""}`}
//                       >
//                         {column.render("Header") &&
//                           (column.sortable ? (
//                             <div
//                               className="cursor-pointer flex items-center gap-1 justify-center"
//                               onClick={() => handleSort(column)}
//                             >
//                               {column.render("Header")}
//                               <span>
//                                 <Sorter sort={column.isSortedDesc} />
//                               </span>
//                             </div>
//                           ) : (
//                             <div>{column.render("Header")}</div>
//                           ))}
//                       </th>
//                     ))}
//                   </tr>
//                 ))}
//               </thead>
//               {loading && data.length === 0 ? (
//                 <TableRowSkeleton
//                   columns={columns.length}
//                   rows={pagingData.pageSize}
//                   avatarInColumns={skeletonAvatarColumns}
//                   avatarProps={skeletonAvatarProps}
//                 />
//               ) : (
//                 <tbody style={{ backgroundColor: "#fff" }}>
//                   {page.map((row, i) => {
//                     prepareRow(row);
//                     return (
//                       <tr
//                         key={row.id}
//                         className={`h-[40px] border transition duration-300 ease-in-out hover:bg-gray-100 ${uiMatches ? "" : "text-[12px]"}`}
//                       >
//                         {row.cells.map((cell, j) => (
//                           <td
//                             key={j}
//                             className={`border-b ${cell.row.original.promotion_table?.status === 2 ? "bg-gray-300" : ""
//                               }`}
//                             style={{
//                               paddingTop: paddingTop || "6px",
//                               paddingBottom: paddingBottom || "6px",
//                             }}
//                           >
//                             {cell.render("Cell")}
//                           </td>
//                         ))}
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               )}
//             </table>
//           </div>

//         </div>

//         {!hide_footer && (
//           <div
//             // className="flex items-center justify-between  border-t bg-white"
//             // style={{
//             //   position: "fixed",
//             //   bottom: "0px",
//             //   right: "16px",
//             //   width: "80.3%",
//             // }}
//             className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
//             // className="flex items-center justify-between py-3 border-t bg-white"
//             // style={{
//             //   position: "fixed",
//             //   bottom: "0px",
//             //   right: "16px",
//             //   width: "80.3%",
//             // }}
//             style={paginationStyle}
//           >
//             <Pagination
//               pageSize={pageSize}
//               currentPage={pageIndex}
//               total={total}
//               onChange={handlePaginationChange}
//             />

//             <div
//               style={{
//                 minWidth: 130,
//                 display: "flex",
//                 flexDirection: "row",
//                 alignItems: "center",
//                 justifyContent: "center",
//               }}
//             >

//               {/* <div className="p-5">
//                 {show_total && (
//                   <span
//                     style={{
//                       margin: 0,
//                       fontSize: "18px",
//                       color: "#6E7176",
//                       paddingRight: "45px",
//                     }}
//                   >
//                     {"Total (" + show_total + ")"}
//                   </span>
//                 )}
//               </div> */}
//               {bottom_filter_2 && (
//                 // <div className="mx-2">
//                 <div className="mr-1">
//                   <Select
//                     size="sm"
//                     menuPlacement="top"
//                     className="w-[130px]"
//                     isSearchable={false}
//                     value={bottom_filter_2.filter(
//                       (option) => option.value == selectedFilter
//                     )}
//                     options={bottom_filter_2}
//                     onChange={handlebottom_filter_2_Change}
//                   />
//                 </div>
//               )}
//               {bottom_filter && (
//                 // <div className="mx-2">
//                 <div className="mr-1">
//                   <Select
//                     size="sm"
//                     menuPlacement="top"
//                     className="w-[100px]"
//                     isSearchable={false}
//                     value={bottom_filter.filter(
//                       (option) => option.value === bottom_filter_value
//                     )}
//                     options={bottom_filter}
//                     onChange={handlebottom_filterChange}
//                   />
//                 </div>
//               )}
//               {cat_options
//                 && (
//                   // <div className="mx-2">
//                   <div className="mr-1">
//                     <Select
//                       size="sm"
//                       menuPlacement="top"
//                       className="w-[80px]"
//                       isSearchable={false}
//                       value={cat_options.filter(
//                         (option) => option.value == cat_filter_value
//                       )}
//                       options={cat_options}
//                       onChange={handlecat_filterChange}
//                     />
//                   </div>
//                 )
//               }
//               {religion_options
//                 && (
//                   // <div className="mx-2">
//                   <div className="mr-1">
//                     <Select
//                       size="sm"
//                       menuPlacement="top"
//                       className="w-[80px]"
//                       isSearchable={false}
//                       value={religion_options.filter(
//                         (option) => option.value == religion_filter_value
//                       )}
//                       options={religion_options}
//                       onChange={handlereligion_filterChange}
//                     />
//                   </div>
//                 )
//               }

//               <Select
//                 size="sm"
//                 menuPlacement="top"
//                 isSearchable={false}
//                 value={pageSizeOption.filter(
//                   (option) => option.value === pageSize
//                 )}
//                 options={pageSizeOption}
//                 onChange={(option) => handleSelectChange(option.value)}
//               />
//             </div>
//           </div>
//         )}
//       </Loading>
//     </div>
//   );
// };

// Changed_DataTable.propTypes = {
//   columns: PropTypes.array,
//   data: PropTypes.array,
//   loading: PropTypes.bool,
//   onCheckBoxChange: PropTypes.func,
//   onIndeterminateCheckBoxChange: PropTypes.func,
//   onPaginationChange: PropTypes.func,
//   onSelectChange: PropTypes.func,
//   onSort: PropTypes.func,
//   pageSizes: PropTypes.arrayOf(PropTypes.number),
//   selectable: PropTypes.bool,
//   skeletonAvatarColumns: PropTypes.arrayOf(PropTypes.number),
//   skeletonAvatarProps: PropTypes.object,
//   pagingData: PropTypes.shape({
//     total: PropTypes.number,
//     pageIndex: PropTypes.number,
//     pageSize: PropTypes.number,
//   }),
//   autoResetSelectedRows: PropTypes.bool,
//   selectBoxStyle: PropTypes.object,
//   paddingTop: PropTypes.string,
//   paddingBottom: PropTypes.string,
// };

// Changed_DataTable.defaultProps = {
//   // pageSizes: [15, 25, 50, 100],
//   pageSizes: [50, 100, 200, 500, 1000, 'All'],

//   pagingData: {
//     total: 0,
//     pageIndex: 1,
//     pageSize: 50,
//   },
//   data: [],
//   columns: [],
//   selectable: false,
//   loading: false,
//   autoResetSelectedRows: true,
//   selectBoxStyle: {},
// };

// export default Changed_DataTable;





import React, { forwardRef, useMemo, useRef, useEffect } from "react";
import PropTypes from "prop-types";
import { Table, Pagination, Select, Checkbox, Spinner } from "components/ui";
import TableRowSkeleton from "./loaders/TableRowSkeleton";
import Loading from "./Loading";
import { useTable, usePagination, useSortBy, useRowSelect } from "react-table";
import { useSelector } from "react-redux";
import { useMediaQuery } from "@mui/material";
import {
  SIDE_NAV_WIDTH,
  SIDE_NAV_COLLAPSED_WIDTH,
} from "constants/theme.constant";
const { Tr, Th, Td, THead, TBody, Sorter } = Table;

const IndeterminateCheckbox = forwardRef((props, ref) => {
  const {
    indeterminate,
    onChange,
    onCheckBoxChange,
    onIndeterminateCheckBoxChange,
    ...rest
  } = props;

  const defaultRef = useRef();
  const resolvedRef = ref || defaultRef;

  useEffect(() => {
    resolvedRef.current.indeterminate = indeterminate;
  }, [resolvedRef, indeterminate]);

  const handleChange = (e) => {
    onChange(e);
    onCheckBoxChange?.(e);
    onIndeterminateCheckBoxChange?.(e);
  };

  return (
    <Checkbox
      className="m-0"
      ref={resolvedRef}
      onChange={(_, e) => handleChange(e)}
      {...rest}
    />
  );
});

const Changed_DataTable = (props) => {
  const {
    skeletonAvatarColumns,
    columns,
    data,
    loading,
    onCheckBoxChange,
    onIndeterminateCheckBoxChange,
    onPaginationChange,
    onSelectChange,
    onSort,
    pageSizes,
    selectable,
    selectBoxStyle,
    skeletonAvatarProps,
    pagingData,
    autoResetSelectedRows,
    paddingTop,
    paddingBottom,
    show_total,
    backgroundColor,
    hide_footer,
    bottom_filter,
    handlebottom_filterChange,
    bottom_filter_value,
    handlebottom_filter_2_Change,
    bottom_filter_2,
    selectedFilter,
    cat_options,
    handlecat_filterChange,
    cat_filter_value,
    religion_options,
    handlereligion_filterChange,
    religion_filter_value,
  } = props;

  const { pageSize, pageIndex, total } = pagingData;
  const pageSizeOption = useMemo(
    () =>
      pageSizes.map((number) => ({ value: number, label: `${number} / page` })),
    [pageSizes]
  );

  const handleCheckBoxChange = (checked, row) => {
    if (!loading) {
      onCheckBoxChange?.(checked, row);
    }
  };

  const handleIndeterminateCheckBoxChange = (checked, rows) => {
    if (!loading) {
      onIndeterminateCheckBoxChange?.(checked, rows);
    }
  };

  const { getTableProps, getTableBodyProps, headerGroups, prepareRow, page } =
    useTable(
      {
        columns,
        data,
        manualPagination: true,
        manualSortBy: true,
        autoResetSelectedRows,
      },
      useSortBy,
      usePagination,
      useRowSelect,
      (hooks) => {
        if (selectable) {
          hooks.visibleColumns.push((columns) => [
            {
              id: "selection",
              Header: (props) => (
                <div style={selectBoxStyle}>
                  <IndeterminateCheckbox
                    {...props.getToggleAllRowsSelectedProps()}
                    onIndeterminateCheckBoxChange={(e) =>
                      handleIndeterminateCheckBoxChange(
                        e.target.checked,
                        props.rows
                      )
                    }
                  />
                </div>
              ),
              Cell: ({ row }) => (
                <div style={selectBoxStyle}>
                  <IndeterminateCheckbox
                    {...row.getToggleRowSelectedProps()}
                    onCheckBoxChange={(e) =>
                      handleCheckBoxChange(e.target.checked, row.original)
                    }
                  />
                </div>
              ),
              sortable: false,
              width: "3%",
            },
            ...columns,
          ]);
        }
      }
    );

  const handlePaginationChange = (page) => {
    if (!loading) {
      onPaginationChange?.(page);
    }
  };

  const handleSelectChange = (value) => {
    if (!loading) {
      onSelectChange?.(Number(value));
    }
  };

  const handleSort = (column) => {
    if (!loading) {
      const { id, isSortedDesc, toggleSortBy, clearSortBy } = column;
      const sortOrder = isSortedDesc ? "desc" : "asc";
      toggleSortBy(!isSortedDesc);
      onSort?.({ order: sortOrder, key: id }, { id, clearSortBy });
    }
  };
  const sideNavCollapse = useSelector(
    (state) => state.theme.layout.sideNavCollapse
  );
  const isSmallScreen = useMediaQuery("(max-width:1024px)");

  const paginationRightOffset = sideNavCollapse
    ? SIDE_NAV_COLLAPSED_WIDTH
    : SIDE_NAV_WIDTH;
  const paginationStyle = isSmallScreen
    ? {
      position: "fixed", // Make it stick to bottom
      bottom: "0px",
      left: "0px",
      width: "100%",
      backgroundColor: "#F9FAFC",
      borderTop: "1px solid #e5e7eb", // optional border like large screens
      padding: "12px 16px",
    }
    : {
      position: "fixed",
      bottom: "0px",
      right: "0px",
      width: `calc(100% - ${paginationRightOffset}px)`,
      transition: "width 0.3s ease",
      backgroundColor: "#F9FAFC",
      borderTop: "1px solid #e5e7eb",
      padding: "12px 16px",
    };

  const uiMatches = useMediaQuery("(min-width:1152px)");

  return (
    <div style={{ backgroundColor: "#fff" }}>

      <div
        className="relative w-full"
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            tableLayout: "fixed",
          }}
        >
          <thead
            style={{
              display: "table",
              width: "100%",
              borderCollapse: "collapse",
              tableLayout: "fixed",
              backgroundColor: "#F9FAFC",
            }}
          >
            {headerGroups.map((headerGroup, index) => (
              <tr key={index} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column, i) => (
                  <th
                    key={i}
                    style={{
                      paddingTop: "10px",
                      paddingBottom: "10px",
                      width: column.width,
                      backgroundColor: column.bgColor,
                      padding: column.padding,
                      margin: column.margin,
                      textAlign: column.textAlign,
                    }}
                    {...column.getHeaderProps()}
                    className={`${index === 0 ? "!text-center" : ""
                      } h-[35px] ${!uiMatches ? "text-[13px]" : ""}`}
                  >
                    {column.render("Header") &&
                      (column.sortable ? (
                        <div
                          className="cursor-pointer flex items-center gap-1 justify-center"
                          onClick={() => handleSort(column)}
                        >
                          {column.render("Header")}
                          <span>
                            <Sorter sort={column.isSortedDesc} />
                          </span>
                        </div>
                      ) : (
                        <div>{column.render("Header")}</div>
                      ))}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <div style={{ position: "relative" }}>
            <tbody
              style={{
                backgroundColor: "#fff",
                display: "block",
                height: "calc(100dvh - 168px - 65px)",
                overflowY: "auto",
                width: "100%",
              }}
            >
              {page.map((row) => {
                prepareRow(row);
                return (
                  <tr
                    key={row.id}
                    className={`h-[40px] border transition duration-300 ease-in-out hover:bg-gray-100 ${uiMatches ? "" : "text-[12px]"}`}
                    style={{
                      display: "table",
                      width: "100%",
                      tableLayout: "fixed",
                    }}
                  >
                    {row.cells.map((cell, j) => (
                      <td
                        key={j}
                        className={`border-b ${cell.row.original.promotion_table?.status === 2 ? "bg-gray-300" : ""}`}
                        style={{
                          paddingTop: paddingTop || "6px",
                          paddingBottom: paddingBottom || "6px",
                          width: cell.column.width,
                          backgroundColor: cell.column.bgColor,
                          padding: cell.column.padding,
                          margin: cell.column.margin,
                          textAlign: cell.column.textAlign,
                        }}
                        {...cell.getCellProps()}
                      >
                        {cell.render("Cell")}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>

            {loading && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  height: "100%",
                  width: "100%",
                  backgroundColor: "rgba(255, 255, 255, 0.4)", // transparent-ish overlay
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  zIndex: 10,
                  pointerEvents: "none", // So user can scroll underneath
                }}
              >
                <Spinner size={"3.2rem"} />
              </div>
            )}
          </div>



        </table>
      </div>

      {!hide_footer && (
        <div
          className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"

          style={paginationStyle}
        >
          <Pagination
            pageSize={pageSize}
            currentPage={pageIndex}
            total={total}
            onChange={handlePaginationChange}
          />

          <div
            style={{
              minWidth: 130,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div className="p-5">
              {show_total && (
                <span
                  style={{
                    margin: 0,
                    fontSize: "18px",
                    color: "#6E7176",
                    paddingRight: "45px",
                  }}
                >
                  {"Total (" + show_total + ")"}
                </span>
              )}
            </div>
            {bottom_filter_2 && (
              <div
                // className="mx-2"
                className="mr-1"
              >
                <Select
                  size="sm"
                  menuPlacement="top"
                  className="w-[130px]"
                  isSearchable={false}
                  value={bottom_filter_2.filter(
                    (option) => option.value == selectedFilter
                  )}
                  options={bottom_filter_2}
                  onChange={handlebottom_filter_2_Change}
                />
              </div>
            )}
            {bottom_filter && (
              <div
                // className="mx-2"
                className="mr-1"
              >
                <Select
                  size="sm"
                  menuPlacement="top"
                  className="w-[100px]"
                  isSearchable={false}
                  value={bottom_filter.filter(
                    (option) => option.value === bottom_filter_value
                  )}
                  options={bottom_filter}
                  onChange={handlebottom_filterChange}
                />
              </div>
            )}
            {cat_options && (
              <div
                // className="mx-2"
                className="mr-1"
              >
                <Select
                  size="sm"
                  menuPlacement="top"
                  className="w-[80px]"
                  isSearchable={false}
                  value={cat_options.filter(
                    (option) => option.value == cat_filter_value
                  )}
                  options={cat_options}
                  onChange={handlecat_filterChange}
                />
              </div>
            )}
            {religion_options && (
              <div
                // className="mx-2"
                className="mr-1"
              >
                <Select
                  size="sm"
                  menuPlacement="top"
                  className="w-[80px]"
                  isSearchable={false}
                  value={religion_options.filter(
                    (option) => option.value == religion_filter_value
                  )}
                  options={religion_options}
                  onChange={handlereligion_filterChange}
                />
              </div>
            )}

            <Select
              size="sm"
              menuPlacement="top"
              isSearchable={false}
              value={pageSizeOption.filter(
                (option) => option.value === pageSize
              )}
              options={pageSizeOption}
              onChange={(option) => handleSelectChange(option.value)}
            />
          </div>
        </div>
      )}

    </div>
  );
};

Changed_DataTable.propTypes = {
  columns: PropTypes.array,
  data: PropTypes.array,
  loading: PropTypes.bool,
  onCheckBoxChange: PropTypes.func,
  onIndeterminateCheckBoxChange: PropTypes.func,
  onPaginationChange: PropTypes.func,
  onSelectChange: PropTypes.func,
  onSort: PropTypes.func,
  pageSizes: PropTypes.arrayOf(PropTypes.number),
  selectable: PropTypes.bool,
  skeletonAvatarColumns: PropTypes.arrayOf(PropTypes.number),
  skeletonAvatarProps: PropTypes.object,
  pagingData: PropTypes.shape({
    total: PropTypes.number,
    pageIndex: PropTypes.number,
    pageSize: PropTypes.number,
  }),
  autoResetSelectedRows: PropTypes.bool,
  selectBoxStyle: PropTypes.object,
  paddingTop: PropTypes.string,
  paddingBottom: PropTypes.string,
};

Changed_DataTable.defaultProps = {
  // pageSizes: [15, 25, 50, 100],
  pageSizes: [50, 100, 200, 500, 1000, "All"],

  pagingData: {
    total: 0,
    pageIndex: 1,
    pageSize: 50,
  },
  data: [],
  columns: [],
  selectable: false,
  loading: false,
  autoResetSelectedRows: true,
  selectBoxStyle: {},
};

export default Changed_DataTable;