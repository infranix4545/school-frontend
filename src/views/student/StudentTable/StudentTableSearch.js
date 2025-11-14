// // import React, { useEffect, useMemo, useRef, useState } from "react";
// // import { Dialog, Input, Select, Tooltip } from "components/ui";
// // import { HiOutlineFilter, HiOutlineSearch } from "react-icons/hi";
// // import { useDispatch, useSelector } from "react-redux";
// // import { getOrders, setTableData } from "./store/dataSlice";
// // import debounce from "lodash/debounce";
// // import cloneDeep from "lodash/cloneDeep";
// // import useMediaQuery from "@mui/material/useMediaQuery";
// // import { borderColors } from "utilities/color";
// // import { motion } from "framer-motion";
// // import Filters from "./Filters";
// // import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
// // import DDL from "utilities/DDL";

// // const StudentTableSearch = ({
// //   classes,
// //   setclasses,
// //   setdate_range,
// //   settext,
// //   setclass_id,
// //   date_range,
// //   text,
// //   class_id,
// // }) => {
// //   // const matches = useMediaQuery("(min-width:1023px)");
// //   const matches = useMediaQuery("(min-width:1220px)");

// //   const dispatch = useDispatch();

// //   const searchInput = useRef();

// //   const onEdit = (e) => {
// //     // debounceFn(e.target.value)
// //   };

// //   const [dialogIsOpen, setIsOpen] = useState(false);

// //   const openDialog = () => {
// //     settext("");
// //     setdate_range([]);
// //     setclass_id("");
// //     setclasses([]);
// //     if (dialogIsOpen) {
// //       setIsOpen(false);
// //     } else {
// //       setIsOpen(true);
// //     }
// //   };

// //   const onDialogClose = (e) => {
// //     console.log("onDialogClose", e);
// //     setIsOpen(false);
// //   };

// //   const onDialogOk = (e) => {
// //     console.log("onDialogOk", e);
// //     setIsOpen(false);
// //   };

// //   const class_data = useSelector((state) => state.base.class_data.classes);
// //   // console.log(class_data);

// //   const class_options = class_data.map((item) => {
// //     return {
// //       label: item.class,
// //       value: item.id,
// //     };
// //   });

// //   const [windowWidth, setWindowWidth] = useState(window.innerWidth);
// //   useEffect(() => {
// //     function handleResize() {
// //       setWindowWidth(window.innerWidth);
// //     }

// //     window.addEventListener("resize", handleResize);

// //     return () => {
// //       window.removeEventListener("resize", handleResize);
// //     };
// //   }, []);

// //   const { pageIndex, pageSize, sort, query, total, val } = useSelector(
// //     (state) => state.studentList.data.tableData
// //   );
// //   const it_data = useSelector((state) => state.studentList);

// //   const tableData = useMemo(
// //     () => ({ pageIndex, pageSize, sort, query, total, val }),
// //     [pageIndex, pageSize, sort, query, total]
// //   );
// //   const onPaginationChange = (page) => {
// //     const newTableData = cloneDeep(tableData);
// //     newTableData.pageIndex = page;
// //     dispatch(setTableData(newTableData));
// //   };
// //   const options = [
// //     { value: "-1", label: "All" },
// //     { value: "0", label: "General" },
// //     { value: "1", label: "Management" },
// //     { value: "2", label: "RTE" },
// //     { value: "4", label: "New Admissions" },
// //     { value: "3", label: "Inactive" },
// //   ];
// //   const onSelection = (e) => {
// //     const newTableData = cloneDeep(tableData);
// //     newTableData.val = e.value;
// //     newTableData.pageIndex = 1;
// //     dispatch(setTableData(newTableData));
// //   };
// //   return (
// //     <div className="flex items-center h-[45px]">
// //       {/* {matches && (
// //         <motion.div
// //           className="w-full mr-2 flex items-center justify-end"
// //           animate={{
// //             width: dialogIsOpen ? windowWidth - 700 : "0px",
// //             visibility: dialogIsOpen ? "visible" : "hidden",
// //           }}
// //         >
// //           {
// //             <DatePickerRange
// //               className="w-44"
// //               size="sm"
// //               placeholder="Select DOA range"
// //               onChange={(e) => {
// //                 setdate_range(e);
// //                 onPaginationChange(1);
// //               }}
// //             />
// //           }

// //           <DDL
// //             className={"mx-2 w-[150px]"}
// //             selected_arr={classes}
// //             defaultTitle={"Select Class"}
// //             options={class_options}
// //             title={class_options
// //               .filter((li) => {
// //                 return classes.includes(li.value);
// //               })
// //               .map((li) => {
// //                 return li.label;
// //               })
// //               .toString()}
// //             title_maxLength={20}
// //             checkall={(el, labels) => {
// //               setclasses(el);
// //               onPaginationChange(1);
// //             }}
// //             select_item={(el, status) => {
// //               setclasses([...classes, el.value]);
// //               onPaginationChange(1);
// //             }}
// //             remove_item={(el, status) => {
// //               // setclasses([...classes, el.value]);
// //               onPaginationChange(1);
// //               setclasses(
// //                 classes.filter((li) => {
// //                   return li != el.value;
// //                 })
// //               );
// //             }}
// //           />
// //           <Input
// //             size="sm"
// //             className="w-[160px]"
// //             placeholder="Search here..."
// //             value={text}
// //             onChange={(e) => {
// //               settext(e.target.value);
// //               onPaginationChange(1);
// //             }}
// //           />
// //           <Select
// //             placeholder="Please Select"
// //             className="w-[155px] mx-2"
// //             size="sm"
// //             value={options.filter((item) => {
// //               return item?.value == val;
// //             })}
// //             options={options}
// //             onChange={onSelection}
// //           ></Select>
// //         </motion.div>
// //       )} */}
// //       {matches && (
// //         <motion.div
// //           className="w-full mr-2 flex items-center justify-end"
// //           animate={{
// //             width: dialogIsOpen ? windowWidth - 700 : "0px",
// //             visibility: dialogIsOpen ? "visible" : "hidden",
// //           }}
// //         >
// //           {
// //             <DatePickerRange
// //               className="w-44"
// //               size="sm"
// //               placeholder="Select DOA range"
// //               onChange={(e) => {
// //                 setdate_range(e);
// //                 onPaginationChange(1);
// //               }}
// //             />
// //           }
// //           {/*<Select size="sm" placeholder="Select Class.." className="mx-3 w-44"
// // 						options={class_options}
// // 						value={class_id && class_options.filter((el) => { return el.value == class_id })[0]}
// // 						onChange={(e) => {
// // 							setclass_id(e.value)
// // 						}}
// // 					/>*/}
// //           <DDL
// //             className={"mx-2 w-[150px]"}
// //             selected_arr={classes}
// //             defaultTitle={"Select Class"}
// //             options={class_options}
// //             title={class_options
// //               .filter((li) => {
// //                 return classes.includes(li.value);
// //               })
// //               .map((li) => {
// //                 return li.label;
// //               })
// //               .toString()}
// //             title_maxLength={20}
// //             checkall={(el, labels) => {
// //               setclasses(el);
// //               onPaginationChange(1);
// //             }}
// //             select_item={(el, status) => {
// //               setclasses([...classes, el.value]);
// //               onPaginationChange(1);
// //             }}
// //             remove_item={(el, status) => {
// //               // setclasses([...classes, el.value]);
// //               onPaginationChange(1);
// //               setclasses(
// //                 classes.filter((li) => {
// //                   return li != el.value;
// //                 })
// //               );
// //             }}
// //           />
// //           <Input
// //             size="sm"
// //             className="w-[160px]"
// //             placeholder="Search here..."
// //             value={text}
// //             onChange={(e) => {
// //               settext(e.target.value);
// //               onPaginationChange(1);
// //             }}
// //           />
// //           <Select
// //             placeholder="Please Select"
// //             className="w-[155px] mx-2"
// //             size="sm"
// //             value={options.filter((item) => {
// //               return item?.value == val;
// //             })}
// //             options={options}
// //             onChange={onSelection}
// //           ></Select>
// //         </motion.div>
// //       )}
// //       <div
// //         style={{
// //           padding: "5px 5px 0px 5px",
// //           borderRadius: "8px",
// //           border: "1px solid " + borderColors.gray,
// //           cursor: "pointer",
// //         }}
// //         onClick={openDialog}
// //       >
// //         <Tooltip title={"Filter"}>
// //           <HiOutlineFilter size={24} />
// //         </Tooltip>
// //       </div>
// //       {!matches && (
// //         <Dialog
// //           isOpen={dialogIsOpen}
// //           onClose={onDialogClose}
// //           onRequestClose={onDialogClose}
// //           width={660}
// //         >
// //           <h4 className="mb-4">Filters</h4>
// //           <Filters />
// //         </Dialog>
// //       )}
// //       {/*<Input
// // 			ref={searchInput}
// // 			className="lg:w-52"
// // 			size="sm"
// // 			placeholder="Search"
// // 			prefix={<HiOutlineSearch className="text-lg" />}
// // 			// onChange={onEdit}
// // 		/>
// // 		<div className="flex pl-4">
// // 		<Input
// // 			ref={searchInput}
// // 			type="date"
// // 			className="w-36"
// // 			size="sm"
// // 			placeholder="Search"

// // 			prefix={<HiOutlineSearch className="text-lg" />}
// // 		/>&nbsp;&nbsp;
// // 		<Input
// // 		ref={searchInput}
// // 		type="date"
// // 		className="w-36"
// // 		size="sm"
// // 		placeholder="Search"
// // 		prefix={<HiOutlineSearch className="text-lg" />}
// // 	/>
// // 		</div>*/}
// //     </div>
// //   );
// // };

// // export default StudentTableSearch;



// import React, { useEffect, useRef, useState } from 'react'
// import { Dialog, Input, Select } from 'components/ui'
// import { HiOutlineFilter, HiOutlineSearch } from 'react-icons/hi'
// import { useDispatch, useSelector } from 'react-redux'
// import { getOrders, setTableData } from './store/dataSlice'
// import debounce from 'lodash/debounce'
// import cloneDeep from 'lodash/cloneDeep'
// import useMediaQuery from '@mui/material/useMediaQuery';
// import { borderColors } from 'utilities/color'
// import { motion } from "framer-motion";
// import Filters from './Filters'
// import DatePickerRange from 'components/ui/DatePicker/DatePickerRange'

// const StudentTableSearch = ({ setdate_range, settext, setclass_id, date_range, text, class_id }) => {
// 	const matches = useMediaQuery('(min-width:1240px)');

// 	// const dispatch = useDispatch()

// 	const searchInput = useRef()




// 	const onEdit = (e) => {
// 		// debounceFn(e.target.value)
// 	}

// 	const [dialogIsOpen, setIsOpen] = useState(false)

// 	const openDialog = () => {
// 		if (dialogIsOpen) {
// 			setIsOpen(false);
// 		}
// 		else {
// 			settext('');
// 			setdate_range([]);
// 			setclass_id('');
// 			setIsOpen(true)
// 		}
// 	}

// 	const onDialogClose = (e) => {
// 		console.log('onDialogClose', e)
// 		setIsOpen(false)
// 	}

// 	const onDialogOk = (e) => {
// 		console.log('onDialogOk', e)
// 		setIsOpen(false)
// 	}

// 	const [windowWidth, setWindowWidth] = useState(window.innerWidth);

// 	const class_data = useSelector((state) => state.base.class_data.classes)
// 	// console.log(class_data);

// 	const class_options = class_data.map((item) => {
// 		return {
// 			label: item.class,
// 			value: item.id
// 		}
// 	})

// 	const status_options = [
// 		{
// 			label: 'All',
// 			value: ''
// 		}, ,
// 		{
// 			label: 'Pending',
// 			value: '0'
// 		},
// 		{
// 			label: 'Accepted',
// 			value: '1'
// 		},
// 		{
// 			label: 'Rejected',
// 			value: '2'
// 		}
// 	]

// 	useEffect(() => {

// 		function handleResize() {
// 			setWindowWidth(window.innerWidth);
// 		}

// 		window.addEventListener('resize', handleResize);

// 		return () => {
// 			window.removeEventListener('resize', handleResize);
// 		};
// 	}, []);


// 	return (
// 		<div className='flex items-center' style={{height:"40px"}}>
// 			{
// 				matches && <motion.div className='w-full mr-2 flex items-center justify-end'
// 					animate={{
// 						width: dialogIsOpen ? windowWidth - 700 : "0px",
// 						visibility: dialogIsOpen ? "visible" : 'hidden'
// 					}}
// 				>
// 					{
// 						<DatePickerRange
// 							className="w-44" size="sm"
// 							placeholder="Select dates range"
// 							onChange={(e) => {
// 								setdate_range(e)
// 							}}
// 						/>
// 					}
// 					<Select size="sm" placeholder="Select Class.." className="mx-3 w-44"
// 						options={status_options}
// 						value={status_options.filter((el) => { return el.value == class_id })[0]}
// 						onChange={(e) => {
// 							setclass_id(e.value)
// 						}}
// 					/>
// 					<Input size="sm" className="w-1/4" placeholder="Search here..."
// 						value={text}
// 						onChange={(e) => {
// 							settext(e.target.value)
// 						}}
// 					/>
// 				</motion.div>
// 			}
// 			<div style={{ padding: "5px", borderRadius: "8px", border: "1px solid " + borderColors.gray, cursor: "pointer" }}
// 				onClick={openDialog}>
// 				<HiOutlineFilter size={24} />
// 			</div>
// 			{
// 				!matches &&
// 				<Dialog
// 					isOpen={dialogIsOpen}
// 					onClose={onDialogClose}
// 					onRequestClose={onDialogClose}
// 					width={660}>
// 					<h4 className="mb-4">Filters</h4>
// 					<Filters />
// 				</Dialog>
// 			}
// 			{/*<Input
// 			ref={searchInput}
// 			className="lg:w-52"
// 			size="sm"
// 			placeholder="Search"
// 			prefix={<HiOutlineSearch className="text-lg" />}
// 			// onChange={onEdit}
// 		/>
// 		<div className="flex pl-4">
// 		<Input
// 			ref={searchInput}
// 			type="date"
// 			className="w-36"
// 			size="sm"
// 			placeholder="Search"

// 			prefix={<HiOutlineSearch className="text-lg" />}
// 		/>&nbsp;&nbsp;
// 		<Input
// 		ref={searchInput}
// 		type="date"
// 		className="w-36"
// 		size="sm"
// 		placeholder="Search"
// 		prefix={<HiOutlineSearch className="text-lg" />}
// 	/>
// 		</div>*/}
// 		</div>
// 	)
// }

// export default StudentTableSearch


import React, { useEffect, useMemo, useRef, useState } from "react";
import { Dialog, Input, Select, Tooltip } from "components/ui";
import { HiOutlineFilter, HiOutlineSearch } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { setTableData } from "./store/dataSlice";
import cloneDeep from "lodash/cloneDeep";
import useMediaQuery from "@mui/material/useMediaQuery";
import { borderColors } from "utilities/color";
import { motion } from "framer-motion";
import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
import DDL from "utilities/DDL";
const StudentTableSearch = ({
	classes,
	setclasses,
	setdate_range,
	settext,
	setclass_id,
	date_range,
	text,
	class_id,
}) => {
	const matches = useMediaQuery("(min-width:1220px)");
	const dispatch = useDispatch();
	const searchInput = useRef();
	const onEdit = (e) => {
		// debounceFn(e.target.value)
	};
	const [dialogIsOpen, setIsOpen] = useState(false);
	const openDialog = () => {
		// settext("");
		// setdate_range([]);
		// setclass_id("");
		// setclasses([]);
		if (dialogIsOpen) {
			setIsOpen(false);
		} else {
			setIsOpen(true);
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
	const class_data = useSelector((state) => state.base.class_data.classes);
	// console.log(class_data);
	const class_options = class_data.map((item) => {
		return {
			label: item.class,
			value: item.id,
		};
	});
	const [windowWidth, setWindowWidth] = useState(window.innerWidth);
	useEffect(() => {
		function handleResize() {
			setWindowWidth(window.innerWidth);
		}
		window.addEventListener("resize", handleResize);
		return () => {
			window.removeEventListener("resize", handleResize);
		};
	}, []);
	const { pageIndex, pageSize, sort, query, total, val } = useSelector(
		(state) => state.studentList.data.tableData
	);
	const it_data = useSelector((state) => state.studentList);
	const tableData = useMemo(
		() => ({ pageIndex, pageSize, sort, query, total, val }),
		[pageIndex, pageSize, sort, query, total]
	);
	const onPaginationChange = (page) => {
		const newTableData = cloneDeep(tableData);
		newTableData.pageIndex = page;
		dispatch(setTableData(newTableData));
	};
	const options = [
		{ value: "-1", label: "All" },
		{ value: "0", label: "General" },
		{ value: "1", label: "Management" },
		{ value: "2", label: "RTE" },
		{ value: "4", label: "New Admissions" },
		{ value: "3", label: "Inactive" },
	];
	const onSelection = (e) => {
		const newTableData = cloneDeep(tableData);
		newTableData.val = e.value;
		newTableData.pageIndex = 1;
		dispatch(setTableData(newTableData));
	};
	const sessionYear = "2024-25";
	const startYear = parseInt(sessionYear.split("-")[0]);

	return (
		<div className="flex items-center h-[45px]">
			{matches && (
				<motion.div
					className="w-full mr-2 flex items-center justify-end"
					animate={{
						// width: dialogIsOpen ? windowWidth - 700 : "0px",
						visibility: dialogIsOpen ? "visible" : "hidden",
					}}
				>
					{
						<DatePickerRange
							className="w-44"
							size="sm"
							openToDate={new Date(startYear, 3, 1)} // April 2024
							placeholder="Select DOA range"
							onChange={(e) => {
								setdate_range(e);
								onPaginationChange(1);
							}}
						/>
					}
					{/*<Select size="sm" placeholder="Select Class.." className="mx-3 w-44"
            options={class_options}
            value={class_id && class_options.filter((el) => { return el.value == class_id })[0]}
            onChange={(e) => {
              setclass_id(e.value)
            }}
          />*/}
					<DDL
						className={"mx-2 w-[150px]"}
						selected_arr={classes}
						defaultTitle={"Select Class"}
						options={class_options}
						title={class_options
							.filter((li) => {
								return classes.includes(li.value);
							})
							.map((li) => {
								return li.label;
							})
							.toString()}
						title_maxLength={10}
						checkall={(el, labels) => {
							setclasses(el);
							onPaginationChange(1);
						}}
						select_item={(el, status) => {
							setclasses([...classes, el.value]);
							onPaginationChange(1);
						}}
						remove_item={(el, status) => {
							// setclasses([...classes, el.value]);
							onPaginationChange(1);
							setclasses(
								classes.filter((li) => {
									return li != el.value;
								})
							);
						}}
					/>
					<Input
						size="sm"
						className="w-[160px]"
						placeholder="Search here..."
						value={text}
						onChange={(e) => {
							settext(e.target.value);
							onPaginationChange(1);
						}}
					/>
					<Select
						placeholder="Please Select"
						className="w-[155px] mx-2"
						size="sm"
						value={options.filter((item) => {
							return item?.value == val;
						})}
						options={options}
						onChange={onSelection}
					></Select>
				</motion.div>
			)}
			<div
				style={{
					padding: "5px 5px 0px 5px",
					borderRadius: "8px",
					border: "1px solid " + borderColors.gray,
					cursor: "pointer",
				}}
				onClick={openDialog}
			>
				<Tooltip title={"Filter"}>
					<HiOutlineFilter size={24} />
				</Tooltip>
			</div>
			{!matches && (
				<Dialog
					isOpen={dialogIsOpen}
					onClose={onDialogClose}
					onRequestClose={onDialogClose}
					width={660}
				>
					<h4 className="mb-4">Filters</h4>
					<div className="grid grid-cols-2 gap-3">
						{/* Date Picker */}
						<DatePickerRange
							className="w-full"
							size="sm"
							placeholder="Select DOA range"
							onChange={(e) => {
								setdate_range(e);
								onPaginationChange(1);
							}}
						/>

						{/* Multi-Select Dropdown for Classes */}
						<DDL
							className="w-full"
							selected_arr={classes}
							defaultTitle="Select Class"
							options={class_options}
							title={class_options
								.filter((li) => classes.includes(li.value))
								.map((li) => li.label)
								.toString()}
							title_maxLength={20}
							checkall={(el) => {
								setclasses(el);
								onPaginationChange(1);
							}}
							select_item={(el) => {
								setclasses([...classes, el.value]);
								onPaginationChange(1);
							}}
							remove_item={(el) => {
								setclasses(classes.filter((li) => li !== el.value));
								onPaginationChange(1);
							}}
						/>

						{/* Search Input */}
						<Input
							size="sm"
							className="w-full"
							placeholder="Search here..."
							value={text}
							onChange={(e) => {
								settext(e.target.value);
								onPaginationChange(1);
							}}
						/>

						{/* Simple Dropdown */}
						<Select
							placeholder="Please Select"
							className="w-full"
							size="sm"
							value={options.find((item) => item?.value === val)}
							options={options}
							onChange={onSelection}
						/>
					</div>
				</Dialog>

			)}
			{/*<Input
      ref={searchInput}
      className="lg:w-52"
      size="sm"
      placeholder="Search"
      prefix={<HiOutlineSearch className="text-lg" />}
      // onChange={onEdit}
    />
    <div className="flex pl-4">
    <Input
      ref={searchInput}
      type="date"
      className="w-36"
      size="sm"
      placeholder="Search"
      prefix={<HiOutlineSearch className="text-lg" />}
    />&nbsp;&nbsp;
    <Input
    ref={searchInput}
    type="date"
    className="w-36"
    size="sm"
    placeholder="Search"
    prefix={<HiOutlineSearch className="text-lg" />}
  />
    </div>*/}
		</div>
	);
};
export default StudentTableSearch;
