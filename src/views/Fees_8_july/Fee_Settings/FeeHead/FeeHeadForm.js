// import { Card, Checkbox, Button, FormContainer, FormItem, Input, InputGroup, Tooltip } from 'components/ui'
// import React, { useEffect, useState } from 'react'
// import { HiX } from 'react-icons/hi'
// import { Field, Form, Formik } from 'formik'
// import { useSelector } from 'react-redux'
// import { create_fee_header_api, update_fee_header_api } from 'services/SchoolService'
// import OpenNotification from 'utilities/ToastNotification'
// import HeadBox from './HeadBox'
// import Addon from 'components/ui/InputGroup/Addon'
// import CryptoJS from 'crypto-js';
// import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'

// const FeeHeadForm = ({ header_arr, setheader_arr, update_data, setupdate_data, get_headers }) => {
//     const { user } = useSelector((state) => state?.auth);
//     const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
//     const current_session = parsed_user_data.session_year;
//     const [class_data, setclass_data] = useState(useSelector((state) => state.base.class_data.classes));

//     const checklist = (update_data?.id && update_data.classes.split(',').includes('0')) ?
//         [0, ...class_data.map((item) => { return item.id })] :
//         update_data?.id ?
//             [...update_data.classes.split(",").map((item) => {
//                 console.log(item);
//                 return parseInt(item.replace(/\s/g, ''));
//             })]
//             :
//             []

//     const [checkboxList, setcheckboxList] = useState(checklist)
//     const [selectBox, setSelectBox] = useState(true);
//     const [filter_value, setfilter_value] = useState('');
//     const [extra_fee_flag, setextra_fee_flag] = useState(false);

//     const handleSelectBox = () => {
//         setSelectBox(!selectBox)
//     }


//     function getCommonElements(arr1, arr2) {
//         var commonElements = [];
//         for (var i = 0; i < arr1.length; i++) {
//             if (arr2.indexOf(parseInt(arr1[i])) !== -1) {
//                 commonElements.push(arr1[i]);
//             }
//         }
//         return commonElements;
//     }

//     const all_classes_flag = checkboxList.length == class_data.length;

//     const create_header = () => {
//         const class_names = class_data.filter((item) => {
//             return checkboxList.includes(item.id);
//         }).map((item) => {
//             return item.class
//         });

//         const header_api_data = {
//             classes: checkboxList.includes(0) || all_classes_flag ? '0' : checkboxList.toString() + ",",
//             fee_header: header_name,
//             class_names: checkboxList.includes(0) || all_classes_flag ? "All Classes" : class_names.toString() + ",",
//             session: current_session,
//             extra_fee: extra_fee_flag
//         }

//         const common_header_arr = header_arr.filter((item) => {
//             return item.fee_header.toLowerCase() == header_name.toLowerCase();
//             // return (getCommonElements(class_arr, checkboxList).length > 0 && item.fee_header.toLowerCase() == header_name.toLowerCase());
//         })


//         if (common_header_arr.length > 0) {
//             console.log(common_header_arr);
//             const old_classes = common_header_arr[0].classes.split(',').map((el) => {
//                 return parseInt(el.replace(/\s/g, ''));
//             })

//             const old_class_names = common_header_arr[0].class_names.split(',').map((el) => {
//                 return el.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ');
//             })

//             const differentClasses = [...new Set([...checkboxList, ...old_classes])];
//             const differentClass_names = [...new Set([...class_names, ...old_class_names])];

//             const header_api_data = {
//                 id: common_header_arr[0].id,
//                 classes: differentClasses.includes(0) || all_classes_flag ? '0' : differentClasses.toString() + ",",
//                 fee_header: common_header_arr[0].fee_header,
//                 class_names: differentClasses.includes(0) || all_classes_flag ? "All Classes" : differentClass_names.toString() + ",",
//                 session: current_session
//             }

//             // console.log(header_api_data);

//             update_fee_header_api(header_api_data).then((res) => {
//                 console.log(res.data);
//                 OpenNotification('success', 'Header updated successfully');
//                 setheader_arr(
//                     header_arr.map((el) => {
//                         if (el.id == header_api_data.id) {
//                             return header_api_data;
//                         }
//                         else {
//                             return el
//                         }
//                     })
//                 );
//                 setheader_name('');
//                 setextra_fee_flag(false);
//                 setcheckboxList([]);
//                 document.querySelector("#fee_head").autoFocus = "autoFocus";
//             }).catch((err) => {
//                 console.log(err);
//                 OpenNotification('danger', 'Some error occurred')
//             })

//             // console.log({ differentClasses, differentClass_names });
//             // OpenNotification('danger', 'Duplicate header entry');
//         }
//         else {
//             create_fee_header_api(header_api_data).then((res) => {
//                 console.log(res.data);
//                 OpenNotification('success', 'Header created successfully');
//                 setheader_name('');
//                 setcheckboxList([]);
//                 setextra_fee_flag(false);
//                 setheader_arr([
//                     res.data.response,
//                     ...header_arr
//                 ]);
//                 document.querySelector("#fee_head").autoFocus = "autoFocus";
//             }).catch((err) => {
//                 console.log(err);
//                 OpenNotification('danger', 'Some error occurred')
//             });
//         }
//     }


//     const update_fee_header = () => {
//         const class_names = class_data.filter((item) => {
//             return checkboxList.includes(item.id)
//         }).map((item) => {
//             return item.class
//         });

//         const delete_class_headers = class_data.filter((item) => {
//             return !checkboxList.includes(item.id)
//         }).map((item) => {
//             return item.id
//         });

//         const all_classes = class_data.map((el) => {
//             return el.id
//         })

//         // console.log(delete_class_headers);

//         const clean_checklist = checkboxList.filter((el) => {
//             return el > 0
//         })

//         const header_api_data = {
//             id: update_data.id,
//             classes: checkboxList.includes(0) || all_classes_flag ? '0' : clean_checklist.toString() + ",",
//             fee_header: header_name,
//             class_names: checkboxList.includes(0) || all_classes_flag ? "All Classes" : class_names.toString() + ",",
//             extra_fee: extra_fee_flag,
//             enable_classes: checkboxList.includes(0) || all_classes_flag ? all_classes : clean_checklist,
//             delete_class_headers,
//             deleted: (delete_class_headers && delete_class_headers.length > 0) ? true : false
//         }
//         console.log(header_api_data);
//         update_fee_header_api(header_api_data).then((res) => {
//             console.log(res.data);
//             OpenNotification('success', 'Header updated successfully');
//             setheader_name('');
//             setcheckboxList([]);
//             get_headers();
//             setextra_fee_flag(false);
//             setupdate_data('')
//             document.querySelector("#fee_head").autoFocus = "autoFocus";
//         }).catch((err) => {
//             console.log(err);
//             OpenNotification('danger', 'Some error occurred')
//         })
//     }



//     useEffect(() => {
//         setcheckboxList(checklist);
//         setheader_name(update_data.fee_header);
//         setextra_fee_flag(update_data.extra_fee);
//     }, [update_data])

//     const [header_name, setheader_name] = useState(update_data?.id ? update_data.fee_header : '');

//     return (
//         <>
//             <Card bodyStyle={{
//                 padding: "5px 15px 0px 15px"
//             }}>
//                 <FormContainer className="px-auto">
//                     <FormItem
//                         className=" mt-2  whitespace-nowrap "
//                         style={{ margin: '0px' }}
//                         label="Fee Head "
//                     >
//                         <InputGroup size="sm" className="mb-4">
//                             <Input size="sm" id="fee_head" value={header_name}
//                                 placeholder="Fee header.."
//                                 onChange={(e) => {
//                                     document.querySelector("#selectInput").autoFocus = "";
//                                     setheader_name(e.target.value)
//                                 }}
//                             />
//                             <Addon>
//                                 <Tooltip title="Extra Fees">
//                                     <Checkbox checked={extra_fee_flag} onChange={() => {
//                                         setextra_fee_flag(extra_fee_flag ? false : true);
//                                         console.log(extra_fee_flag);
//                                     }} />
//                                 </Tooltip>
//                             </Addon>
//                         </InputGroup>
//                     </FormItem>
//                     <FormItem
//                         className=" mt-2 whitespace-nowrap  "
//                         style={{ margin: '0px' }}
//                         label="Class "
//                     >
//                         <HeadBox
//                             filter_value={filter_value}
//                             setfilter_value={setfilter_value}
//                             header_name={header_name}
//                             checkboxList={checkboxList}
//                             setcheckboxList={setcheckboxList}
//                             update_fee_header={update_fee_header}
//                             create_header={create_header}
//                             update_data={update_data}
//                             class_data={class_data}
//                             setheader_name={setheader_name}
//                             setupdate_data={setupdate_data}
//                         />
//                     </FormItem>
//                 </FormContainer>
//             </Card>
//         </>
//     )
// }

// export default FeeHeadForm


import {
  Card,
  Checkbox,
  Button,
  FormContainer,
  FormItem,
  Input,
  InputGroup,
  Tooltip,
} from "components/ui";
import React, { useEffect, useState } from "react";
import { HiX } from "react-icons/hi";
import { Field, Form, Formik } from "formik";
import { useSelector } from "react-redux";
import {
  create_fee_header_api,
  update_fee_header_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import HeadBox from "./HeadBox";
import Addon from "components/ui/InputGroup/Addon";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";

const FeeHeadForm = ({
  header_arr,
  setheader_arr,
  update_data,
  setupdate_data,
  get_headers,
}) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
        CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
          CryptoJS.enc.Utf8
        )
      )
    : {};
  const current_session = parsed_user_data.session_year;
  const [class_data, setclass_data] = useState(
    useSelector((state) => state.base.class_data.classes)
  );

  const checklist =
    update_data?.id && update_data.classes.split(",").includes("0")
      ? [
          0,
          ...class_data.map((item) => {
            return item.id;
          }),
        ]
      : update_data?.id
      ? [
          ...update_data.classes.split(",").map((item) => {
            console.log(item);
            return parseInt(item.replace(/\s/g, ""));
          }),
        ]
      : [];

  const [checkboxList, setcheckboxList] = useState(checklist);
  const [selectBox, setSelectBox] = useState(true);
  const [filter_value, setfilter_value] = useState("");
  const [extra_fee_flag, setextra_fee_flag] = useState(false);

  const handleSelectBox = () => {
    setSelectBox(!selectBox);
  };

  function getCommonElements(arr1, arr2) {
    var commonElements = [];
    for (var i = 0; i < arr1.length; i++) {
      if (arr2.indexOf(parseInt(arr1[i])) !== -1) {
        commonElements.push(arr1[i]);
      }
    }
    return commonElements;
  }

  const all_classes_flag = checkboxList.length == class_data.length;

  const create_header = () => {
    const class_names = class_data
      .filter((item) => {
        return checkboxList.includes(item.id);
      })
      .map((item) => {
        return item.class;
      });

    const header_api_data = {
      classes:
        checkboxList.includes(0) || all_classes_flag
          ? "0"
          : checkboxList.toString() + ",",
      fee_header: header_name,
      class_names:
        checkboxList.includes(0) || all_classes_flag
          ? "All Classes"
          : class_names.toString() + ",",
      session: current_session,
      extra_fee: extra_fee_flag,
    };

    const common_header_arr = header_arr.filter((item) => {
      return item.fee_header.toLowerCase() == header_name.toLowerCase();
      // return (getCommonElements(class_arr, checkboxList).length > 0 && item.fee_header.toLowerCase() == header_name.toLowerCase());
    });

    if (common_header_arr.length > 0) {
      console.log(common_header_arr);
      const old_classes = common_header_arr[0].classes.split(",").map((el) => {
        return parseInt(el.replace(/\s/g, ""));
      });

      const old_class_names = common_header_arr[0].class_names
        .split(",")
        .map((el) => {
          return el.replace(/^\s+|\s+$/g, "").replace(/\s+/g, " ");
        });

      const differentClasses = [...new Set([...checkboxList, ...old_classes])];
      const differentClass_names = [
        ...new Set([...class_names, ...old_class_names]),
      ];

      const header_api_data = {
        id: common_header_arr[0].id,
        classes:
          differentClasses.includes(0) || all_classes_flag
            ? "0"
            : differentClasses.toString() + ",",
        fee_header: common_header_arr[0].fee_header,
        class_names:
          differentClasses.includes(0) || all_classes_flag
            ? "All Classes"
            : differentClass_names.toString() + ",",
        session: current_session,
      };

      // console.log(header_api_data);

      update_fee_header_api(header_api_data)
        .then((res) => {
          console.log(res.data);
          OpenNotification("success", "Header updated successfully");
          setheader_arr(
            header_arr.map((el) => {
              if (el.id == header_api_data.id) {
                return header_api_data;
              } else {
                return el;
              }
            })
          );
          setheader_name("");
          setextra_fee_flag(false);
          setcheckboxList([]);
          document.querySelector("#fee_head").autoFocus = "autoFocus";
        })
        .catch((err) => {
          console.log(err);
          OpenNotification("danger", "Some error occurred");
        });

      // console.log({ differentClasses, differentClass_names });
      // OpenNotification('danger', 'Duplicate header entry');
    } else {
      create_fee_header_api(header_api_data)
        .then((res) => {
          console.log(res.data);
          OpenNotification("success", "Header created successfully");
          setheader_name("");
          setcheckboxList([]);
          setextra_fee_flag(false);
          setheader_arr([res.data.response, ...header_arr]);
          document.querySelector("#fee_head").autoFocus = "autoFocus";
        })
        .catch((err) => {
          console.log(err);
          OpenNotification("danger", "Some error occurred");
        });
    }
  };

  const update_fee_header = () => {
    const class_names = class_data
      .filter((item) => {
        return checkboxList.includes(item.id);
      })
      .map((item) => {
        return item.class;
      });

    const delete_class_headers = class_data
      .filter((item) => {
        return !checkboxList.includes(item.id);
      })
      .map((item) => {
        return item.id;
      });

    const all_classes = class_data.map((el) => {
      return el.id;
    });

    // console.log(delete_class_headers);

    const clean_checklist = checkboxList.filter((el) => {
      return el > 0;
    });

    const header_api_data = {
      id: update_data.id,
      classes:
        checkboxList.includes(0) || all_classes_flag
          ? "0"
          : clean_checklist.toString() + ",",
      fee_header: header_name,
      class_names:
        checkboxList.includes(0) || all_classes_flag
          ? "All Classes"
          : class_names.toString() + ",",
      extra_fee: extra_fee_flag,
      enable_classes:
        checkboxList.includes(0) || all_classes_flag
          ? all_classes
          : clean_checklist,
      delete_class_headers,
      deleted:
        delete_class_headers && delete_class_headers.length > 0 ? true : false,
    };
    console.log(header_api_data);
    update_fee_header_api(header_api_data)
      .then((res) => {
        console.log(res.data);
        OpenNotification("success", "Header updated successfully");
        setheader_name("");
        setcheckboxList([]);
        get_headers();
        setextra_fee_flag(false);
        setupdate_data("");
        document.querySelector("#fee_head").autoFocus = "autoFocus";
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occurred");
      });
  };

  useEffect(() => {
    setcheckboxList(checklist);
    setheader_name(update_data.fee_header);
    setextra_fee_flag(update_data.extra_fee);
  }, [update_data]);

  const [header_name, setheader_name] = useState(
    update_data?.id ? update_data.fee_header : ""
  );

  return (
    <>
      <Card
        bodyStyle={{
          padding: "5px 15px 0px 15px",
        }}
      >
        <FormContainer className="px-auto">
          <FormItem
            className=" mt-2  whitespace-nowrap "
            style={{ margin: "0px" }}
            label="Fee Head "
          >
            <InputGroup size="sm" className="mb-0">
              <Input
                size="sm"
                id="fee_head"
                value={header_name}
                placeholder="Fee header.."
                onChange={(e) => {
                  document.querySelector("#selectInput").autoFocus = "";
                  setheader_name(e.target.value);
                }}
              />
              <Addon>
                <Tooltip title="Extra Fees">
                  <Checkbox
                    checked={extra_fee_flag}
                    onChange={() => {
                      setextra_fee_flag(extra_fee_flag ? false : true);
                      console.log(extra_fee_flag);
                    }}
                  />
                </Tooltip>
              </Addon>
            </InputGroup>
          </FormItem>
          <FormItem
            className=" mt-2 whitespace-nowrap  "
            style={{ margin: "0px" }}
            label="Class "
          >
            <HeadBox
              filter_value={filter_value}
              setfilter_value={setfilter_value}
              header_name={header_name}
              checkboxList={checkboxList}
              setcheckboxList={setcheckboxList}
              update_fee_header={update_fee_header}
              create_header={create_header}
              update_data={update_data}
              class_data={class_data}
              setheader_name={setheader_name}
              setupdate_data={setupdate_data}
            />
          </FormItem>
        </FormContainer>
      </Card>
    </>
  );
};

export default FeeHeadForm;
