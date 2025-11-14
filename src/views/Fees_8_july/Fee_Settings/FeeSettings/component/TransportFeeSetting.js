import { Button, Card, Checkbox } from "components/ui";
import { getKeyData, updateKeyData } from "constants/app.constant";
import React, { useEffect, useState } from "react";
import { MdOutlineCancel } from "react-icons/md";
import { add_fee_settings } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
// const TransportFeeSetting = ({ data }) => {
//   const month_options = [
//     { value: "1", label: "Jan" },
//     { value: "2", label: "Feb" },
//     { value: "3", label: "Mar" },
//     { value: "4", label: "Apr" },
//     { value: "5", label: "May" },
//     { value: "6", label: "Jun" },
//     { value: "7", label: "Jul" },
//     { value: "8", label: "Aug" },
//     { value: "9", label: "Sept" },
//     { value: "10", label: "Oct" },
//     { value: "11", label: "Nov" },
//     { value: "12", label: "Dec" },
//   ];

//   const [month_arr, setMonthArr] = useState([]);

//   // Effect to set initial value for month_arr when data is available
//   useEffect(() => {
//     if (data && data.length) {
//       setMonthArr(data);
//     }
//   }, [data]);

//   const changeMonth = (month) => {
//     if (month_arr.includes(month)) {
//       setMonthArr(month_arr.filter((item) => item !== month));
//     } else {
//       setMonthArr([...month_arr, month]);
//     }
//   };

//   const add_transport_data = () => {
//     const params = {
//       fee_type: "Transport",
//       particulars: month_arr?.toString(),
//     };
//     add_fee_settings(params)
//       .then((res) => {
//         OpenNotification("success", "Success");
//       })
//       .catch((err) => {
//         console.error(err);
//       });
//   };
//   const removeMonth = (month) => {
//     setMonthArr(month_arr.filter((item) => item !== month)); // Remove the selected month from month_arr
//   };
//   return (
//     <>
//       {/* Month Selection Section */}
//       <div className="flex space-x-4 mt-6 gap-10 px-5">
//         {/* Month Section */}
//         <div className="bg-white py-2 rounded-md px-4 border border-1 w-[16%]">
//           <p className="m-0 py-2 font-semibold text-[15px]">Month</p>
//           <div className="space-y-2">
//             {month_options.map((item) => (
//               <Checkbox
//                 key={item.value}
//                 className="flex items-center w-full"
//                 value={item.value}
//                 checked={month_arr.includes(item.value)}
//                 onChange={() => changeMonth(item.value)}
//               >
//                 <span className="text-[13px]">{item.label}</span>
//               </Checkbox>
//             ))}
//           </div>
//         </div>
//         {/* Dashed Border */}
//         <div className="border-l-2 border-dashed border-gray-300"></div>

//         {/* Exempted Month Section */}
//         {month_arr?.length !== 0 && (
//           <div className="bg-white p-0 w-[38%]">
//             <p className="m-0 py-2 font-semibold text-[15px]">Exempted Month</p>
//             <div className="flex flex-wrap gap-2">
//               {month_arr.map((item, index) => (
//                 <span
//                   key={index}
//                   className="text-md flex items-center text-gray-700 bg-gray-100 px-3 py-1 rounded-md text-[14px] shadow-sm"
//                 >
//                   <MdOutlineCancel
//                     onClick={() => {
//                       removeMonth(item);
//                     }}
//                     className="mr-2 text-red-500 cursor-pointer"
//                   />
//                   {month_options.filter((el) => el.value == item)?.[0]?.label}
//                 </span>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       <div className="flex justify-start ml-[200px] mt-4">
//         <Button
//           disabled={month_arr?.length === 0}
//           variant="solid"
//           size="sm"
//           onClick={add_transport_data}
//         >
//           {"Save"}
//         </Button>
//       </div>
//     </>
//   );
// };

const TransportFeeSetting = ({ data }) => {
  const month_options = [
    { value: "1", label: "Jan" },
    { value: "2", label: "Feb" },
    { value: "3", label: "Mar" },
    { value: "4", label: "Apr" },
    { value: "5", label: "May" },
    { value: "6", label: "Jun" },
    { value: "7", label: "Jul" },
    { value: "8", label: "Aug" },
    { value: "9", label: "Sept" },
    { value: "10", label: "Oct" },
    { value: "11", label: "Nov" },
    { value: "12", label: "Dec" },
  ];

  const [month_arr, setMonthArr] = useState([]);


  // Only set initial month_arr if data is available & hasn't been set yet
  useEffect(() => {
    if (data?.length && month_arr.length === 0) {
      setMonthArr(data);
    }
  }, [data]);

  const changeMonth = (month) => {
    setMonthArr((prevMonthArr) =>
      prevMonthArr.includes(month)
        ? prevMonthArr.filter((item) => item !== month)
        : [...prevMonthArr, month]
    );
  };

  const fee_setting_data = getKeyData("fs");
 
  const add_transport_data = () => {
    const params = {
      fee_type: "Transport",
      particulars: month_arr.toString(),
    };
    const updatedData = fee_setting_data.map(item =>
      item.fee_type === "Transport"
        ? { ...item, particulars: month_arr.toString() }
        : item
    );
    add_fee_settings(params)
      .then((res) => {
        OpenNotification("success", "Success")
        const fee_setting_update = {
          fs: updatedData,
        };
        updateKeyData(fee_setting_update);
      })
      .catch((err) => console.error(err));
  };

  const removeMonth = (month) => {
    setMonthArr((prevMonthArr) =>
      prevMonthArr.filter((item) => item !== month)
    );
  };

  return (
    <>
      <div className="flex space-x-4 mt-6 gap-10 px-5">
        {/* Month Selection Section */}
        <div className="bg-white py-1 rounded-md px-4 border border-1 w-[16%]">
          <p className="m-0 py-2 font-semibold text-[15px]">Month</p>
          <div className="space-y-2">
            {month_options.map((item) => (
              <Checkbox
                key={item.value}
                className="flex items-center w-full"
                value={item.value}
                checked={month_arr.includes(item.value)}
                onChange={() => changeMonth(item.value)}
              >
                <span className="text-[13px]">{item.label}</span>
              </Checkbox>
            ))}
          </div>
        </div>

        {/* Dashed Border */}
        <div className="border-l-2 border-dashed border-gray-300"></div>

        {/* Exempted Month Section */}
        {month_arr.length !== 0 && (
          <div className="bg-white w-[38%] ">
            <fieldset className="border border-2 border-dashed rounded-md px-4 py-2">
              <legend className="font-semibold text-[15px] px-2">
                Exempted Month
              </legend>
              <div className="flex flex-wrap gap-2 py-2">
                {month_arr?.map((item, index) => (
                  <span
                    key={index}
                    className="text-md flex items-center text-gray-700 bg-gray-100 px-3 py-1 rounded-md text-[14px] shadow-sm"
                  >
                    <MdOutlineCancel
                      onClick={() => removeMonth(item)}
                      className="mr-2 text-red-500 cursor-pointer"
                    />
                    {month_options.find((el) => el.value === item)?.label}
                  </span>
                ))}
              </div>
            </fieldset>
            <div className="flex justify-end mt-4">
              <Button
                disabled={month_arr.length === 0}
                variant="solid"
                size="sm"
                onClick={add_transport_data}
              >
                Save
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default TransportFeeSetting;
