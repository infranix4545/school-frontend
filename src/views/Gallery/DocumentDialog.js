import { Button, Dialog } from "components/ui";
import { useState } from "react";

const DocumentDialog = ({ title }) => {
  const [dialogIsOpen, setIsOpen] = useState(false);
  const openDialog = () => {
    setIsOpen(true);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpen(false);
  };
  //    const filePath = (file_list.length > 0) &&
  //     file_list.map((files_1, index) => { return (
  //     <div key={index} className="flex  m-2 py-2">
  //         <div className="flex" style={{ fontSize: "20px" }}>
  //           {files_1.name}
  //           <HiXCircle
  //             className="text-red-700 cursor-pointer "
  //             onClick={() => handleDeletedFiles(index)}
  //           />
  //         </div>
  //       </div>
  //     )})
  // const fileName = filePath.split('/').pop().replace(/\.[^/.]+$/, "").slice(0, -21);
  // console.log(fileName);

  return (
    <div className="mt-6">
      <span className="mt-5 ">
        {title?.length > 100 ? `${title?.substring(0, 100)}...` : title}
      </span>    
    </div>
  );
};

export default DocumentDialog;
