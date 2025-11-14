import React, { useEffect } from "react";
import { Table, Button } from "components/ui";
import {
  HiOutlinePlus,
  HiMinus,
  HiOutlinePencil,
  HiOutlineXCircle,
  HiPencilAlt,
  HiTrash,
} from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { delete_class, get_classes } from "services/SchoolService";
import { setClasses } from "store/base/classSlice";
import OpenNotification from "utilities/ToastNotification";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { useLocation } from "react-router-dom";
import { check_permission, DELETE, EDIT, getPermissionsByPath } from "constants/app.constant";
const { Tr, Th, Td, THead, TBody } = Table;
const SectionTable = ({ setIsOpen, setupdate_data }) => {
  const dispatch = useDispatch();

  const class_data = useSelector((state) => state.base.class_data.classes);
  const delete_class_func = (id) => {
    delete_class({ id: id }).then((res) => {
      OpenNotification("success", "Deleted class successfully");
      dispatch(
        setClasses(
          class_data.filter((item) => {
            return item.id != id;
          })
        )
      );
    });
  };
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  return (
    // <div className="border overflow-y-auto" style={{ maxHeight: "75vh" }}>
    //   <Table className="">
    //     <THead>
    //       <Tr>
    //         <Th style={{ textAlign: "center", width: "10px" }}>#</Th>
    //         <Th style={{ textAlign: "start", width: "140px" }}>
    //           <span></span>Class
    //         </Th>
    //         <Th style={{ textAlign: "center" }}> Section</Th>
    //         <Th style={{ textAlign: "center", width: "80px" }}> Action</Th>
    //       </Tr>
    //     </THead>
    //     <TBody>
    //       {class_data.length > 0 &&
    //         class_data.map((item, index) => {
    //           const sections = item.class_sections_tables;
    //           return (
    //             <Tr key={index} className="bg-white">
    //               <Td
    //                 style={{
    //                   margin: "0px",
    //                   padding: "10px 0px",
    //                   textAlign: "center",
    //                 }}
    //               >
    //                 {index + 1}
    //               </Td>
    //               <Td
    //                 style={{
    //                   margin: "0px",
    //                   padding: "0px 0px 0px 20px",
    //                   textAlign: "start",
    //                 }}
    //               >
    //                 {item.class}
    //               </Td>
    //               <Td className="" style={{ margin: "0px", padding: "0px" }}>
    //                 <p
    //                   className=""
    //                   style={{ margin: "0px auto", textAlign: "center" }}
    //                 >
    //                   {sections.length > 0
    //                     ? sections.map((list, index) => {
    //                         if (index == sections.length - 1) {
    //                           return list.section;
    //                         } else {
    //                           return list.section + ", ";
    //                         }
    //                       })
    //                     : "No Sections"}
    //                 </p>
    //               </Td>
    //               <Td
    //                 style={{
    //                   margin: "0px",
    //                   padding: "0px",
    //                   textAlign: "center",
    //                 }}
    //               >
    //                 <Button
    //                   className="mb-1 border-0 mx-1 "
    //                   style={{
    //                     width: "25px",
    //                     height: "25px",
    //                     color: "#a2a2a2",
    //                   }}
    //                   // size="sm"
    //                   onClick={() => {
    //                     setupdate_data(item);
    //                     setIsOpen(true);
    //                   }}
    //                   icon={<HiPencilAlt />}
    //                 />
    //                 <Button
    //                   onClick={() => {
    //                     Openconfirm_dialog(
    //                       "Delete class",
    //                       "Do you want to delete this class?",
    //                       () => {
    //                         delete_class_func(item.id);
    //                       }
    //                     );
    //                   }}
    //                   className="mb-1 border-0 mx-1"
    //                   style={{
    //                     width: "25px",
    //                     height: "25px",
    //                     color: "#a2a2a2",
    //                   }}
    //                   // size="sm"
    //                   icon={<HiTrash />}
    //                 />
    //               </Td>
    //             </Tr>
    //           );
    //         })}
    //     </TBody>
    //   </Table>
    // </div>
    <div className="border max-h-[75vh] overflow-y-auto">
      <table className="min-w-full border-collapse">
        <thead className="sticky top-0 bg-white z-10">
          <tr>
            <th className="text-center w-[10px] py-2 border-b">#</th>
            <th className="text-start w-[140px] py-2 border-b px-3">Class</th>
            <th className="text-center py-2 border-b">Section</th>
            <th className="text-center w-[80px] py-2 border-b">Action</th>
          </tr>
        </thead>
        <tbody>
          {class_data.length > 0 &&
            class_data.map((item, index) => {
              const sections = [...item.class_sections_tables];
              const sortedSections = sections.sort((a, b) =>
                a.section.localeCompare(b.section)
              );
              return (
                <tr key={index} className="bg-white border-b">
                  <td className="text-center py-2 px-5">{index + 1}</td>
                  <td className="text-start pl-5 py-2 ">{item.class}</td>
                  <td className="text-center py-2">
                    <p className="m-0 text-center">
                      {sortedSections.length > 0
                        ? sortedSections.map((list, idx) =>
                          idx === sortedSections.length - 1
                            ? list.section
                            : list.section + ", "
                        )
                        : "No Sections"}
                    </p>
                  </td>
                  <td className="text-center py-2">
                    {check_permission(permissions, EDIT) && <Button
                      className="mb-1 border-0 mx-1"
                      style={{
                        width: "25px",
                        height: "25px",
                        color: "#a2a2a2",
                      }}
                      onClick={() => {
                        setupdate_data(item);
                        setIsOpen(true);
                      }}
                      icon={<HiPencilAlt />}
                    />}
                    {check_permission(permissions, DELETE) && <Button
                      onClick={() => {
                        Openconfirm_dialog(
                          "Delete class",
                          "Do you want to delete this class?",
                          () => {
                            delete_class_func(item.id);
                          }
                        );
                      }}
                      className="mb-1 border-0 mx-1"
                      style={{
                        width: "25px",
                        height: "25px",
                        color: "#a2a2a2",
                      }}
                      icon={<HiTrash />}
                    />
                    }
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
};

export default SectionTable;
