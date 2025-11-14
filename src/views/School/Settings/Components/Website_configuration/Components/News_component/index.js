import React, { useEffect, useState } from "react";
import News_table from "./Components/News_table";
import { HiOutlinePlus, HiX } from "react-icons/hi";
import { Dialog, Pagination, Select } from "components/ui";
import News_form from "./Components/News_form";
import { get_news_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";

const page_options = [
  { value: 5, label: "5 / page" },
  { value: 10, label: "10 / page" },
  { value: 15, label: "15 / page" },
  { value: 20, label: "20 / page" },
  { value: 30, label: "30 / page" },
];
const News_component = ({ db_name }) => {
  const [dialogIsOpen, setdialogIsOpen] = useState(false);
  const [state_data, setstate_data] = useState({
    title: "",
    news_date: "",
    news_img: "",
    description: "",
    image_name: "",
  });

  const upd_state_data = (key, value) => {
    setstate_data({
      ...state_data,
      [key]: value,
    });
  };

  const onDialogClose = () => {
    setdialogIsOpen(false);
    setstate_data({
      title: "",
      news_date: "",
      news_img: "",
      description: "",
      image_name: "",
    });
  };

  const openDialog = (el) => {
    setdialogIsOpen(true);
    resetStateData()
    if (el?.id > 0) {
      setstate_data({
        ...el,
        image_name: el.news_img,
      });
    }
  };

  const [news_arr, setnews_arr] = useState([]);
  const [pageSize, setPageSize] = useState(page_options[0].value);
  const [total_count, setcount] = useState(0);
  const [offset, setoffset] = useState(0);
  const onPageSelect = ({ value }) => {
    setpage(1);
    setoffset(0);
    setPageSize(value);
  };
  const [page, setpage] = useState(1);

  const onPaginationChange = (page) => {
    setpage(page);
    setoffset((page - 1) * pageSize);
  };

  const get_news = () => {
    const param = {
      limit: pageSize,
      offset: offset,
    };
    get_news_api(param)
      .then((res) => {
        if (res.data.status == 1) {
          setcount(res?.data?.totalCount);
          setnews_arr(res.data?.data);
        }
      })
      .catch((err) => {
        console.log({ err });
        OpenNotification("danger", "Some error occurred!!");
      });
  };

  useEffect(get_news, [pageSize, offset]);
  const resetStateData = () => {
    setstate_data({
      title: "",
      news_date: "",
      news_img: "",
      description: "",
      image_name: "",
    });
  };

  return (
    <div className="w-full">
      <div className="w-full flex justify-between items-center px-4 py-1">
        {/* <b style={{ fontSize: '20px' }}>News Table</b> */}
        {/* <div className='p-1 rounded border bg-white'>
                    <HiOutlinePlus
                        onClick={openDialog}
                        cursor={'pointer'}
                        size={25}
                    />
                </div> */}
      </div>
      <div className="px-4 py-1">
        <News_table
          openDialog={openDialog}
          resetStateData={resetStateData}
          db_name={db_name}
          upd_state_data={upd_state_data}
          news_arr={news_arr}
          setnews_arr={setnews_arr}
          get_news={get_news}
          setpage={setpage}
          setoffset={setoffset}

        />
      </div>
      <div
        className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
        style={{
          position: "fixed",
          bottom: "0px",
          right: "16px",
          width: "80.3%",
        }}
      >
        <Pagination
          pageSize={pageSize}
          total={parseInt(total_count)}
          onChange={onPaginationChange}
        />
        <div style={{ minWidth: 120 }}>
          <Select
            menuPlacement="top"
            size="sm"
            isSearchable={false}
            defaultValue={page_options[0]}
            options={page_options}
            onChange={(selected) => onPageSelect(selected)}
          />
        </div>
      </div>
      <Dialog
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={650}
        height={630}
        contentClassName="p-0 overflow-hidden"
        closable={false}
      >
        <div style={{ width: "100%" }}>
          <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
            <h5 className="">
              {state_data?.id > 0 ? "Update news article" : "Add news"}
            </h5>
            <h5 className="flex items-center justify-center cursor-pointer">
              <HiX onClick={onDialogClose} />
            </h5>
          </div>
          <News_form
            get_news={get_news}
            upd_state_data={upd_state_data}
            state_data={state_data}
            db_name={db_name}
            onDialogClose={onDialogClose}
            resetStateData={resetStateData}
          />
        </div>
      </Dialog>
    </div>
  );
};

export default News_component;
