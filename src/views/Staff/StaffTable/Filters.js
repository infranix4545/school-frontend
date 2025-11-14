import { Button, FormContainer, FormItem, Input, Select } from "components/ui";
import React from "react";
import { HiOutlineSearch } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { setcheckBoxList } from "./store/dataSlice";
import DatePickerRange from "components/ui/DatePicker/DatePickerRange";

const Filters = ({ text, settext,setdate_range }) => {
  const dispatch = useDispatch();
  const colourOptions = [
    { value: "0", label: "All" },
    { value: "1", label: "Teaching" },
    { value: "2", label: "Non-Teaching" },
  ];
  const handleChange = (newValue, actionMeta) => {
    dispatch(setcheckBoxList(newValue?.value));
  };
  const checkBoxLists = useSelector(
    (state) => state.staffList.data.checkBoxLists
  );

  return (
    <div>
      <FormContainer className="grid grid-cols-2 gap-4">
        <FormItem
          label="Search Here"
          className="  m-0 whitespace-nowrap "
          style={{ margin: "0px" }}
        >
          <Input
            size="sm"
            value={text}
            onChange={(e) => {
              settext(e.target.value);
            }}
          />
        </FormItem>
        <FormItem
          label="Type"
          className="  m-0 whitespace-nowrap "
          style={{ margin: "0px" }}
        >
          <Select
            size="sm"
            placeholder="Please Select"
            className="mr-2"
            options={colourOptions}
            value={
              colourOptions.filter((el) => {
                return el.value == checkBoxLists;
              })[0]
            }
            onChange={handleChange}
          />
        </FormItem>
      </FormContainer>
      {/* <FormContainer className="grid grid-cols-2 gap-4 mt-3">
                <FormItem
                    label="Class/Section"
                    className="  m-0 whitespace-nowrap "
                    style={{ margin: '0px' }}
                >
                    <Input size="sm" />
                </FormItem>
                <FormItem
                    label="Name"
                    className="  m-0 whitespace-nowrap "
                    style={{ margin: '0px' }}
                >
                    <Input size="sm" />
                </FormItem>
            </FormContainer> */}
      <FormContainer className="grid grid-cols-3 gap-4 mt-3">
        <FormItem
          label="DOJ"
          className="  m-0 whitespace-nowrap col-span-2"
          style={{ margin: "0px" }}
        >
          <div className="flex justify-between items-center">
            {/* <Input type="date" size="sm" style={{ width: "45%" }} />
            <span>To</span>
            <Input type="date" size="sm" style={{ width: "45%" }} /> */}
            <DatePickerRange
              className="w-44"
              size="sm"
              placeholder="Select dates range"
              onChange={(e) => {
                console.log(e);
                setdate_range(e);
              }}
            />
          </div>
        </FormItem>
        <Button
          variant="solid"
          size="sm"
          type="button"
          className="mt-5 flex justify-center items-center"
        >
          <HiOutlineSearch size={18} />
          &nbsp;<span>Filter</span>
        </Button>
      </FormContainer>
    </div>
  );
};

export default Filters;
