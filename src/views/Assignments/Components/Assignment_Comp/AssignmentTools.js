// import React, { useState } from 'react'
// import { Button, Dropdown, Input, InputGroup, Tooltip } from 'components/ui'
// import { HiDownload, HiOutlinePlus, HiOutlineSearch, HiOutlineTrash } from 'react-icons/hi'
// import DatePickerRange from 'components/ui/DatePicker/DatePickerRange'
// import { add_days } from 'utilities/Inc_dec_days'
// import { useSelector } from 'react-redux'
// import DDL from 'utilities/DDL'
// import { useMediaQuery } from "@mui/material";
// import { motion } from "framer-motion";

// const AssignmentTools = ({ setfilterData, filterData, openDialog, setupd_data }) => {
//   const { classes, subject_id } = filterData;
//   const class_data = useSelector((state) => state.base.class_data.classes)
//   // console.log(class_data);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id
//     }
//   });
//   const [isModalOpen, setModalOpen] = useState(false)
//   const matches = useMediaQuery("(min-width:1240px)");
//   const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);

//   const openFilterDialog = () => {

//     if (FilterDialogIsOpen) {
//       setFilterIsOpen(false);
//     } else {
//       setFilterIsOpen(true);
//     }
//   };
//   const handleModalOpen = () => {
//     setModalOpen(true)
//   }

//   const handleModalClose = () => {
//     setModalOpen(false)
//   }

//   return (
//     <div className="flex flex-row items-center gap-4">
//       <DatePickerRange
//         size="sm"
//         className="w-[170px]"
//         placeholder="Assignment Date"
//         onChange={(e) => {
//           setfilterData({
//             ...filterData,
//             date_range: e.length > 1 ? e.map((el) => {
//               return add_days(el, 1)
//             }) : []
//           })
//         }}
//       />
//       <DatePickerRange
//         size="sm"
//         className="w-[170px]"
//         placeholder="Submission Date"
//         onChange={(e) => {
//           setfilterData({
//             ...filterData,
//             submission_date_range: e.length > 1 ? e.map((el) => {
//               return add_days(el, 1)
//             }) : []
//           })
//         }}
//       />
//       <DDL
//         className={'w-[180px]'}
//         selected_arr={classes}
//         defaultTitle={'Select Class'}
//         options={class_options}
//         title={class_options.filter((li) => { return classes.includes(li.value) }).map((li) => { return li.label }).toString()}
//         title_maxLength={18}
//         checkall={(el) => {
//           setfilterData({
//             ...filterData,
//             classes: el
//           });
//         }}
//         select_item={(el, status) => {
//           setfilterData({
//             ...filterData,
//             classes: [...classes, el.value]
//           });
//         }}
//         remove_item={(el, status) => {
//           setfilterData({
//             ...filterData,
//             classes: classes.filter((li) => {
//               return li != el.value
//             })
//           });
//         }}
//       />
//       <InputGroup size="sm">
//         <Input className="w-[180px]" placeholder="search here" onChange={(e) => {
//           setfilterData({
//             ...filterData,
//             text: e.target.value.toLowerCase()
//           })
//         }} />
//         <Button icon={<HiOutlineSearch className="text-base " />} />
//       </InputGroup>

//       <Button size="sm"
//         onClick={() => {
//           openDialog();
//           setupd_data([]);
//         }}
//         icon={
//           <Tooltip title="Add Assignment" placement='left'>
//             <HiOutlinePlus className="text-base " />
//           </Tooltip>
//         } />
//     </div>
//   )
// }

// export default AssignmentTools
// import React, { useState } from 'react'
// import { Button, Dropdown, Input, InputGroup, Tooltip } from 'components/ui'
// import { HiDownload, HiOutlinePlus, HiOutlineSearch, HiOutlineTrash } from 'react-icons/hi'
// import DatePickerRange from 'components/ui/DatePicker/DatePickerRange'
// import { add_days } from 'utilities/Inc_dec_days'
// import { useSelector } from 'react-redux'
// import DDL from 'utilities/DDL'


// const AssignmentTools = ({ setfilterData, filterData, openDialog, setupd_data }) => {
//   const { classes, subject_id } = filterData;
//   const class_data = useSelector((state) => state.base.class_data.classes)
//   // console.log(class_data);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id
//     }
//   });

//   return (
//     <div className="flex flex-row items-center gap-4">
//       <DatePickerRange
//         size="sm"
//         className="w-[170px]"
//         placeholder="Assignment Date"
//         onChange={(e) => {
//           setfilterData({
//             ...filterData,
//             date_range: e.length > 1 ? e.map((el) => {
//               return add_days(el, 1)
//             }) : []
//           })
//         }}
//       />
//       <DatePickerRange
//         size="sm"
//         className="w-[170px]"
//         placeholder="Submission Date"
//         onChange={(e) => {
//           setfilterData({
//             ...filterData,
//             submission_date_range: e.length > 1 ? e.map((el) => {
//               return add_days(el, 1)
//             }) : []
//           })
//         }}
//       />
//       <DDL
//         className={'w-[180px]'}
//         selected_arr={classes}
//         defaultTitle={'Select Class'}
//         options={class_options}
//         title={class_options.filter((li) => { return classes.includes(li.value) }).map((li) => { return li.label }).toString()}
//         title_maxLength={18}
//         checkall={(el) => {
//           setfilterData({
//             ...filterData,
//             classes: el
//           });
//         }}
//         select_item={(el, status) => {
//           setfilterData({
//             ...filterData,
//             classes: [...classes, el.value]
//           });
//         }}
//         remove_item={(el, status) => {
//           setfilterData({
//             ...filterData,
//             classes: classes.filter((li) => {
//               return li != el.value
//             })
//           });
//         }}
//       />
//       <InputGroup size="sm">
//         <Input className="w-[180px]" placeholder="search here" onChange={(e) => {
//           setfilterData({
//             ...filterData,
//             text: e.target.value.toLowerCase()
//           })
//         }} />
//         <Button icon={<HiOutlineSearch className="text-base " />} />
//       </InputGroup>

//       <Button size="sm"
//         onClick={() => {
//           openDialog();
//           setupd_data([]);
//         }}
//         icon={
//           <Tooltip title="Add Assignment" placement='left'>
//             <HiOutlinePlus className="text-base " />
//           </Tooltip>
//         } />
//     </div>
//   )
// }

// export default AssignmentTools









import React, { useState } from 'react'
import { Button, Dropdown, Input, InputGroup, Tooltip } from 'components/ui'
import { HiDownload, HiOutlineFilter, HiOutlinePlus, HiOutlineSearch, HiOutlineTrash } from 'react-icons/hi'
import DatePickerRange from 'components/ui/DatePicker/DatePickerRange'
import { add_days } from 'utilities/Inc_dec_days'
import { useSelector } from 'react-redux'
import DDL from 'utilities/DDL'
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";

const AssignmentTools = ({ setfilterData, filterData, openDialog, setupd_data }) => {
  const { classes, subject_id } = filterData;
  const class_data = useSelector((state) => state.base.class_data.classes)
  // console.log(class_data);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id
    }
  });

  const [isModalOpen, setModalOpen] = useState(false)
  const matches = useMediaQuery("(min-width:1240px)");
  const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);

  const openFilterDialog = () => {

    if (FilterDialogIsOpen) {
      setFilterIsOpen(false);
    } else {
      setFilterIsOpen(true);
    }
  };
  const handleModalOpen = () => {
    setModalOpen(true)
  }

  const handleModalClose = () => {
    setModalOpen(false)
  }

  return (
    <>
      {/* <div className="flex flex-row items-center gap-4">
        <DatePickerRange
          size="sm"
          className="w-[170px]"
          placeholder="Assignment Date"
          onChange={(e) => {
            setfilterData({
              ...filterData,
              date_range: e.length > 1 ? e.map((el) => {
                return add_days(el, 1)
              }) : []
            })
          }}
        />
        <DatePickerRange
          size="sm"
          className="w-[170px]"
          placeholder="Submission Date"
          onChange={(e) => {
            setfilterData({
              ...filterData,
              submission_date_range: e.length > 1 ? e.map((el) => {
                return add_days(el, 1)
              }) : []
            })
          }}
        />
        <DDL
          className={'w-[180px]'}
          selected_arr={classes}
          defaultTitle={'Select Class'}
          options={class_options}
          title={class_options.filter((li) => { return classes.includes(li.value) }).map((li) => { return li.label }).toString()}
          title_maxLength={18}
          checkall={(el) => {
            setfilterData({
              ...filterData,
              classes: el
            });
          }}
          select_item={(el, status) => {
            setfilterData({
              ...filterData,
              classes: [...classes, el.value]
            });
          }}
          remove_item={(el, status) => {
            setfilterData({
              ...filterData,
              classes: classes.filter((li) => {
                return li != el.value
              })
            });
          }}
        />
        <InputGroup size="sm">
          <Input className="w-[180px]" placeholder="search here" onChange={(e) => {
            setfilterData({
              ...filterData,
              text: e.target.value.toLowerCase()
            })
          }} />
          <Button icon={<HiOutlineSearch className="text-base " />} />
        </InputGroup>

        <Button size="sm"
          onClick={() => {
            openDialog();
            setupd_data([]);
          }}
          icon={
            <Tooltip title="Add Assignment" placement='left'>
              <HiOutlinePlus className="text-base " />
            </Tooltip>
          } />
      </div> */}
      <div className='flex relative items-center gap-2'>
        {matches && (
          <motion.div
            className="flex"
            // animate={{
            //   // width: dialogIsOpen ? windowWidth - 700 : "0px",
            //   visibility: dialogIsOpen ? "visible" : "hidden",
            // }}
            // initial={{ x: 100, opacity: 0 }} // Start off-screen (right)
            animate={{
              //  x: FilterDialogIsOpen ? 0 : 100,
               opacity: FilterDialogIsOpen ? 1 : 0 }} // Animate right to left
            // exit={{ x: 100, opacity: 0 }} // Move back left when closing
            transition={{ duration: 0.3, ease: "easeInOut" }} // Smooth transition
            style={{
              // transform: "translate(-50%, -50%)",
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
              <DatePickerRange
                size="sm"
                className="w-[160px]"
                placeholder="Assignment Date"
                onChange={(e) => {
                  setfilterData({
                    ...filterData,
                    date_range: e.length > 1 ? e.map((el) => {
                      return add_days(el, 1)
                    }) : []
                  })
                }}
              />
              <DatePickerRange
                size="sm"
                className="w-[160px]"
                placeholder="Submission Date"
                onChange={(e) => {
                  setfilterData({
                    ...filterData,
                    submission_date_range: e.length > 1 ? e.map((el) => {
                      return add_days(el, 1)
                    }) : []
                  })
                }}
              />
              <DDL
                className={'w-[160px]'}
                selected_arr={classes}
                defaultTitle={'Select Class'}
                options={class_options}
                title={class_options.filter((li) => { return classes.includes(li.value) }).map((li) => { return li.label }).toString()}
                title_maxLength={18}
                checkall={(el) => {
                  setfilterData({
                    ...filterData,
                    classes: el
                  });
                }}
                select_item={(el, status) => {
                  setfilterData({
                    ...filterData,
                    classes: [...classes, el.value]
                  });
                }}
                remove_item={(el, status) => {
                  setfilterData({
                    ...filterData,
                    classes: classes.filter((li) => {
                      return li != el.value
                    })
                  });
                }}
              />
              <InputGroup size="sm">
                <Input className="w-[160px]" placeholder="search here" onChange={(e) => {
                  setfilterData({
                    ...filterData,
                    text: e.target.value.toLowerCase()
                  })
                }} />
                <Button icon={<HiOutlineSearch className="text-base " />} />
              </InputGroup>

            </div>
          </motion.div>
        )}
        <div
          style={{
            padding: "5px 5px 0px 5px",
            borderRadius: "8px",
            border: "1px solid #D1D5DB",
            cursor: "pointer",
          }}
          // className='flex gap-2'
          // onClick={openDialog}
          onClick={matches ? openFilterDialog : handleModalOpen}

        >
          <Tooltip title={"Filter"}>
            <HiOutlineFilter size={24} />
          </Tooltip>
        </div>
        <Button size="sm"
          onClick={() => {
            openDialog();
            setupd_data([]);
          }}
          icon={
            <Tooltip title="Add Assignment" placement='left'>
              <HiOutlinePlus className="text-base " />
            </Tooltip>
          } />
      </div>

      {!matches &&
        (isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
              {/* Close Button */}


              <div className="flex justify-between items-center pb-2">
                <h4 className="">Filters</h4>
                <button
                  className="text-gray-600 hover:text-gray-800  "
                  onClick={handleModalClose}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Modal Content */}
              <div className="grid grid-cols-2 gap-4 p-2">
                <DatePickerRange
                  size="sm"
                  // className="w-[170px]"
                  placeholder="Assignment Date"
                  onChange={(e) => {
                    setfilterData({
                      ...filterData,
                      date_range: e.length > 1 ? e.map((el) => {
                        return add_days(el, 1)
                      }) : []
                    })
                  }}
                />
                <DatePickerRange
                  size="sm"
                  // className="w-[170px]"
                  placeholder="Submission Date"
                  onChange={(e) => {
                    setfilterData({
                      ...filterData,
                      submission_date_range: e.length > 1 ? e.map((el) => {
                        return add_days(el, 1)
                      }) : []
                    })
                  }}
                />
                <DDL
                  // className={'w-[180px]'}
                  selected_arr={classes}
                  defaultTitle={'Select Class'}
                  options={class_options}
                  title={class_options.filter((li) => { return classes.includes(li.value) }).map((li) => { return li.label }).toString()}
                  title_maxLength={18}
                  checkall={(el) => {
                    setfilterData({
                      ...filterData,
                      classes: el
                    });
                  }}
                  select_item={(el, status) => {
                    setfilterData({
                      ...filterData,
                      classes: [...classes, el.value]
                    });
                  }}
                  remove_item={(el, status) => {
                    setfilterData({
                      ...filterData,
                      classes: classes.filter((li) => {
                        return li != el.value
                      })
                    });
                  }}
                />
                <InputGroup size="sm">
                  <Input
                    //  className="w-[180px]" 
                    placeholder="search here" onChange={(e) => {
                      setfilterData({
                        ...filterData,
                        text: e.target.value.toLowerCase()
                      })
                    }} />
                  <Button icon={<HiOutlineSearch className="text-base " />} />
                </InputGroup>

              </div>
            </div>
          </div>
        ))
      }
    </>
  )
}

export default AssignmentTools