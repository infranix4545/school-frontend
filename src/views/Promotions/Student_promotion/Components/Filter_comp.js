// import { Button, Input, Select } from "components/ui";
// import React, { useEffect, useState } from "react";
// import { GiCancel } from "react-icons/gi";
// import { useSelector } from "react-redux";

// const Filter_comp = ({ filterData, setfilterData, is_new_filter_created }) => {
//   const [section_options, setsection_options] = useState([]);
//   const class_data = useSelector((state) => state.base.class_data.classes);
//   const uniqueClassOptions = [
//     ...new Map(
//       class_data.map((item) => [
//         item.id,
//         { label: item.class, value: item.id + '_' + item?.m_class_id }
//       ])
//     ).values(),
//   ];
//   // Prepare section options based on the selected class
//   useEffect(() => {
//     if (filterData.class_id > 0) {
//       const section_data = class_data
//         .filter((item) => item.id == filterData.class_id)
//         .map((item) => {
//           return item?.class_sections_tables.map((section) => {
//             return {
//               label: section.section,
//               value: section.id,
//             };
//           });
//         })[0];

//       setsection_options(section_data);
//       setfilterData({
//         ...filterData,
//         all_students: false,
//       });
//     }
//   }, [filterData.class_id]);

//   // Class options to be passed to Select component
//   const class_options = uniqueClassOptions;

//   return (
//     <div
//       className="p-2 border"
//       style={{
//         backgroundColor: "#fff",
//         width: "100%",
//         display: "flex",
//         justifyContent: "start",
//         alignItems: "center",
//         gap: 4,
//       }}
//     >
//       <h5>Filter by:</h5>
//       &nbsp;
//       <Input
//         size="sm"
//         placeholder="Enter text"
//         value={filterData.text}
//         className="w-[150px]"
//         onChange={(e) => {
//           setfilterData({
//             ...filterData,
//             text: e.target.value,
//           });
//         }}
//       />
//       <Select
//         size="sm"
//         placeholder="Class"
//         className="w-[150px]"
//         options={class_options}
//         value={
//           class_options.length > 0
//             ? class_options.filter((el) => {
//               return el.value?.split('_')[0] == filterData.class_id;
//             })
//             : ""
//         }
//         onChange={(e) => {
//           setfilterData({
//             ...filterData,
//             class_id: e.value?.split('_')[0],
//             m_class_id: e.value?.split("_")[1],
//             section_id: 0,
//           });
//         }}
//       />
//       <Select
//         size="sm"
//         placeholder="Section"
//         className="w-[150px]"
//         options={section_options}
//         value={
//           section_options?.length > 0
//             ? section_options?.filter((el) => {
//               return el.value == filterData.section_id;
//             })
//             : ""
//         }
//         onChange={(e) => {
//           setfilterData({
//             ...filterData,
//             section_id: e.value,
//           });
//         }}
//       />
//       <Button
//         size="sm"
//         className="flex justify-center items-center p-2"
//         style={{ height: "38px" }}
//       >
//         <GiCancel
//           size={26}
//           onClick={() => {
//             setfilterData({
//               text: "",
//               class_id: 0,
//               section_id: 0,
//             });
//             setsection_options([]);
//           }}
//         />
//       </Button>
//       {is_new_filter_created?.length == 0 && <div className="flex flex-1  justify-end">
//         <h6 className="text-red-500">{"No session found.Please create a new session first."}</h6 >
//       </div>}
//     </div>
//   );
// };

// export default Filter_comp;




import { Button, Input, Select } from "components/ui";
import React, { useEffect, useState } from "react";
import { GiCancel } from "react-icons/gi";
import { useSelector } from "react-redux";

const Filter_comp = ({ filterData, setfilterData, is_new_filter_created }) => {
  const [section_options, setsection_options] = useState([]);
  const class_data = useSelector((state) => state.base.class_data.classes);
  const uniqueClassOptions = [
    ...new Map(
      class_data.map((item) => [
        item.id,
        { label: item.class, value: item.id + "_" + item?.m_class_id },
      ])
    ).values(),
  ];
  // Prepare section options based on the selected class
  useEffect(() => {
    if (filterData.class_id > 0) {
      const section_data = class_data
        .filter((item) => item.id == filterData.class_id)
        .map((item) => {
          return item?.class_sections_tables.map((section) => {
            return {
              label: section.section,
              value: section.id,
            };
          });
        })[0];

      setsection_options(section_data);
      setfilterData({
        ...filterData,
        all_students: false,
      });
    }
  }, [filterData.class_id]);

  // Class options to be passed to Select component
  const class_options = uniqueClassOptions;

  return (
    <div
      className="p-2 border"
      style={{
        backgroundColor: "#fff",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "start",
        alignItems: "start",
        gap: 4,
      }}
    >
      <div
        // className="p-2 border"
        style={{
          // backgroundColor: "#fff",
          width: "100%",
          display: "flex",
          justifyContent: "start",
          alignItems: "center",
          gap: 4,
        }}
      >
        <h5>Filter by:</h5>
        &nbsp;
        <Input
          size="sm"
          placeholder="Enter text"
          value={filterData.text}
          className="w-[150px]"
          onChange={(e) => {
            setfilterData({
              ...filterData,
              text: e.target.value,
            });
          }}
        />
        <Select
          size="sm"
          placeholder="Class"
          className="w-[150px]"
          options={class_options}
          value={
            class_options.length > 0
              ? class_options.filter((el) => {
                  return el.value?.split("_")[0] == filterData.class_id;
                })
              : ""
          }
          onChange={(e) => {
            setfilterData({
              ...filterData,
              class_id: e.value?.split("_")[0],
              m_class_id: e.value?.split("_")[1],
              section_id: 0,
            });
          }}
        />
        <Select
          size="sm"
          placeholder="Section"
          className="w-[150px]"
          options={section_options}
          value={
            section_options?.length > 0
              ? section_options?.filter((el) => {
                  return el.value == filterData.section_id;
                })
              : ""
          }
          onChange={(e) => {
            setfilterData({
              ...filterData,
              section_id: e.value,
            });
          }}
        />
        <Button
          size="sm"
          className="flex justify-center items-center p-2"
          style={{ height: "38px" }}
        >
          <GiCancel
            size={26}
            onClick={() => {
              setfilterData({
                text: "",
                class_id: 0,
                section_id: 0,
              });
              setsection_options([]);
            }}
          />
        </Button>
      </div>
      {is_new_filter_created?.length == 0 && (
        <div className="flex flex-1">
          <h6 className="text-red-500 font-normal">
            {"No session found. Please create a new session first."}
          </h6>
        </div>
      )}
    </div>
  );
};

export default Filter_comp;
