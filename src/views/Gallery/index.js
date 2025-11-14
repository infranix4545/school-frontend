import React, { forwardRef, useEffect, useState } from "react";
import { FormContainer, Button, hooks, Dialog } from "components/ui";
import * as Yup from "yup";
import GalleryPage from "./GalleryPage";
import GalleryTable from "./GalleryTable";
import { get_event_gallery_api } from "services/SchoolService";
import Upd_GalleryPage from "./Update_gallery_page";
import NavHeading from "utilities/NavHeading";
import Upd_media from "./Upload_media";

const { useUniqueId } = hooks;

const validationSchema = Yup.object().shape({
  name: Yup.string().required("Product Name Required"),
  price: Yup.number().required("Price Required"),
  stock: Yup.number().required("SKU Required"),
  category: Yup.string().required("Category Required"),
});

const Gallery = forwardRef((props, ref) => {
  const [dialogIsOpen, setIsOpen] = useState(false);
  const [media_dialog, setmedia_dialog] = useState(false);

  const openDialog = () => {
    setIsOpen(true);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
    setmedia_dialog(false);
    setupd_data([]);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpen(false);
    setmedia_dialog(false);
    setupd_data([]);
  };

  const { type, initialData, onFormSubmit, onDiscard, onDelete } = props;

  const newId = useUniqueId("product-");
  const [event_arr, setevent_arr] = useState([]);
  const [total, settotal] = useState(0);
  const [pageIndex, setpageIndex] = useState(1);
  const [pageSize, setpageSize] = useState(10);

  const table_props = {
    pageIndex,
    setpageIndex,
    pageSize,
    setpageSize,
  };

  const [upd_data, setupd_data] = useState([]);
  const [render_flag, setrender_flag] = useState(false);
  const [filterData, setfilterData] = useState({
    text: "",
  });

  const get_event_gallery = () => {
    get_event_gallery_api({
      filterData,
      pagingData: {
        offset: pageSize * pageIndex - pageSize,
        pageSize,
      },
    })
      .then((res) => {
        setevent_arr(res?.data?.rows);
        settotal(res?.data?.count);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    if (filterData.text) {
      const debounceTimeout = setTimeout(() => {
        get_event_gallery(); // Call the function after the 1 second delay
      }, 1000); // 1-second debounce for text filter

      return () => {
        clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
      };
    } else {
      // Call immediately if there is no text filter (page reload or other conditions)
      get_event_gallery();
    }
  }, [filterData, pageIndex, pageSize]);

  return (
    <>
      <NavHeading heading="MANAGE EVENTS" />
      <div>
        <div className="grid grid-cols-1">
          <div className="col-span-1">
            <GalleryTable
              table_props={table_props}
              total={total}
              settotal={settotal}
              setfilterData={setfilterData}
              filterData={filterData}
              setIsOpen={setIsOpen}
              setmedia_dialog={setmedia_dialog}
              upd_data={upd_data}
              setupd_data={setupd_data}
              get_event_gallery={get_event_gallery}
              event_arr={event_arr}
              setevent_arr={setevent_arr}
            />
          </div>
        </div>
      </div>
      <Dialog
        contentClassName="p-0 overflow-hidden z-0"
        closable={false}
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={700}
      >
        <div className="w-full">
          {upd_data.length > 0 && !media_dialog && (
            <Upd_GalleryPage
              onDialogClose={onDialogClose}
              setmedia_dialog={setmedia_dialog}
              setIsOpen={setIsOpen}
              get_event_gallery={get_event_gallery}
              initialData={upd_data[0]}
              setupd_data={setupd_data}
            />
          )}
          {media_dialog && upd_data.length > 0 && (
            <Upd_media
              onDialogClose={onDialogClose}
              setIsOpen={setIsOpen}
              setmedia_dialog={setmedia_dialog}
              get_event_gallery={get_event_gallery}
              initialData={upd_data[0]}
              setupd_data={setupd_data}
            />
          )}
          {upd_data.length == 0 && render_flag && (
            <GalleryPage
              setIsOpen={setIsOpen}
              onDialogClose={onDialogClose}
              setrender_flag={setrender_flag}
              setmedia_dialog={setmedia_dialog}
              render_flag={render_flag}
              get_event_gallery={get_event_gallery}
              upd_data={upd_data}
              setupd_data={setupd_data}
            />
          )}
          {upd_data.length == 0 && !render_flag && (
            <GalleryPage
              setIsOpen={setIsOpen}
              onDialogClose={onDialogClose}
              setmedia_dialog={setmedia_dialog}
              setrender_flag={setrender_flag}
              render_flag={render_flag}
              get_event_gallery={get_event_gallery}
              upd_data={upd_data}
              setupd_data={setupd_data}
            />
          )}
        </div>
      </Dialog>
    </>
  );
});

Gallery.defaultProps = {
  type: "edit",
  initialData: {
    id: "",
    name: "",
    productCode: "",
    img: "",
    imgList: [],
    category: "",
    price: 0,
    stock: 0,
    status: 0,
    costPerItem: 0,
    bulkDiscountPrice: 0,
    taxRate: 6,
    tags: [],
    brand: "",
    vendor: "",
    description: "",
  },
};

export default Gallery;
