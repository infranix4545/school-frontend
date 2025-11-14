// import React, { useEffect, useRef, useState } from "react";
// import { Checkbox, Dialog, Input, Select, Tooltip } from "components/ui";
// import { HiOutlineFilter, HiOutlineSearch } from "react-icons/hi";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   getOrders,
//   setTableData,
//   setcheckBoxList,
//   setdesgi_filter,
// } from "./store/dataSlice";
// import debounce from "lodash/debounce";
// import cloneDeep from "lodash/cloneDeep";
// import useMediaQuery from "@mui/material/useMediaQuery";
// import { borderColors } from "utilities/color";
// import { motion } from "framer-motion";
// import Filters from "./Filters";
// import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
// import { get_desg_api } from "services/SchoolService";
// import { getKeyData } from "constants/app.constant";

// const StudentTableSearch = ({
//   setdate_range,
//   settext,
//   setclass_id,
//   date_range,
//   text,
//   class_id,
// }) => {
//   const matches = useMediaQuery("(min-width:1023px)");

//   // const dispatch = useDispatch()

//   const searchInput = useRef();

//   const onEdit = (e) => {
//     // debounceFn(e.target.value)
//   };

//   const [dialogIsOpen, setIsOpen] = useState(false);

//   const openDialog = () => {
//     if (dialogIsOpen) {
//       setIsOpen(false);
//     } else {
//       // settext("");
//       // setdate_range([]);
//       // setclass_id("");
//       setIsOpen(true);
//     }
//   };

//   const onDialogClose = (e) => {
//     console.log("onDialogClose", e);
//     setIsOpen(false);
//   };

//   const onDialogOk = (e) => {
//     console.log("onDialogOk", e);
//     setIsOpen(false);
//   };

//   const [windowWidth, setWindowWidth] = useState(window.innerWidth);
//   const class_data = useSelector((state) => state.base.class_data.classes);

//   const checkBoxLists = useSelector(
//     (state) => state.staffList.data.checkBoxLists
//   );
//   const desgi_filter = useSelector(
//     (state) => state.staffList.data.desgi_filter
//   );
//   // console.log(desgi_filter);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });

//   useEffect(() => {
//     function handleResize() {
//       setWindowWidth(window.innerWidth);
//     }

//     window.addEventListener("resize", handleResize);

//     return () => {
//       window.removeEventListener("resize", handleResize);
//     };
//   }, []);

//   const dispatch = useDispatch();
//   const colourOptions = [
//     { value: "0", label: "All" },
//     { value: "1", label: "Teaching" },
//     { value: "2", label: "Non-Teaching" },
//   ];
//   const handleChange = (newValue, actionMeta) => {
//     dispatch(setcheckBoxList(newValue?.value));
//     dispatch(setdesgi_filter(0));
//   };
//   const [designation, setdesgination] = useState([]);
//   const get_desgination = () => {
//     const param = {
//       desig_type: [1, 2, 3],
//     };
//     get_desg_api(param)
//       .then((res) => {
//         const formatted_data = res.data.map((item) => {
//           return {
//             label: item?.designation?.toLocaleUpperCase(),
//             value: item?.id,
//           };
//         });
//         setdesgination(res?.data);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };
//   // useEffect(() => {
//   //   if (designation?.length == 0)
//   //     get_desgination();
//   // }, []);
//   const handleChange2 = (newValue, actionMeta) => {
//     dispatch(setdesgi_filter(newValue?.value));
//   };

//   const filter_desig =
//     getKeyData("dg")
//       .filter((item) => item?.desig_type == checkBoxLists) // Return true or false for filtering
//       .map((item) => {
//         return {
//           label: item?.designation?.toLocaleUpperCase(),
//           value: item?.id,
//         };
//       }) || [];
//   return (
//     <div className="flex items-center  h-[54px]">
//       {matches && (
//         <motion.div
//           className="w-full mr-2 flex items-center justify-end"
//           animate={{
//             width: dialogIsOpen ? windowWidth - 700 : "0px",
//             visibility: dialogIsOpen ? "visible" : "hidden",
//           }}
//         >
//           {/* <Checkbox.Group value={[1,2]} onChange={onCheckboxChange}>
//             <Checkbox value="1">Teaching</Checkbox>
//             <Checkbox value="2">Non-Teaching</Checkbox>
//           </Checkbox.Group> */}

//           <Select
//             size="sm"
//             placeholder="Please Select"
//             className="mr-2 w-[150px]"
//             options={colourOptions}
//             value={
//               colourOptions.filter((el) => {
//                 return el.value == checkBoxLists;
//               })[0]
//             }
//             onChange={handleChange}
//           ></Select>
//           {checkBoxLists != 0 && (
//             <Select
//               size="sm"
//               placeholder="Please Select"
//               className="mr-2 w-[150px]"
//               options={filter_desig}
//               onChange={handleChange2}
//             ></Select>
//           )}
//           <Input
//             size="sm"
//             className="w-[180px] mr-2"
//             placeholder="Search here..."
//             value={text}
//             onChange={(e) => {
//               settext(e.target.value);
//             }}
//           />
//           {
//             <DatePickerRange
//               className="w-44"
//               size="sm"
//               placeholder="Filter by DOJ"
//               onChange={(e) => {
//                 console.log(e);
//                 setdate_range(e);
//               }}
//             />
//           }
//           {/*<Select size="sm" placeholder="Select Class.." className="mx-3 w-44"
// 						options={class_options}
// 						value={class_options.filter((el) => { return el.value == class_id })[0]}
// 						onChange={(e) => {
// 							setclass_id(e.value)
// 						}}
// 					/>*/}
//         </motion.div>
//       )}
//       <div
//         style={{
//           padding: "5px 5px 0px 5px",
//           borderRadius: "8px",
//           border: "1px solid " + borderColors.gray,
//           cursor: "pointer",
//         }}
//         onClick={openDialog}
//       >
//         <Tooltip title={"Filter"}>
//           <HiOutlineFilter size={24} />
//         </Tooltip>
//       </div>
//       {!matches && (
//         <Dialog
//           isOpen={dialogIsOpen}
//           onClose={onDialogClose}
//           onRequestClose={onDialogClose}
//           width={660}
//         >
//           <h4 className="mb-4">Filters</h4>
//           <Filters
//             setdate_range={setdate_range}
//             text={text}
//             settext={settext}
//           />
//         </Dialog>
//       )}
//       {/*<Input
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
//     </div>
//   );
// };

// export default StudentTableSearch;

import React, { useEffect, useRef, useState } from "react";
import { Checkbox, Dialog, Input, Select, Tooltip } from "components/ui";
import { HiOutlineFilter, HiOutlineSearch } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import {
  getOrders,
  setTableData,
  setcheckBoxList,
  setdesgi_filter,
} from "./store/dataSlice";
import debounce from "lodash/debounce";
import cloneDeep from "lodash/cloneDeep";
import useMediaQuery from "@mui/material/useMediaQuery";
import { borderColors } from "utilities/color";
import { motion } from "framer-motion";
import Filters from "./Filters";
import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
import { get_desg_api } from "services/SchoolService";
import { getKeyData, updateKeyData } from "constants/app.constant";

const StudentTableSearch = ({
  setdate_range,
  settext,
  setclass_id,
  date_range,
  text,
  class_id,
}) => {
  const matches = useMediaQuery("(min-width:1023px)");

  // const dispatch = useDispatch()

  const searchInput = useRef();

  const onEdit = (e) => {
    // debounceFn(e.target.value)
  };

  const [dialogIsOpen, setIsOpen] = useState(false);

  const openDialog = () => {
    if (dialogIsOpen) {
      setIsOpen(false);
    } else {
      // settext("");
      // setdate_range([]);
      // setclass_id("");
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

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const class_data = useSelector((state) => state.base.class_data.classes);

  const checkBoxLists = useSelector(
    (state) => state.staffList.data.checkBoxLists
  );
  const desgi_filter = useSelector(
    (state) => state.staffList.data.desgi_filter
  );
  // console.log(desgi_filter);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const dispatch = useDispatch();
  const colourOptions = [
    { value: "0", label: "All" },
    { value: "1", label: "Teaching" },
    { value: "2", label: "Non-Teaching" },
  ];
  const handleChange = (newValue, actionMeta) => {
    dispatch(setcheckBoxList(newValue?.value));
    dispatch(setdesgi_filter(0));
  };
  const [designation, setdesgination] = useState([]);
  const get_desgination = () => {
    const param = {
      desig_type: [1, 2, 3],
    };
    get_desg_api(param)
      .then((res) => {
        const formatted_data = res.data.map((item) => {
          return {
            label: item?.designation?.toLocaleUpperCase(),
            value: item?.id,
          };
        });
        setdesgination(res?.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  // useEffect(() => {
  //   if (designation?.length == 0)
  //     get_desgination();
  // }, []);
  const handleChange2 = (newValue, actionMeta) => {
    dispatch(setdesgi_filter(newValue?.value));
  };

  const [filter_desig, setFilterDesig] = useState([]);

  useEffect(() => {
    const cachedData = getKeyData("dg");

    if (cachedData && cachedData.length > 0) {
      // ✅ Use cached data
      setdesgination(cachedData);
    } else {
      // ✅ Call API if no cached data
      get_desg_api()
        .then((res) => {
          setdesgination(res.data);
          updateKeyData({ dg: res.data });
        })
        .catch((err) => console.log(err));
    }
  }, []);

  // 🔹 Whenever `designation` or `checkBoxLists` changes, recompute filter
  useEffect(() => {
    if (designation.length > 0) {
      setFilterDesig(
        designation
          .filter((item) => item?.desig_type == checkBoxLists)
          .map((item) => ({
            label: item?.designation?.toLocaleUpperCase(),
            value: item?.id,
          }))
      );
    } else {
      setFilterDesig([]); // fallback
    }
  }, [designation, checkBoxLists]);

  return (
    <div className="flex items-center py-1">
      {matches && (
        <motion.div
          className="w-full mr-2 flex items-center justify-end"
          animate={{
            // width: dialogIsOpen ? windowWidth - 700 : "0px",
            visibility: dialogIsOpen ? "visible" : "hidden",
          }}
        >
          {/* <Checkbox.Group value={[1,2]} onChange={onCheckboxChange}>
            <Checkbox value="1">Teaching</Checkbox>
            <Checkbox value="2">Non-Teaching</Checkbox>
          </Checkbox.Group> */}

          <Select
            size="sm"
            placeholder="Please Select"
            className="mr-2 w-[150px]"
            options={colourOptions}
            value={
              colourOptions.filter((el) => {
                return el.value == checkBoxLists;
              })[0]
            }
            onChange={handleChange}
          ></Select>
          {checkBoxLists != 0 && (
            <Select
              size="sm"
              placeholder="Please Select"
              className="mr-2 w-[150px]"
              options={filter_desig}
              onChange={handleChange2}
            ></Select>
          )}
          {
            <DatePickerRange
              className="w-44 mr-2"
              size="sm"
              placeholder="Filter by DOJ"
              onChange={(e) => {
                console.log(e);
                setdate_range(e);
              }}
            />
          }
          <Input
            size="sm"
            className="w-[180px] "
            placeholder="Search here..."
            value={text}
            onChange={(e) => {
              settext(e.target.value);
            }}
          />
          {/*<Select size="sm" placeholder="Select Class.." className="mx-3 w-44"
						options={class_options}
						value={class_options.filter((el) => { return el.value == class_id })[0]}
						onChange={(e) => {
							setclass_id(e.value)
						}}
					/>*/}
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
          <Filters
            setdate_range={setdate_range}
            text={text}
            settext={settext}
          />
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