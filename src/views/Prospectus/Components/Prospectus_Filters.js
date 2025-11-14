// import React, { useEffect, useRef, useState } from 'react'
// import { Dialog, Input, Select, Tooltip } from 'components/ui'
// import { HiOutlineFilter, HiOutlinePlus, HiOutlineSearch } from 'react-icons/hi'
// import { useDispatch, useSelector } from 'react-redux'
// // import { getOrders, setTableData } from './store/dataSlice'
// import debounce from 'lodash/debounce'
// import cloneDeep from 'lodash/cloneDeep'
// import useMediaQuery from '@mui/material/useMediaQuery';
// import { borderColors } from 'utilities/color'
// import { motion } from "framer-motion";
// // import Filters from './Filters'
// import DatePickerRange from 'components/ui/DatePicker/DatePickerRange'
// import { add_days } from 'utilities/Inc_dec_days'
// import DDL from 'utilities/DDL'



// const Prospectus_Filters = ({ prop_data }) => {
//     const { open_formDialog, filterData, upd_filter_data, resetStateData } = prop_data;
//     const { classes, date_range, text } = filterData;

//     const matches = useMediaQuery('(min-width:1023px)');

//     const searchInput = useRef();


//     const onEdit = (e) => {
//         // debounceFn(e.target.value)
//     }

//     const [dialogIsOpen, setIsOpen] = useState(false)

//     const openDialog = () => {
//         resetStateData()
//         upd_filter_data({
//             classes: [],
//             date_range: [],
//             text: ''
//         });
//         if (dialogIsOpen) {
//             setIsOpen(false);
//         }
//         else {
//             setIsOpen(true)
//         }
//     }

//     const onDialogClose = (e) => {
//         console.log('onDialogClose', e)
//         setIsOpen(false)
//     }

//     const onDialogOk = (e) => {
//         console.log('onDialogOk', e)
//         setIsOpen(false)
//     }

//     const [windowWidth, setWindowWidth] = useState(window.innerWidth);

//     const class_data = useSelector((state) => state.base.class_data.classes)
//     // console.log(class_data);

//     const class_options = class_data.map((item) => {
//         return {
//             label: item.class,
//             value: item.id
//         }
//     });

//     useEffect(() => {

//         function handleResize() {
//             setWindowWidth(window.innerWidth);
//         }

//         window.addEventListener('resize', handleResize);

//         return () => {
//             window.removeEventListener('resize', handleResize);
//         };
//     }, []);

//     const options = [{ value: "-1", label: "All" }, { value: "1", label: "Admission Taken" }, { value: "0", label: "Not Taken" }]
//     return (
//         <div className="flex flex-row items-center gap-4">
//             <div className='flex items-center' style={{ height: "45px" }} >
//                 {
//                     matches && <motion.div className='w-full mr-2 flex items-center justify-end'
//                         animate={{
//                             width: dialogIsOpen ? windowWidth - 700 : "0px",
//                             visibility: dialogIsOpen ? "visible" : 'hidden'
//                         }}
//                     >
//                         {
//                             <DatePickerRange
//                                 className="w-44" size="sm"
//                                 placeholder="Select dates range"
//                                 onChange={(e) => {
//                                     // setdate_range(e)
//                                     upd_filter_data({
//                                         date_range: e.length > 1 ? e.map((el) => {
//                                             return add_days(el, 1).toISOString().slice(0, 10) + "T05:30:00"
//                                         }) : []
//                                     })
//                                 }}
//                             />
//                         }
//                         <DDL
//                             className={'w-[200px] mx-2'}
//                             selected_arr={classes}
//                             defaultTitle={'Select Class'}
//                             options={class_options}
//                             title={class_options.filter((li) => { return classes.includes(li.value) }).map((li) => { return li.label }).toString()}
//                             title_maxLength={30}
//                             checkall={(el, labels) => {
//                                 upd_filter_data({ classes: el });
//                             }}
//                             select_item={(el, status) => {
//                                 upd_filter_data({ classes: [...classes, el.value] });
//                             }}
//                             remove_item={(el, status) => {
//                                 // setclasses([...classes, el.value]);
//                                 upd_filter_data({
//                                     classes: classes.filter((li) => {
//                                         return li != el.value
//                                     })
//                                 });
//                             }}
//                         />
//                         <Input size="sm" className="w-1/4" placeholder="Search here..."
//                             // value={text}
//                             onChange={(e) => {
//                                 // settext(e.target.value)
//                                 upd_filter_data({
//                                     text: e.target.value
//                                 })
//                             }}
//                         />
//                         <Select size="sm"                         
//                         onChange={(e) => {
//                             upd_filter_data({
//                                 selected_value: e.value
//                             })
//                         }} className={'w-[150px] mx-2'} options={options} />
//                     </motion.div>
//                 }
//                 <div style={{ padding: "5px 5px 0px 5px", borderRadius: "8px", border: "1px solid " + borderColors.gray, cursor: "pointer" }}
//                     onClick={() => {
//                         resetStateData()
//                         openDialog()
//                     }}>
//                     <Tooltip title={'Filter'}>
//                         <HiOutlineFilter size={24} />
//                     </Tooltip>
//                 </div>
//                 <div className="ml-2" style={{ padding: "5px 5px 0px 5px", borderRadius: "8px", border: "1px solid " + borderColors.gray, cursor: "pointer" }}
//                     onClick={open_formDialog}>
//                     <Tooltip title={'Add Student'}>
//                         <HiOutlinePlus size={24} />
//                     </Tooltip>
//                 </div>
//             </div>

//         </div>
//     )
// }

// export default Prospectus_Filters




import React, { useEffect, useRef, useState } from 'react'
import { Dialog, Input, Select, Tooltip } from 'components/ui'
import { HiOutlineFilter, HiOutlinePlus, HiOutlineSearch } from 'react-icons/hi'
import { useDispatch, useSelector } from 'react-redux'
// import { getOrders, setTableData } from './store/dataSlice'
import debounce from 'lodash/debounce'
import cloneDeep from 'lodash/cloneDeep'
import useMediaQuery from '@mui/material/useMediaQuery';
import { borderColors } from 'utilities/color'
import { motion } from "framer-motion";
// import Filters from './Filters'
import DatePickerRange from 'components/ui/DatePicker/DatePickerRange'
import { add_days } from 'utilities/Inc_dec_days'
import DDL from 'utilities/DDL'



const Prospectus_Filters = ({ prop_data }) => {
    const { open_formDialog, filterData, upd_filter_data, resetStateData } = prop_data;
    const { classes, date_range, text } = filterData;

    // const matches = useMediaQuery('(min-width:1220px)');

    const searchInput = useRef();


    const onEdit = (e) => {
        // debounceFn(e.target.value)
    }

    const [dialogIsOpen, setIsOpen] = useState(false)

    const openDialog = () => {
        // resetStateData()
        upd_filter_data({
            classes: [],
            date_range: [],
            text: ''
        });
        if (dialogIsOpen) {
            setIsOpen(false);
        }
        else {
            setIsOpen(true)
        }
    }

    const onDialogClose = (e) => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = (e) => {
        console.log('onDialogOk', e)
        setIsOpen(false)
    }

    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    const class_data = useSelector((state) => state.base.class_data.classes)
    // console.log(class_data);

    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id
        }
    });

    useEffect(() => {

        function handleResize() {
            setWindowWidth(window.innerWidth);
        }

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    const [isModalOpen, setModalOpen] = useState(false)
    const matches = useMediaQuery("(min-width:1240px)");
    const uiMatches = useMediaQuery("(min-width:1152px)");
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
    const options = [{ value: "-1", label: "All" }, { value: "2", label: "Admitted" }, { value: "1", label: "Intrested" }, { value: "3", label: "Not Interested" }]
    return (
        <div className="flex flex-row items-center gap-4 ">
            <div className='flex items-center ' style={{ height: "45px" }} >
                {
                    matches && FilterDialogIsOpen && <motion.div
                        className="flex relative z-10"
                        // initial={{ x: 100, opacity: 0 }}
                        animate={{ 
                            // x: FilterDialogIsOpen ? 0 : 100,
                             opacity: FilterDialogIsOpen ? 1 : 0 }}
                        // exit={{ x: 100, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        style={{
                            // transform: "translate(-50%, -50%)",
                            borderRadius: "8px",
                            visibility: FilterDialogIsOpen ? "visible" : "hidden",
                        }}
                    >
                        {
                            <DatePickerRange
                                className="w-44" size="sm"
                                placeholder="Select dates range"
                                onChange={(e) => {
                                    // setdate_range(e)
                                    upd_filter_data({
                                        date_range: e.length > 1 ? e.map((el) => {
                                            return add_days(el, 1).toISOString().slice(0, 10) + "T05:30:00"
                                        }) : []
                                    })
                                }}
                            />
                        }
                        <DDL
                            className={'w-[200px] mx-2'}
                            selected_arr={classes}
                            defaultTitle={'Select Class'}
                            options={class_options}
                            title={class_options.filter((li) => { return classes.includes(li.value) }).map((li) => { return li.label }).toString()}
                            title_maxLength={20}
                            checkall={(el, labels) => {
                                upd_filter_data({ classes: el });
                            }}
                            select_item={(el, status) => {
                                upd_filter_data({ classes: [...classes, el.value] });
                            }}
                            remove_item={(el, status) => {
                                // setclasses([...classes, el.value]);
                                upd_filter_data({
                                    classes: classes.filter((li) => {
                                        return li != el.value
                                    })
                                });
                            }}
                        />
                        <Input size="sm" className="w-[200px]" placeholder="Search here..."
                            // value={text}
                            onChange={(e) => {
                                // settext(e.target.value)
                                upd_filter_data({
                                    text: e.target.value
                                })
                            }}
                        />
                        <Select size="sm"
                            onChange={(e) => {
                                upd_filter_data({
                                    selected_value: e.value
                                })
                            }} className={'w-[150px] mx-2'} options={options} />
                    </motion.div>
                }
                <div style={{ padding: "5px 5px 0px 5px", borderRadius: "8px", border: "1px solid " + borderColors.gray, cursor: "pointer" }}
                >
                    <Tooltip title={'Filter'}>

                        <HiOutlineFilter size={24} onClick={matches ? openFilterDialog : handleModalOpen} />
                    </Tooltip>
                </div>
                <div className="ml-2" style={{ padding: "5px 5px 0px 5px", borderRadius: "8px", border: "1px solid " + borderColors.gray, cursor: "pointer" }}
                    onClick={open_formDialog}>
                    <Tooltip title={'Add Student'}>
                        <HiOutlinePlus size={24} />
                    </Tooltip>
                </div>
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
                                    // className="w-44"
                                    size="sm"
                                    placeholder="Select dates range"
                                    onChange={(e) => {
                                        // setdate_range(e)
                                        upd_filter_data({
                                            date_range: e.length > 1 ? e.map((el) => {
                                                return add_days(el, 1).toISOString().slice(0, 10) + "T05:30:00"
                                            }) : []
                                        })
                                    }}
                                />
                                <DDL
                                    // className={'w-[200px] mx-2'}
                                    selected_arr={classes}
                                    defaultTitle={'Select Class'}
                                    options={class_options}
                                    title={class_options.filter((li) => { return classes.includes(li.value) }).map((li) => { return li.label }).toString()}
                                    title_maxLength={20}
                                    checkall={(el, labels) => {
                                        upd_filter_data({ classes: el });
                                    }}
                                    select_item={(el, status) => {
                                        upd_filter_data({ classes: [...classes, el.value] });
                                    }}
                                    remove_item={(el, status) => {
                                        // setclasses([...classes, el.value]);
                                        upd_filter_data({
                                            classes: classes.filter((li) => {
                                                return li != el.value
                                            })
                                        });
                                    }}
                                />
                                <Input size="sm" placeholder="Search here..."
                                    // value={text}
                                    onChange={(e) => {
                                        // settext(e.target.value)
                                        upd_filter_data({
                                            text: e.target.value
                                        })
                                    }}
                                />
                                <Select size="sm"
                                    onChange={(e) => {
                                        upd_filter_data({
                                            selected_value: e.value
                                        })
                                    }} options={options} />
                            </div>
                        </div>
                    </div>
                ))
            }




        </div>
    )
}

export default Prospectus_Filters