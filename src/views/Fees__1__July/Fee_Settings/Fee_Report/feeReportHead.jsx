import React, { useState } from 'react'
import { Input, Select, Radio, Button, Checkbox, FormItem, FormContainer, } from 'components/ui'
import { HiOutlineFilter, HiOutlineSearch } from 'react-icons/hi'
import { motion, useAnimation } from "framer-motion";
const FeeReportHead = () => {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        setIsVisible(!isVisible);
    };
    const variants = {
        visible: { opacity: 1, display: "block" },
        hidden: { opacity: 0, display: "none" }
    }

    // const checkboxOptions = [
    //     { label: <Checkbox value="All Select" >All Select </Checkbox> },
    //     { label: <Checkbox value="Selection A">Selection A </Checkbox> },
    //     { label: <Checkbox value="Selection B">Selection B</Checkbox> },
    //     { label: <Checkbox value="Selection C">Selection C </Checkbox> },
    // ];
    // const options = [

    //     ...checkboxOptions.map((option) => ({

    //         label: option.label,
    //     })),
    // ];

    // console.log(options)

    // const handleSelectChange = (selectedOptions) => {

    //     setSelectedOptions(selectedOptions);
    // };

    return (
        <div className='flex flex-row-reverse ' >
            <div className='flex items-end mx-2'>
                <HiOutlineSearch style={{ fontSize: '39px', cursor: 'pointer', border: '1px solid #e5e7eb', boxShadow: "rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px", borderRadius: "0.375rem" }} />
            </div>
            <div className='flex items-end mx-2 '>
                <HiOutlineFilter onClick={toggleVisibility} style={{ fontSize: '39px', cursor: 'pointer', border: '1px solid #e5e7eb', boxShadow: "rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px", borderRadius: "0.375rem" }} />
            </div>

            <div style={{ minHeight: '60px' }}>
                <motion.div

                    initial={variants.visible}
                    animate={isVisible ? variants.visible : variants.hidden}
                    transition={{ duration: 0.3 }}



                >

                    <FormContainer className="flex  " >
                        <FormItem
                            className="mx-1 whitespace-nowrap m-0 p-0 w-full"
                            style={{ margin: '0px', padding: '0px' }}

                            label="Select Class"

                        >

                            <Select size={"sm"} placeholder="Select Section " style={{ zIndex: 100 }} isSearchable={false}

                            ></Select>
                        </FormItem>
                        <FormItem
                            className="mx-1 whitespace-nowrap m-0 p-0 w-full"

                            style={{ margin: '0px', padding: '0px' }}
                            label="Select Section"

                        >

                            <Select size={"sm"} placeholder="Select Section " ></Select>
                        </FormItem>
                        <FormItem
                            className="mx-1 whitespace-nowrap m-0 p-0 w-full"
                            style={{ margin: '0px', padding: '0px' }}

                            label="Select Month"

                        >

                            <Select size={"sm"} placeholder="Select Section " ></Select>
                        </FormItem>
                    </FormContainer>
                </motion.div>
            </div>




        </div >
    )
}
export default FeeReportHead