// import { Button, Card, Checkbox } from "components/ui";
// import React, { useEffect, useState } from "react";
// import { HiX } from "react-icons/hi";
// import OpenNotification from "utilities/ToastNotification";

// const HeadBox = ({
//   setheader_name,
//   setupdate_data,
//   filter_value,
//   setfilter_value,
//   header_name,
//   checkboxList,
//   setcheckboxList,
//   update_fee_header,
//   create_header,
//   update_data,
//   class_data,
// }) => {
  
//   return (
//     <Card
//       bodyClass="p-0 m-0 flex flex-col justify-between h-full"
//       className="w-full rounded-none border-1"
//     >
//       <div>
//         <div className="relative">
//           <input
//             id="selectInput"
//             className="ring-0 outline-none block w-full p-1 py-2 border-b border-solid text-sm bg-transparent text-gray-500 dark:text-gray-100"
//             placeholder="Class here.."
//             // autoFocus="autoFocus"
//             value={filter_value}
//             onChange={(e) => {
//               document.querySelector("#selectInput").autoFocus = "autoFocus";
//               setfilter_value(e.target.value);
//             }}
//           />
//           <div className="absolute  top-1/2 right-0 transform -translate-x-1/2 -translate-y-1/2   ">
//             <HiX
//               className="cursor-pointer text-lg"
//               onClick={() => {
//                 setfilter_value("");
//               }}
//             />
//           </div>
//         </div>

//         <div>
//           <div className=" max-h-[330px] overflow-y-auto overflow-x-hidden">
//             {!filter_value && (
//               <Checkbox
//                 className="flex w-full items-center rounded-none px-1 py-[6px]  hover:bg-slate-100 cursor-pointer user-select border-b "
//                 onChange={(e) => {
//                   // console.log(e);
//                   const all_class = [
//                     0,
//                     ...class_data.map((item) => {
//                       return item.id;
//                     }),
//                   ];
//                   if (checkboxList.length == all_class.length) {
//                     setcheckboxList([]);
//                   } else {
//                     setcheckboxList(all_class);
//                   }
//                 }}
//                 checked={
//                   checkboxList.length ==
//                   [
//                     0,
//                     ...class_data.map((item) => {
//                       return item.id;
//                     }),
//                   ].length
//                 }
//               >
//                 All Classes
//               </Checkbox>
//             )}
//             <Checkbox.Group
//               className="w-full px-0 pt-[6px]"
//               vertical
//               onChange={(e) => {
//                 if (checkboxList.includes(0)) {
//                   const new_arr = checkboxList.filter((el) => {
//                     return el != 0 && e.includes(el);
//                   });

//                   setcheckboxList(new_arr);
//                   // console.log(checkboxList.filter((el) => { return el != 0 }));
//                 } else {
//                   if (e.length == class_data.length) {
//                     setcheckboxList([0, ...e]);
//                   } else {
//                     setcheckboxList(e);
//                   }
//                 }
//                 console.log(e);
//                 // console.log(checkboxList);
//               }}
//               value={checkboxList}
//             >
//               {class_data
//                 .filter((item) => {
//                   if (filter_value) {
//                     return item.class
//                       .toLowerCase()
//                       .includes(filter_value.toLowerCase());
//                   } else {
//                     return item;
//                   }
//                 })
//                 .map((item) => {
//                   return (
//                     <Checkbox
//                       className=" mt-[-6px] border-b py-[6px] pl-1 w-full hover:bg-slate-100 cursor-pointer user-select "
//                       // className="flex items-center rounded-none p-1 w-full hover:bg-slate-100 cursor-pointer user-select border-b "
//                       value={item.id}
//                     >
//                       {item.class}
//                     </Checkbox>
//                   );
//                 })}
//             </Checkbox.Group>
//           </div>
//         </div>
//       </div>
//       <div className="p-1  flex items-center gap-3">
//         <Button
//           size="sm"
//           shape="none"
//           style={{ width: update_data?.id ? "60%" : "100%" }}
//           variant="solid"
//           onClick={() => {
//             if (header_name && checkboxList.length > 0) {
//               if (update_data?.id) {
//                 update_fee_header();
//               } else {
//                 create_header();
//               }
//             } else {
//               OpenNotification("danger", "Enter both fields");
//             }
//           }}
//         >
//           {update_data?.id ? "Update" : "Add"}
//         </Button>
//         {update_data?.id && (
//           <Button
//             size="sm"
//             shape="none"
//             style={{ width: "37%", color: "#fff", backgroundColor: "red" }}
//             onClick={() => {
//               setcheckboxList([]);
//               setheader_name("");
//               setupdate_data("");
//             }}
//           >
//             Reset
//           </Button>
//         )}
//       </div>
//     </Card>
//   );
// };

// export default HeadBox;



import { Button, Card, Checkbox } from "components/ui";
import React, { useEffect, useState } from "react";
import { HiX } from "react-icons/hi";
import OpenNotification from "utilities/ToastNotification";

const HeadBox = ({
  setheader_name,
  setupdate_data,
  filter_value,
  setfilter_value,
  header_name,
  checkboxList,
  setcheckboxList,
  update_fee_header,
  create_header,
  update_data,
  class_data,
}) => {
  return (
    <Card
      bodyClass="p-0 m-0 flex flex-col h-full"
      className="w-full rounded-none border-1"
    >
      <div>
        <div className="relative">
          <input
            id="selectInput"
            className="ring-0 outline-none block w-full p-1 py-2 border-b border-solid text-sm bg-transparent text-gray-500 dark:text-gray-100"
            placeholder="Class here.."
            // autoFocus="autoFocus"
            value={filter_value}
            onChange={(e) => {
              document.querySelector("#selectInput").autoFocus = "autoFocus";
              setfilter_value(e.target.value);
            }}
          />
          <div className="absolute  top-1/2 right-0 transform -translate-x-1/2 -translate-y-1/2   ">
            <HiX
              className="cursor-pointer text-lg"
              onClick={() => {
                setfilter_value("");
              }}
            />
          </div>
        </div>

        <div>
          <div
            className=" overflow-y-auto overflow-x-hidden"
            style={{ maxHeight: "40vh" }}
          >
            {!filter_value && (
              <Checkbox
                className="flex w-full items-center rounded-none px-1 py-[6px]  hover:bg-slate-100 cursor-pointer user-select border-b "
                onChange={(e) => {
                  // console.log(e);
                  const all_class = [
                    0,
                    ...class_data.map((item) => {
                      return item.id;
                    }),
                  ];
                  if (checkboxList.length == all_class.length) {
                    setcheckboxList([]);
                  } else {
                    setcheckboxList(all_class);
                  }
                }}
                checked={
                  checkboxList.length ==
                  [
                    0,
                    ...class_data.map((item) => {
                      return item.id;
                    }),
                  ].length
                }
              >
                All Classes
              </Checkbox>
            )}
            <Checkbox.Group
              className="w-full px-0 pt-[6px]"
              vertical
              onChange={(e) => {
                if (checkboxList.includes(0)) {
                  const new_arr = checkboxList.filter((el) => {
                    return el != 0 && e.includes(el);
                  });

                  setcheckboxList(new_arr);
                  // console.log(checkboxList.filter((el) => { return el != 0 }));
                } else {
                  if (e.length == class_data.length) {
                    setcheckboxList([0, ...e]);
                  } else {
                    setcheckboxList(e);
                  }
                }
                console.log(e);
                // console.log(checkboxList);
              }}
              value={checkboxList}
            >
              {class_data
                .filter((item) => {
                  if (filter_value) {
                    return item.class
                      .toLowerCase()
                      .includes(filter_value.toLowerCase());
                  } else {
                    return item;
                  }
                })
                .map((item) => {
                  return (
                    <Checkbox
                      className=" mt-[-6px] border-b py-[6px] pl-1 w-full hover:bg-slate-100 cursor-pointer user-select "
                      // className="flex items-center rounded-none p-1 w-full hover:bg-slate-100 cursor-pointer user-select border-b "
                      value={item.id}
                    >
                      {item.class}
                    </Checkbox>
                  );
                })}
            </Checkbox.Group>
          </div>
        </div>
      </div>
      <div className="p-1  flex items-center gap-3">
        <Button
          size="sm"
          shape="none"
          style={{ width: update_data?.id ? "60%" : "100%" }}
          variant="solid"
          onClick={() => {
            if (header_name && checkboxList.length > 0) {
              if (update_data?.id) {
                update_fee_header();
              } else {
                create_header();
              }
            } else {
              OpenNotification("danger", "Enter both fields");
            }
          }}
        >
          {update_data?.id ? "Update" : "Add"}
        </Button>
        {update_data?.id && (
          <Button
            size="sm"
            shape="none"
            style={{ width: "37%", color: "#fff", backgroundColor: "red" }}
            onClick={() => {
              setcheckboxList([]);
              setheader_name("");
              setupdate_data("");
            }}
          >
            Reset
          </Button>
        )}
      </div>
    </Card>
  );
};

export default HeadBox;
