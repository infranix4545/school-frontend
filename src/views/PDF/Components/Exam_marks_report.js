// import { useState } from "react"
// import { Card, CardBody, Form, Input, Label, Button, Container } from "reactstrap"
// import JoditEditor from "jodit-react"
// import { useRef } from "react"

// const Exam_marks_report = () => {

//     const editor = useRef(null)
//     // const [content,setContent] =useState('')
//     const [categories, setCategories] = useState([])
//     const [user, setUser] = useState(undefined)

//     const [post, setPost] = useState({
//         title: '',
//         content: '',
//         categoryId: ''
//     })

//     const [image, setImage] = useState(null)

//     // const config={
//     //     placeholder:"Start typing...",

//     // }

//     //field changed function
//     const fieldChanged = (event) => {
//         // console.log(event)
//         setPost({ ...post, [event.target.name]: event.target.value })
//     }

//     const contentFieldChanaged = (data) => {
//         console.log(data);
//         // setPost({ ...post, 'content': data })

//     }

//     //create post function
//     const createPost = (event) => {

//         event.preventDefault();

//         // console.log(post)
//         if (post.title.trim() === '') {
//             // toast.error("post  title is required !!")
//             return;
//         }

//         if (post.content.trim() === '') {
//             // toast.error("post content is required !!")
//             return
//         }

//         if (post.categoryId === '') {
//             // toast.error("select some category !!")
//             return;
//         }

//         //submit the form one server
//         post['userId'] = user.id
//         // doCreatePost(post).then(data => {

//         //     uploadPostImage(image, data.postId).then(data => {
//         //         toast.success("Image Uploaded !!")
//         //     }).catch(error => {
//         //         toast.error("Error in uploading image")
//         //         console.log(error)
//         //     })

//         //     toast.success("Post Created !!")
//         //     // console.log(post)
//         //     setPost({
//         //         title: '',
//         //         content: '',
//         //         categoryId: ''
//         //     })
//         // }).catch((error) => {
//         //     toast.error("Post not created due to some error !!")
//         //     // console.log(error)
//         // })

//     }

//     //handling file chagne event
//     const handleFileChange = (event) => {
//         console.log(event.target.files[0])
//         setImage(event.target.files[0])
//     }
//     const editorConfig = {
//         readonly: false,
//         toolbar: true,
//         spellcheck: true,
//         language: "en",
//         toolbarButtonSize: "medium",
//         toolbarAdaptive: false,
//         showCharsCounter: true,
//         showWordsCounter: true,
//         showXPathInStatusbar: false,
//         askBeforePasteHTML: true,
//         askBeforePasteFromWord: true,
//         //defaultActionOnPaste: "insert_clear_html",
//         // buttons: buttons,
//         uploader: {
//             insertImageAsBase64URI: true
//         },
//         width: 500,
//         height: 842
//     };

//     return (
//         <div className="wrapper">
//             <Card className="shadow-sm  border-0 mt-2">
//                 <CardBody>
//                     {/* {JSON.stringify(post)} */}
//                     <h3>What going in your mind ?</h3>
//                     <Form onSubmit={createPost}>
//                         <div className="my-3">
//                             <Label for="title" >Post title</Label>
//                             <Input
//                                 type="text"
//                                 id="title"
//                                 placeholder="Enter here"
//                                 className="rounded-0"
//                                 name="title"
//                                 onChange={fieldChanged}
//                             />
//                         </div>

//                         <div className="my-3">
//                             <Label for="content" >Post Content</Label>
//                             {/* <Input
//                                 type="textarea"
//                                 id="content"
//                                 placeholder="Enter here"
//                                 className="rounded-0"
//                                 style={{ height: '300px' }}
//                             /> */}

//                             <JoditEditor
//                                 ref={editor}
//                                 value={post.content}
//                                 config={{
//                                     uploader: {
//                                         insertImageAsBase64URI: true
//                                     },
//                                 }}
//                                 onChange={(newContent) => {
//                                     contentFieldChanaged(newContent)
//                                     // console.log({ newContent, post });
//                                 }}
//                             // onChange={(newContent) => contentFieldChanged(newContent)}
//                             />

//                         </div>

//                         {/* file field  */}

//                         <div className="mt-3">
//                             <Label for="image">Select Post banner</Label>
//                             <Input id="image" type="file" onChange={handleFileChange} />
//                         </div>

//                         <div className="my-3">
//                             <Label for="category" >Post Category</Label>
//                             <Input
//                                 type="select"
//                                 id="category"
//                                 placeholder="Enter here"
//                                 className="rounded-0"
//                                 name="categoryId"
//                                 onChange={fieldChanged}
//                                 defaultValue={0}

//                             >

//                                 <option disabled value={0} >--Select category--</option>

//                                 {

//                                     categories.map((category) => (
//                                         <option value={category.categoryId} key={category.categoryId}>
//                                             {category.categoryTitle}
//                                         </option>
//                                     ))

//                                 }

//                             </Input>
//                         </div>

//                         <Container className="text-center">
//                             <Button type="submit" className="rounded-0" color="primary">Create Post</Button>
//                             <Button className="rounded-0 ms-2" color="danger">Reset Content</Button>
//                         </Container>

//                     </Form>

//                 </CardBody>

//             </Card>

//         </div>
//     )
// }

import React, { useEffect, useRef, useState } from "react";
import img_logo from "assets/images/rlblogo.png";
import { useReactToPrint } from "react-to-print";
import { AiFillPrinter } from "react-icons/ai";
import Header from "../Header";
import Title from "../Title";
import Footer from "../Footer";
import "../pdf_print.css";
import Content from "../Content";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { get_st_annual_marks_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import PDF_filter from "../PDF_filter";
import {
  Avatar,
  Button,
  Card,
  DatePicker,
  Dropdown,
  Input,
  Select,
  Tooltip,
} from "components/ui";
import { useDispatch, useSelector } from "react-redux";
import Get_rounded_num from "utilities/GetRoundedNum";
import {
  HiBackspace,
  HiBadgeCheck,
  HiDownload,
  HiOutlinePrinter,
  HiOutlineUser,
  HiOutlineX,
} from "react-icons/hi";
import { borderColors } from "utilities/color";
import {
  get_arr_sum,
  get_multi_arr_sum,
  get_to_fixed,
  get_unique_arr_of_obj,
} from "utilities/Get_arr_sum";
import CryptoJS from "crypto-js";
import { get_st_img_name } from "utilities/getst_img_name";
import { check_permission, getPermissionsByPath, PDF, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import Exam_marks_report_comp from "./Print_Comps/Exam_marks_report_comp";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Not_found_comp from "utilities/Not_found";
import { MdErrorOutline } from "react-icons/md";
import { Rupee_symbol } from "utilities/Rupee_Symbol";
import NavHeading from "utilities/NavHeading";
import { getSchoolDetails } from "store/base/classSlice";
import { useLocation } from "react-router-dom";
import ExamReportTable from "./ExamReportTable";

const Exam_marks_report = ({ subNav }) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;
  const ref_p = useRef(null);
  const [marks_arr, setmarks_arr] = useState([]);
  const [print_marks_arr, setprint_marks_arr] = useState([]);
  const [start_date, setstart_date] = useState(new Date());
  const [end_date, setend_date] = useState(new Date());
  const [classes, setclasses] = useState([]);
  const [class_id, setclass_id] = useState("");
  const [class_name, setclass_name] = useState("");
  const [section_id, setsection_id] = useState("");
  const [section_name, setsection_name] = useState("");
  const [print_comp, setprint_comp] = useState(false);
  const [section_list, setsection_list] = useState([]);
  const [st_filter, setst_filter] = useState("");
  const [st_id, setst_id] = useState("");
  const [paging_ids, setpaging_ids] = useState([]);
  const [offset, setoffset] = useState(0);
  const [single_marks, setsingle_marks] = useState(false);

  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  useEffect(() => {
    if (class_id > 0) {
      // console.log();
      const section_data = class_data
        .filter((item) => {
          return item.id == class_id;
        })
        .map((item) => {
          return item.class_sections_tables.map((item) => {
            return {
              label: item.section,
              value: item.id,
            };
          });
        })[0];
      console.log(section_data);
      setsection_list(section_data);
    }
  }, [class_id]);

  const get_total_max_marks = (arr, p_id, num, e_id, e_type) => {
    const cropped_arr = arr
      .filter((li) => {
        return (
          li.promotion_id == p_id &&
          (e_type == 1 ? li.exam_type == 1 : li.exam_id == e_id)
        );
      })
      .slice(0, num);
    // console.log({ cropped_arr, p_id, num, e_id, e_type, cropped_arr });
    const cropped_arr_sum = get_arr_sum(cropped_arr, "max_marks");
    // return cropped_arr.reduce(() =>);
    return cropped_arr_sum;
  };
  const get_weightage_share = (arr, w_id) => {
    const filtered_arr = [
      ...new Set(
        arr
          .filter((item) => {
            return item.weightage_id == w_id;
          })
          .map((li) => {
            return li.exam_id;
          })
      ),
    ];
    // console.log({ filtered_arr });
    return filtered_arr.length;
  };
  const check_last = (arr, exam_id, id, p_id) => {
    const cropped_arr = arr.filter((li) => {
      return li.exam_id == exam_id && li.promotion_id == p_id;
    });
    return cropped_arr[cropped_arr.length - 1]?.id == id;
  };
  const [all_data, setall_data] = useState([])
  const get_st_annual_marks = (print) => {
    if (section_id > 0) {
      get_st_annual_marks_api({
        // start_date, end_date, classes: print ? classes : [class_id]
        class_id,
        section_id,
      })
        .then((res) => {
          if (res.data.status == 1) {
            if (res.data.result.length > 0) {
              setpaging_ids(
                get_unique_arr_of_obj(
                  res.data.result.map((li) => {
                    return {
                      st_id: li.st_id,
                      name: li.name,
                      father_name: li.father_name,
                    };
                  }),
                  "st_id"
                )
              );
              setst_id(res.data.result[0]?.st_id);
              setall_data(res.data.result)
              const aggregatedData = {};
              res.data.result.forEach((entry, index) => {
                const promotionId = entry.promotion_id;
                const name = entry.name;
                const st_id = entry.st_id;
                const class_name = entry.class_name;
                const section_name = entry.section_name;
                const profile_pic = entry.profile_pic;
                const father_name = entry.father_name;
                const obtainedMarks = entry.obtained_marks;
                // const maxMarks = entry.max_marks;
                const examType = entry.exam_type;
                const weightage_share = get_weightage_share(
                  res.data.result,
                  entry.weightage_id
                );
                const examName =
                  entry.exam_name +
                  " - " +
                  (entry.weightage / weightage_share).toFixed(2) +
                  "%";
                const c_ex_name = "CT - " + entry.weightage + "%";
                const subject = entry.subject;
                const w_id = entry.weightage_id;
                const total_max_marks = get_total_max_marks(
                  res.data.result,
                  promotionId,
                  index + 1,
                  entry.exam_id,
                  examType
                );
                const is_last = check_last(
                  res.data.result,
                  entry.exam_id,
                  entry.id,
                  promotionId
                );
                if (!aggregatedData[promotionId]) {
                  aggregatedData[promotionId] = {
                    th: ["Subject"],
                    td: [[subject]],
                    name,
                    st_id,
                    class_name,
                    section_name,
                    profile_pic,
                    father_name,
                  };
                }
                let td_arr = aggregatedData[promotionId].td?.filter((li) => {
                  return li == subject;
                });
                if (!(td_arr.length > 0)) {
                  aggregatedData[promotionId] = {
                    ...aggregatedData[promotionId],
                    td: [...aggregatedData[promotionId]?.td, [subject]],
                  };
                }
                td_arr = aggregatedData[promotionId].td?.filter((li) => {
                  return li == subject;
                });
                const td_index =
                  aggregatedData[promotionId].td?.indexOf(td_arr[0]) > 0
                    ? aggregatedData[promotionId].td?.indexOf(td_arr[0])
                    : 0;
                if (examType == 2) {
                  if (!aggregatedData[promotionId].th.includes(examName)) {
                    aggregatedData[promotionId].th.push(examName);
                  }
                  const index =
                    aggregatedData[promotionId].th.indexOf(examName);
                  const existingMarks =
                    aggregatedData[promotionId].td[td_index][index] || 0;
                  const new_marks =
                    ((existingMarks + obtainedMarks) / total_max_marks) * 100;

                  aggregatedData[promotionId].td[td_index][index] =
                    w_id > 0
                      ? is_last
                        ? new_marks / weightage_share
                        : new_marks
                      : 0;

                }
                if (examType == 1) {
                  if (!aggregatedData[promotionId].th.includes(c_ex_name)) {
                    aggregatedData[promotionId].th.push(c_ex_name);
                  }
                  const subjectIndex =
                    aggregatedData[promotionId].th.indexOf(c_ex_name);
                  const existingSubjectMarks =
                    aggregatedData[promotionId].td[td_index][subjectIndex] || 0;
                  const new_marks =
                    ((existingSubjectMarks + obtainedMarks) / total_max_marks) *
                    100;
                  aggregatedData[promotionId].td[td_index][subjectIndex] =
                    w_id > 0
                      ? is_last
                        ? new_marks / weightage_share
                        : new_marks
                      : 0;
                }
              });
              Object.values(aggregatedData).forEach((data) => {
                const maxLength = Math.max(...data.td.map((arr) => arr.length));
                data.td.forEach((arr) => {
                  while (arr.length < maxLength) {
                    arr.push(0);
                  }
                });
              });
              const result = Object.keys(aggregatedData).map((promotionId) => {
                const agg_data = aggregatedData[promotionId];
                const mergedData = {};
                agg_data?.td?.forEach((entry) => {
                  const courseName = entry[0];
                  if (!(courseName in mergedData)) {
                    mergedData[courseName] = entry
                      .slice(1)
                      .map((value) => (value !== null ? value : 0));
                  } else {
                    for (let i = 1; i < entry.length; i++) {
                      if (
                        entry[i] !== null &&
                        !(mergedData[courseName][i - 1] > 0)
                      ) {
                        mergedData[courseName][i - 1] = isNaN(
                          mergedData[courseName][i - 1]
                        )
                          ? entry[i]
                          : mergedData[courseName][i - 1] + entry[i];
                      }
                    }
                  }
                });

                const final_td_data = Object.entries(mergedData)
                  .map(([key, value]) => [key, ...value])
                  .map((li) => {
                    return [...li, get_arr_sum(li.slice(1), null, true) || 0];
                  });
                return {
                  promotion_id: parseInt(promotionId),
                  name: agg_data?.name,
                  father_name: agg_data?.father_name,
                  class_name: agg_data?.class_name,
                  section_name: agg_data?.section_name,
                  profile_pic: agg_data?.profile_pic,
                  st_id: agg_data?.st_id,
                  marks_data: {
                    th: [...agg_data?.th, "Total - 100%"],
                    td: final_td_data,
                  },
                };
              });

              if (print) {
                setprint_marks_arr(result);
                create_pdf();
              } else {
                setmarks_arr(result);
              }

            } else {

              if (print) {
                OpenNotification("danger", "No data found");
              }
            }
          } else {
            OpenNotification("danger", "Some error occurred!");
          }
        })
        .catch((err) => {
          console.log(err);
          OpenNotification("danger", "Some error occurred!");
        });
    } else {
      setmarks_arr([]);
    }
  };

  const generatepdf = useReactToPrint({
    documentTitle: "",
    // pageStyle: `.divider { background-color:red }`,
    onAfterPrint: () => {
      setprint_comp(false);
      setsingle_marks(false);
    },
    content: () => ref_p.current,
  });

  const create_pdf = () => {
    // setprint_flag(true);
    setTimeout(() => {
      generatepdf();
    }, 200);
  };

  useEffect(get_st_annual_marks, [class_id, section_id]);

  // useEffect(() => {
  //     if (classes.length > 0) {
  //         setclass_id(classes[0]);
  //     }
  // }, [classes]);

  // const paging_ids = class_options.filter((el) => {
  //     return classes?.includes(el.value);
  // });

  const renderToggle = (
    <Tooltip title={"Download"}>
      <div
        className="hover"
        style={{
          padding: "5px",
          borderRadius: "8px",
          border: "1px solid " + borderColors.gray,
          marginTop: "5px",
          cursor: "pointer",
        }}
      >
        <HiDownload size={24} />
      </div>
    </Tooltip>
  );

  const m_arr = all_data.filter((li) => {
    return li.st_id == st_id;
  });
  const p_ids = paging_ids
    .filter((li) => {
      if (st_filter) {
        const filter_flag =
          li.name.toLowerCase().includes(st_filter.toLowerCase()) ||
          li.st_id.toLowerCase().includes(st_filter.toLowerCase());
        // console.log({ filter_flag });
        return filter_flag;
      } else {
        return true;
      }
    })
    .slice(offset, parseInt(offset) + 5);
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);



  return (
    <>
      {/* {print_comp && (
     
       
          <ExamReportTable data={m_arr} />
       
      )} */}
      <NavHeading heading={"Student Marks Summary"} />
      <div className="flex w-full justify-between items-center px-2 bg-white border-b">
        <span className="text-[20px]">
          {" "}
          {"Records"}{" "}
          {marks_arr && marks_arr.length > 0
            ? "(" + marks_arr?.length + ")"
            : "(0)"}
        </span>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Select
            className="md:w-[200px]"
            options={class_options}
            placeholder="Select class"
            size="sm"
            value={
              class_options.filter((li) => {
                return class_id == li.value;
              })[0]
            }
            onChange={(e) => {
              setclass_id(e.value);
              setclass_name(e.label);
              setsection_id("");
              setsection_name("");
              setoffset(0);
            }}
          />
          <Select
            className="md:w-[200px]"
            options={section_list}
            placeholder="Select section"
            isDisabled={!class_id}
            size="sm"
            value={
              section_list.filter((li) => {
                return section_id == li.value;
              })[0]
            }
            onChange={(e) => {
              setsection_id(e.value);
              setsection_name(e.label);
              setoffset(0);
            }}
          />
          {check_permission(permissions, PDF) && (
            <Dropdown
              disabled={!m_arr?.length}
              placement="middle-end-top"
              renderTitle={renderToggle}
            >
              <Dropdown.Item eventKey="b">
                <p
                  onClick={() => {
                    dispatch(getSchoolDetails(db_name));
                    setprint_comp(true);
                    create_pdf();
                  }}
                  style={{ textAlign: "center", width: "100%" }}
                >
                  PDF
                </p>
              </Dropdown.Item>
            </Dropdown>
          )}

        </div>
      </div>
      <div className="w-full">
        <div id="content_div" className="w-full py-2 px-2">
          {/* {m_arr &&
            m_arr.length > 0 &&
            m_arr.map((el, index) => {
              return (
                <div className={"w-full " + (index > 0 ? "mt-4" : "")}>
                  <div className=" xl:my-0 pb-2" style={{ minHeight: "50px" }}>
                    <Card
                      bodyClass="p-1 px-3 m-0 flex items-center  justify-between"
                      className="sm:min-w-[300px] w-full  border-0 "
                      style={{
                        backgroundColor: "#f5f5fb",
                      }}
                    >
                      <div className="flex justify-center items-center">
                        <Avatar
                          size={40}
                          src={get_st_img_name(el.profile_pic, db_name)}
                          className="ml-1"
                          icon={<HiOutlineUser />}
                        />
                        <div className="ml-2" style={{ fontSize: "13px" }}>
                          <p className="flex ">
                            <span className="font-bold">Name</span>
                            <span className="mx-5 font-medium">
                              {el.name + "( " + el.st_id + " )"}
                            </span>
                          </p>
                          <p className="flex font-medium">
                            <span className="font-bold">Father</span>
                            <span className="mx-4">{el.father_name}</span>
                          </p>
                        </div>
                      </div>
                      <p
                        className="flex bg-white p-1 rounded border cursor-pointer"
                        onClick={() => {
                          setprint_comp(true);
                          setsingle_marks(true);
                          create_pdf();
                        }}
                      >
                        <HiOutlinePrinter size={25} className="bg-white" />
                      </p>
                    </Card>
                  </div>
                  <div className="w-full px-3">
                    <table style={{ width: "100%" }}>
                      <thead>
                        <tr style={{ border: "1px solid #d1d5db" }}>
                          <th
                            className="p-3"
                            style={{
                              borderRight: "1px solid #d1d5db",
                              textAlign: "end",
                            }}
                          >
                            #
                          </th>
                          {el.marks_data?.th.length > 0 &&
                            el.marks_data?.th.map((li, id) => {
                              return (
                                <th
                                  className={"p-3"}
                                  style={
                                    id > 0
                                      ? {
                                        borderRight: "1px solid #d1d5db",
                                        textAlign: "center",
                                      }
                                      : {
                                        borderRight: "1px solid #d1d5db",
                                        textAlign: "start",
                                      }
                                  }
                                >
                                  {li}
                                </th>
                              );
                            })}
                        </tr>
                      </thead>
                      <tbody className="border-b bg-white">
                        {el.marks_data.td.length > 0 &&
                          el.marks_data.td.map((li, index) => {
                            return (
                              <tr
                                style={{
                                  border: "1px solid #d1d5db",
                                }}
                              >
                                <td
                                  className="p-3"
                                  style={{
                                    borderRight: "1px solid #d1d5db",
                                    textAlign: "end",
                                  }}
                                >
                                  {index + 1}
                                </td>
                                {li.map((elem, id) => {
                                  return (
                                    <td
                                      className={id == 0 ? "p-3" : ""}
                                      style={{
                                        borderRight: "1px solid #d1d5db",
                                      }}
                                    >
                                      {id > 0 && (
                                        <div className="flex items-center h-[45px] w-full">
                                          <div
                                            style={{
                                              borderRight: "1px solid #d1d5db",
                                            }}
                                            className="h-full w-1/2 flex items-center justify-center"
                                          >
                                            {elem > 0
                                              ? get_to_fixed(elem, 2) + "%"
                                              : elem || 0}
                                          </div>
                                          <div className="h-full w-1/2 flex items-center justify-center">
                                            
                                          </div>
                                        </div>
                                      )}
                                      {id == 0 && elem}
                                    </td>
                                  );
                                })}
                              </tr>
                            );
                          })}
                      </tbody>
                    </table>
                    <div
                      style={{ border: "1px solid #d1d5db", borderTop: "none" }}
                      className="flex justify-end py-1 pr-3 bg-white font-bold"
                    >
                      {el.marks_data.td.length > 0 &&
                        (
                          get_multi_arr_sum(el.marks_data.td, "float") /
                          el.marks_data.td.length
                        ).toFixed(2) + "%"}
                    </div>
                  </div>
                </div>
              );
            })} */}
          {m_arr?.length > 0 && <div className=" xl:my-0 pb-2" style={{ minHeight: "50px" }}>
            <Card
              bodyClass="p-1 px-3 m-0 flex items-center  justify-between"
              className="sm:min-w-[300px] w-full  border-0 "
              style={{
                backgroundColor: "#f5f5fb",
              }}
            >
              <div className="flex justify-center items-center">
                <Avatar
                  size={40}
                  src={get_st_img_name(m_arr[0]?.profile_pic, db_name)}
                  className="ml-1"
                  icon={<HiOutlineUser />}
                />
                <div className="ml-2" style={{ fontSize: "13px" }}>
                  <p className="flex ">
                    <span className="font-bold">Name</span>
                    <span className="mx-5 font-medium">
                      {m_arr[0]?.name + "( " + m_arr[0]?.st_id + " )"}
                    </span>
                  </p>
                  <p className="flex font-medium">
                    <span className="font-bold">Father</span>
                    <span className="mx-4">{m_arr[0]?.father_name}</span>
                  </p>
                </div>
              </div>
              {/* <p
                className="flex bg-white p-1 rounded border cursor-pointer"
                onClick={() => {
                  setprint_comp(true);
                  setsingle_marks(true);
                  // create_pdf();
                }}
              >
                <HiOutlinePrinter size={25} className="bg-white" />
              </p> */}
            </Card>
          </div>}
          {m_arr?.length > 0 && <ExamReportTable data={m_arr} />}
          {(!(class_id > 0) || (class_id > 0 && m_arr.length == 0)) && (
            <Not_found_comp />
          )}
        </div>
      </div>
      <div
        style={{ position: "fixed", bottom: "0px" }}
        className="w-full flex justify-start items-center gap-2 bg-white border-t p-2 md:justify-between md:pr-[300px] md:py-2 md:pl-2"
      >
        <div className="flex items-center gap-4">
          <div
            style={{ opacity: offset == 0 ? 0.5 : 1 }}
            className={"p-2 cursor-pointer bg-[#f5f5fB] rounded border"}
            onClick={() => {
              if (offset > 0) {
                setoffset(offset - 10);
              }
            }}
          >
            <IoIosArrowBack size={20} />
          </div>
          <div className="flex items-center gap-2 p-2">
            {p_ids.length > 0 &&
              p_ids.map((li) => {
                return (
                  <Tooltip title={li.name}>
                    <div
                      className={
                        "p-2 cursor-pointer " +
                        (li.st_id == st_id
                          ? "bg-[#f5f5fB]"
                          : " hover:underline ")
                      }
                      onClick={() => {
                        setst_id(li.st_id);
                      }}
                    >
                      {Number(li.st_id.replace("ST-", ""))}
                    </div>
                  </Tooltip>
                );
              })}
          </div>
          <div
            style={{ opacity: !(offset < paging_ids.length - 5) ? 0.5 : 1 }}
            className={"p-2 cursor-pointer bg-[#f5f5fB] rounded border"}
            onClick={() => {
              if (offset < paging_ids.length - 5) {
                setoffset(offset + 5);
              }
            }}
          >
            <IoIosArrowForward size={20} />
          </div>
        </div>
        <Input
          className="w-[200px]"
          placeholder="serach here..."
          value={st_filter}
          onChange={(e) => {
            setst_filter(e.target.value);
            setoffset(0);
          }}
          suffix={
            <HiOutlineX
              onClick={() => {
                setst_filter("");
                setoffset(0);
              }}
              className="text-lg cursor-pointer ml-1"
            />
          }
        />
      </div>
    </>
  );
};

export default Exam_marks_report;
