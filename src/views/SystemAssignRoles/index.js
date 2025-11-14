// import { Avatar, Button, Card, Checkbox, Dialog, Input, Select, Tabs } from "components/ui";
// import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import React, { useEffect, useState } from "react";
// import { HiOutlineUser, HiSearch } from "react-icons/hi";
// import { useSelector } from "react-redux";
// import { add_system_role_type_api, create_system_role_menu_api, create_user_role_menu_api, get_menus_api, get_system_role_menu_api, get_system_roles_api, staff_search_api } from "services/SchoolService";
// import { get_staff_img_name } from "utilities/getst_img_name";
// import NavHeading from "utilities/NavHeading";
// import CryptoJS from "crypto-js";
// import OpenNotification from "utilities/ToastNotification";
// import TabList from "components/ui/Tabs/TabList";
// import TabNav from "components/ui/Tabs/TabNav";
// import VerticalMenuIcon from "components/template/VerticalMenuContent/VerticalMenuIcon";
// import doodle_role_bg from "../../assets/images/doodle_role_bg.png";

// const SystemAssignRoles = () => {
//     const [checkedItems, setCheckedItems] = useState({});

//     // const handleCheckboxChange = (checkedValues) => {
//     //     setCheckedItems(checkedValues);
//     // };

//     // Recursive function to render menu and submenus
//     const permissionsMap = {
//         "1": "Edit",
//         "2": "Del",
//         "3": "Toggle",
//         "4": "PDF",
//         "5": "XLS",
//         "6": "CancelFee"
//     };



//     // const handleCheckboxChange = (parentId, menuId, value, type) => {
//     //     setCheckedItems((prev) => {
//     //         // Get parent menu selections
//     //         const parentSelections = prev[parentId] || { menu_name: "", sub_menus: [] };

//     //         // Find if this submenu already exists
//     //         let subMenus = [...parentSelections.sub_menus];
//     //         let submenuIndex = subMenus.findIndex((sub) => sub.id === menuId);

//     //         if (type === "submenu") {
//     //             // Toggle submenu selection
//     //             if (submenuIndex !== -1) {
//     //                 subMenus.splice(submenuIndex, 1); // Remove submenu if already selected
//     //             } else {
//     //                 subMenus.push({ id: menuId, name: value, permissions: [] }); // Add submenu
//     //             }
//     //         } else if (type === "permission") {
//     //             if (submenuIndex !== -1) {
//     //                 let updatedPermissions = [...subMenus[submenuIndex].permissions];

//     //                 if (updatedPermissions.includes(value)) {
//     //                     updatedPermissions = updatedPermissions.filter((perm) => perm !== value); // Remove permission
//     //                 } else {
//     //                     updatedPermissions.push(value); // Add permission
//     //                 }

//     //                 subMenus[submenuIndex].permissions = updatedPermissions;
//     //             }
//     //         }

//     //         return {
//     //             ...prev,
//     //             [parentId]: { ...parentSelections, sub_menus: subMenus },
//     //         };
//     //     });
//     // };
//     // const handleCheckboxChange = (parentId, menuId, value, type) => {
//     //     setCheckedItems((prev) => {
//     //         const parentSelections = prev[parentId] || { menu_name: "", sub_menus: [] };
//     //         let subMenus = [...parentSelections.sub_menus];
//     //         let submenuIndex = subMenus.findIndex((sub) => sub.id === menuId);

//     //         if (type === "submenu") {
//     //             // If submenu is checked, add all permissions; if unchecked, remove it
//     //             if (submenuIndex !== -1) {
//     //                 subMenus.splice(submenuIndex, 1);
//     //             } else {
//     //                 const fullPermissions = Object.keys(permissionsMap); // Get all available permissions
//     //                 subMenus.push({ id: menuId, name: value, permissions: fullPermissions }); // Add submenu with all permissions
//     //             }
//     //         } else if (type === "permission") {
//     //             if (submenuIndex !== -1) {
//     //                 let updatedPermissions = [...subMenus[submenuIndex].permissions];

//     //                 if (updatedPermissions.includes(value)) {
//     //                     updatedPermissions = updatedPermissions.filter((perm) => perm !== value); // Remove permission
//     //                 } else {
//     //                     updatedPermissions.push(value); // Add permission
//     //                 }

//     //                 subMenus[submenuIndex].permissions = updatedPermissions;

//     //                 // Ensure submenu is checked if any permission is selected
//     //                 if (updatedPermissions.length > 0) {
//     //                     subMenus[submenuIndex].checked = true;
//     //                 }
//     //             } else {
//     //                 // If the permission is checked for an unselected submenu, select the submenu first
//     //                 subMenus.push({ id: menuId, name: value, permissions: [value] });
//     //             }
//     //         }

//     //         return {
//     //             ...prev,
//     //             [parentId]: { ...parentSelections, sub_menus: subMenus },
//     //         };
//     //     });
//     // };
//     // const handleCheckboxChange = (parentId, menuId, value, type) => {
//     //     setCheckedItems((prev) => {
//     //         const parentSelections = prev[parentId] || { menu_name: "", sub_menus: [] };
//     //         let subMenus = [...parentSelections.sub_menus];
//     //         let submenuIndex = subMenus.findIndex((sub) => sub.id === menuId);

//     //         if (type === "submenu") {
//     //             if (submenuIndex !== -1) {
//     //                 // If unchecked, remove submenu
//     //                 subMenus.splice(submenuIndex, 1);
//     //             } else {
//     //                 // Add submenu but do not add any permissions by default
//     //                 subMenus.push({ id: menuId, name: value, permissions: [] });
//     //             }
//     //         } else if (type === "permission") {
//     //             if (submenuIndex !== -1) {
//     //                 let updatedPermissions = [...subMenus[submenuIndex].permissions];

//     //                 if (updatedPermissions.includes(value)) {
//     //                     updatedPermissions = updatedPermissions.filter((perm) => perm !== value);
//     //                 } else {
//     //                     updatedPermissions.push(value);
//     //                 }

//     //                 subMenus[submenuIndex].permissions = updatedPermissions;

//     //                 // Remove submenu if no permissions are selected
//     //                 if (updatedPermissions.length === 0) {
//     //                     subMenus.splice(submenuIndex, 1);
//     //                 }
//     //             } else {
//     //                 // Add submenu with the selected permission
//     //                 subMenus.push({ id: menuId, name: value, permissions: [value] });
//     //             }
//     //         }

//     //         return {
//     //             ...prev,
//     //             [parentId]: { ...parentSelections, sub_menus: subMenus },
//     //         };
//     //     });
//     // };
//     const handleCheckboxChange = (parentId, menuId, value, type) => {
//         console.log("==== Checkbox Changed ====");
//         console.log("Parent ID:", parentId);
//         console.log("Menu ID:", menuId);
//         console.log("Value (name or permission):", value);
//         console.log("Type:", type);

//         setCheckedItems((prev) => {
//             const parentSelections = prev[parentId] || { menu_name: "", sub_menus: [] };
//             let subMenus = [...parentSelections.sub_menus];

//             console.log("Existing subMenus:", subMenus);

//             let submenuIndex = subMenus.findIndex((sub) => sub.id === menuId);
//             console.log("submenuIndex:", submenuIndex);

//             const allPermissions = Object.keys(permissionsMap);
//             console.log("All Permissions:", allPermissions);

//             if (type === "submenu") {
//                 if (submenuIndex !== -1) {
//                     console.log("Submenu already selected. Removing it and its permissions...");
//                     subMenus.splice(submenuIndex, 1); // Remove it entirely
//                 } else {
//                     console.log("Submenu not selected yet. Adding it with all permissions...");
//                     subMenus.push({
//                         id: menuId,
//                         name: value,
//                         permissions: [...allPermissions],
//                     });
//                 }
//             }

//             if (type === "permission") {
//                 console.log("Toggling a permission...");

//                 if (submenuIndex !== -1) {
//                     let currentSubmenu = subMenus[submenuIndex];
//                     let updatedPermissions = [...currentSubmenu.permissions];
//                     console.log("Current permissions before toggle:", updatedPermissions);

//                     if (updatedPermissions.includes(value)) {
//                         updatedPermissions = updatedPermissions.filter((perm) => perm !== value);
//                         console.log(`Removed permission '${value}'`);
//                     } else {
//                         updatedPermissions.push(value);
//                         console.log(`Added permission '${value}'`);
//                     }

//                     if (updatedPermissions.length === 0) {
//                         console.log("No permissions left. Removing submenu...");
//                         subMenus.splice(submenuIndex, 1);
//                     } else {
//                         subMenus[submenuIndex].permissions = updatedPermissions;
//                         console.log("Updated permissions:", updatedPermissions);
//                     }
//                 } else {
//                     console.log("Submenu not found. Creating new with selected permission...");
//                     subMenus.push({
//                         id: menuId,
//                         name: value,
//                         permissions: [value],
//                     });
//                 }
//             }

//             const updated = {
//                 ...prev,
//                 [parentId]: {
//                     ...parentSelections,
//                     sub_menus: subMenus,
//                 },
//             };

//             console.log("Updated Checked Items for parent:", updated[parentId]);
//             return updated;
//         });
//     };




//     // const renderMenu = (menu, parentId = null) => (
//     //     <div key={menu?.id} className="bg-red border border-gray-200 rounded-lg p-4 mb-2">
//     //         <h3 className="font-semibold text-lg text-gray-800 mb-2">{menu?.menu_name?.toUpperCase()}</h3>

//     //         {menu?.sub_menu.map((sub) => (
//     //             <div key={sub?.id} className="ml-4 p-1">
//     //                 {/* Sub Menu Checkbox */}
//     //                 <Checkbox
//     //                     checked={checkedItems[menu.id]?.sub_menus?.some((item) => item.id === sub.id)}
//     //                     onChange={() => handleCheckboxChange(menu.id, sub.id, sub.menu_name, "submenu")}
//     //                     className="text-gray-700"
//     //                 >
//     //                     {sub?.menu_name}
//     //                 </Checkbox>

//     //                 {/* Permissions */}
//     //                 {sub?.permissions?.length > 0 && (
//     //                     <div className="grid grid-cols-3 m-1 ml-5">
//     //                         {sub.permissions.map((perm) => (
//     //                             <Checkbox
//     //                                 key={perm}
//     //                                 checked={checkedItems[menu.id]?.sub_menus?.find((s) => s.id === sub.id)?.permissions?.includes(perm)}
//     //                                 onChange={() => handleCheckboxChange(menu.id, sub.id, perm, "permission")}
//     //                                 className="text-gray-700"
//     //                             >
//     //                                 {permissionsMap[perm]}
//     //                             </Checkbox>
//     //                         ))}
//     //                     </div>
//     //                 )}

//     //                 {/* Recursive Rendering of Nested Sub Menus */}
//     //                 {sub?.sub_menu?.length > 0 && (
//     //                     <div className="ml-4 border-l pl-4">{renderMenu(sub, menu.id)}</div>
//     //                 )}
//     //             </div>
//     //         ))}
//     //     </div>
//     // );
//     // -------------------------------------------------

//     // const renderMenu = (menu, parentId = null) => {


//     //     return (
//     //         <div key={menu?.id} className="px-0 mb-2">
//     //             {(menu?.id != 41 && menu?.id != 42 && menu?.id != 60) ? (
//     //                 <div className="flex items-center gap-2 mb-2">
//     //                     {menu.icon && <VerticalMenuIcon icon={menu.icon} />}
//     //                     <h3 className="font-semibold text-[16px] text-[#000000]">
//     //                         {menu?.menu_name?.toUpperCase()}
//     //                     </h3>
//     //                 </div>
//     //             ) : null}

//     //             {menu?.id == 41 ? ( // If the menu is Reports (id = 41), show it in a grid layout
//     //                 <div className="flex flex-row gap-10">
//     //                     {/* Column for Exam */}
//     //                     <div className="p-2">
//     //                         <h3 className="font-bold text-lg text-[#000] mb-2 ml-8">EXAM</h3>
//     //                         {menu?.sub_menu
//     //                             .filter((sub) => sub.menu_name.toLowerCase().includes("exam"))
//     //                             .map((sub) => renderSubMenu(sub, menu))}
//     //                     </div>

//     //                     {/* Column for Fee */}
//     //                     <div className="p-2">
//     //                         <h3 className="font-bold text-lg text-[#000] mb-2 ml-8">FEE</h3>
//     //                         {menu?.sub_menu
//     //                             .filter((sub) => sub.menu_name.toLowerCase().includes("fee"))
//     //                             .map((sub) => renderSubMenu(sub, menu))}
//     //                     </div>
//     //                 </div>
//     //             ) : (
//     //                 // Default rendering for other menus
//     //                 menu?.sub_menu.map((sub) => renderSubMenu(sub, menu))
//     //             )}
//     //         </div>
//     //     );

//     // }
//     // // Helper function to render submenus
//     // const renderSubMenu = (sub, menu) => (
//     //     <div key={sub?.id} className={`${sub?.sub_menu?.length > 0 ? 'ml-0' : 'ml-8'} p-1`}>
//     //         {/* {sub?.sub_menu?.length == 0 && <Checkbox
//     //             checked={checkedItems[menu.id]?.sub_menus?.some((item) => item.id === sub.id)}
//     //             onChange={() => handleCheckboxChange(menu.id, sub.id, sub.menu_name, "submenu")}
//     //             className="text-gray-700"
//     //         >
//     //             <p className="text-[#4D5566] text-[15px] font-semi-bold ml-1 mb-2">{sub?.menu_name}</p>
//     //         </Checkbox>
//     //         } */}
//     //         {sub?.sub_menu?.length == 0 && (
//     //             <div
//     //                 style={{
//     //                     display: "flex",
//     //                     flexDirection: "column", // Stack items vertically
//     //                     // alignItems: "center",
//     //                     position: "relative"
//     //                 }}
//     //             >
//     //                 <Checkbox
//     //                     checked={checkedItems[menu.id]?.sub_menus?.some((item) => item.id == sub.id)}
//     //                     onChange={() => handleCheckboxChange(menu.id, sub.id, sub.menu_name, "submenu")}
//     //                     style={{ zIndex: 10 }} // Ensures checkbox is on top
//     //                 >
//     //                     <p className="text-[#4D5566] text-[15px] font-semi-bold ml-1 mb-2">{sub?.menu_name}</p>
//     //                 </Checkbox>

//     //                 {/* Vertical connecting line */}
//     //                 {(menu?.id === 42 || menu?.id === 60) && (
//     //                     <div
//     //                         style={{
//     //                             width: "1px", // Vertical line thickness
//     //                             height: "120%", // Adjust height as needed
//     //                             backgroundColor: "#d1d5db", // Light gray color
//     //                             marginTop: "4px", // Space between checkbox and line
//     //                             position: "absolute",
//     //                             top: 20,
//     //                             left: "4%"
//     //                         }}
//     //                     />
//     //                 )}

//     //             </div>
//     //         )}

//     //         {sub?.permissions?.length > 0 && (
//     //             <div className="flex flex-row ml-4 my-1">
//     //                 {sub.permissions.map((perm) => (
//     //                     <Checkbox
//     //                         key={perm}
//     //                         checked={checkedItems[menu.id]?.sub_menus?.find((s) => s.id === sub.id)?.permissions?.includes(perm)}
//     //                         onChange={() => handleCheckboxChange(menu.id, sub.id, perm, "permission")}
//     //                         className="text-gray-700 ml-4"
//     //                     >
//     //                         <p className="text-[#4D5566] text-[14px] font-bold">{permissionsMap[perm]}</p>
//     //                     </Checkbox>
//     //                 ))}
//     //             </div>
//     //         )}
//     //         {/* className="border-l" */}
//     //         {sub?.sub_menu?.length > 0 && (
//     //             <div >{renderMenu(sub, menu.id)}</div>
//     //         )}
//     //     </div>
//     // );

//     // ---------------------------------------------------



//     const renderMenu = (menu, parentId = null) => {


//         return (
//             <div key={menu?.id} className="px-0 mb-1">
//                 {/* {(menu?.id != 41 && menu?.id != 42 && menu?.id != 57) ? ( */}
//                 <div className="flex items-center gap-1 mb-1">
//                     {menu.icon && <VerticalMenuIcon icon={menu.icon} />}
//                     <h3 className="font-semibold text-[16px] text-[#000000]">
//                         {menu?.menu_name?.toUpperCase()}
//                     </h3>
//                 </div>
//                 {/* ) : null} */}

//                 {menu?.id == 41 ? ( // If the menu is Reports (id = 41), show it in a grid layout
//                     <div className="flex flex-row gap-10">
//                         {/* Column for Exam */}
//                         <div className="">
//                             {/* <h3 className="font-bold text-lg text-[#000] mb-2 ml-8">EXAM</h3> */}
//                             {menu?.sub_menu
//                                 .filter((sub) => sub.menu_name.toLowerCase().includes("exam"))
//                                 .map((sub) => renderSubMenu(sub, menu))}
//                         </div>

//                         {/* Column for Fee */}
//                         <div className="">
//                             {/* <h3 className="font-bold text-lg text-[#000] mb-2 ml-8">FEE</h3> */}
//                             {menu?.sub_menu
//                                 .filter((sub) => sub.menu_name.toLowerCase().includes("fee"))
//                                 .map((sub) => renderSubMenu(sub, menu))}
//                         </div>
//                     </div>
//                 ) : (
//                     // Default rendering for other menus
//                     menu?.sub_menu.map((sub) => renderSubMenu(sub, menu))
//                 )}
//             </div>
//         );

//     }
//     // Helper function to render submenus
//     const renderSubMenu = (sub, menu) => {
//         const subMenus = checkedItems[menu.id]?.sub_menus || [];
//         const selectedSub = subMenus.find((s) => s.id === sub.id);
//         const isSubMenuChecked = !!selectedSub;

//         return (
//             <div key={sub?.id} className={`${sub?.sub_menu?.length > 0 ? 'ml-8' : 'ml-2'} p-1`}>
//                 {sub?.sub_menu?.length === 0 && (
//                     <div
//                         style={{
//                             display: "flex",
//                             flexDirection: "column",
//                             position: "relative"
//                         }}
//                     >
//                         <Checkbox
//                             checked={isSubMenuChecked}
//                             onChange={() =>
//                                 handleCheckboxChange(menu.id, sub.id, sub.menu_name, "submenu")
//                             }
//                             style={{ zIndex: 10 }}
//                         >
//                             <p className="text-[#4D5566] text-[15px] font-semi-bold ml-1 mb-1">
//                                 {sub?.menu_name}
//                             </p>
//                         </Checkbox>

//                         {(menu?.id === 42 || menu?.id === 57) && (
//                             <div
//                                 style={{
//                                     width: "1px",
//                                     height: "135%",
//                                     backgroundColor: "#d1d5db",
//                                     marginTop: "4px",
//                                     position: "absolute",
//                                     top: 17,
//                                     left: "4%"
//                                 }}
//                             />
//                         )}
//                     </div>
//                 )}

//                 {/* Always show permissions, but visually unchecked if submenu not checked */}
//                 {sub?.permissions?.length > 0 && (
//                     <div className="flex flex-row ml-4 mb-2">
//                         {sub.permissions.map((perm) => (
//                             <Checkbox
//                                 key={perm}
//                                 checked={
//                                     isSubMenuChecked &&
//                                     selectedSub?.permissions?.includes(perm)
//                                 }
//                                 onChange={() =>
//                                     handleCheckboxChange(menu.id, sub.id, perm, "permission")
//                                 }
//                                 className="text-gray-700 ml-4"
//                                 style={{ transform: "scale(0.85)" }}
//                             >
//                                 <p className="text-[#4D5566] text-[12px] font-bold">
//                                     {permissionsMap[perm]}
//                                 </p>
//                             </Checkbox>
//                         ))}
//                     </div>
//                 )}

//                 {sub?.sub_menu?.length > 0 && <div>{renderMenu(sub, menu.id)}</div>}
//             </div>
//         );
//     };





//     const [selectedEmployee, setSelectedEmployee] = useState(null);
//     const [emp_id, setemp_id] = useState()

//     const get_staff_search = () => {
//         if (emp_id == null || emp_id == undefined) {
//             return
//         }
//         const params = {
//             staff_id: emp_id
//         }
//         staff_search_api(params).then((res) => {

//             setSelectedEmployee(res?.data?.staff_data)
//             setCheckedItems(res?.data?.staff_menu)
//         }).catch((err) => {
//             console.error(err);

//         })
//     }
//     // useEffect(() => {
//     //     document.getElementById("emp_reg_input").focus();
//     // }, []);
//     const enterKeyPressed = (event) => {
//         if (event.charCode === 13 && emp_id != 0) {
//             get_staff_search();
//             return true;
//         }
//         return false;
//     };
//     const { user } = useSelector((state) => state?.auth);
//     const parsed_user_data = user
//         ? JSON.parse(
//             CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//                 CryptoJS.enc.Utf8
//             )
//         )
//         : {};
//     const db_name = parsed_user_data?.db_name;
//     const [menus_data, setmenus_data] = useState()
//     const [role_list, setrole_list] = useState([])
//     const get_data = () => {
//         get_menus_api().then((res) => {
//             setmenus_data(res?.data?.data)
//         }).catch((err) => {
//             console.error(err);

//         })
//         get_system_roles_api().then((res) => {
//             setrole_list(res?.data?.data?.map((item) => {
//                 return {
//                     value: item?.role_id,
//                     label: item?.role_name
//                 }
//             }))
//         }).catch((err) => {
//             console.error(err);

//         })
//     }
//     useEffect(() => {
//         get_data()
//     }, [])
//     function buildMenuTree(menuItems, parentId = 0) {
//         return menuItems
//             ?.filter(item => item?.parent_id === parentId)
//             ?.map(item => ({
//                 id: item?.id,
//                 menu_name: item?.menu_name,
//                 permissions: (item?.permissions && item?.permissions.trim() !== "" && item?.permissions !== "[]")
//                     ? item?.permissions?.split(',')
//                     : null, // Store null if permissions are empty or contain just ['']
//                 icon: item?.icon,
//                 sub_menu: buildMenuTree(menuItems, item?.id) // Recursively find sub-menus
//             }));
//     }

//     // let records = [];

//     // // Iterate over session_data to extract menu_id, sub_menu IDs, and permissions
//     // for (const menuId in checkedItems) {
//     //     if (checkedItems.hasOwnProperty(menuId)) {
//     //         const menu = checkedItems[menuId];
//     //         menu.sub_menus.forEach((subMenu) => {
//     //             if (subMenu.permissions.length > 0) {
//     //                 subMenu.permissions.forEach((permission) => {
//     //                     records.push({
//     //                         user_id: 1, // Assuming user_id is in the request
//     //                         menu_id: parseInt(menuId),
//     //                         permissions: permission,
//     //                     });
//     //                 });
//     //             } else {
//     //                 // Store sub_menu without permissions if necessary
//     //                 records.push({
//     //                     user_id: 1,
//     //                     menu_id: parseInt(menuId),
//     //                     permissions: "", // No permissions assigned
//     //                 });
//     //             }
//     //         });
//     //     }
//     // }
//     // const extractMenuPermissions = (session_data) => {
//     //     let records = [];

//     //     for (const parentId in session_data) {
//     //         if (session_data.hasOwnProperty(parentId)) {
//     //             const menu = session_data[parentId];

//     //             menu.sub_menus.forEach((subMenu) => {
//     //                 let existingRecord = records.find(
//     //                     (record) => record.menu_id === subMenu.id && record.parent_id === parseInt(parentId)
//     //                 );

//     //                 if (existingRecord) {
//     //                     // Append new permissions to existing record
//     //                     if (subMenu.permissions.length > 0) {
//     //                         existingRecord.permissions = [
//     //                             ...new Set([...existingRecord.permissions, ...subMenu.permissions])
//     //                         ].join(",");
//     //                     }
//     //                 } else {
//     //                     // Create a new record
//     //                     records.push({
//     //                         menu_id: subMenu.id,
//     //                         sub_menu_id: subMenu.id,
//     //                         parent_id: parseInt(parentId),
//     //                         permissions: subMenu.permissions.length > 0 ? subMenu.permissions.join(",") : null,
//     //                         user_id: selectedEmployee?.value
//     //                     });
//     //                 }
//     //             });
//     //         }
//     //     }

//     //     return records;
//     // };



//     // console.log(extractMenuPermissions(checkedItems));
//     // function buildMenuTree(menuItems, parentId = 0) {
//     //     return menuItems
//     //         ?.filter(item => item?.parent_id === parentId)
//     //         ?.map(item => ({
//     //             id: item?.id,
//     //             menu_name: item?.menu_name,
//     //             permissions: (item?.permissions && item.permissions.trim() !== "" && item.permissions !== "[]") 
//     //                 ? item.permissions.split(',') 
//     //                 : null, // Store null if permissions are empty or contain just ['']
//     //             icon: item?.icon,
//     //             sub_menu: buildMenuTree(menuItems, item?.id) // Recursively find sub-menus
//     //         }));
//     // }


//     let records = [];

//     // Iterate over session_data to extract menu_id, sub_menu IDs, and permissions
//     for (const menuId in checkedItems) {
//         if (checkedItems.hasOwnProperty(menuId)) {
//             const menu = checkedItems[menuId];
//             menu.sub_menus.forEach((subMenu) => {
//                 if (subMenu.permissions.length > 0) {
//                     subMenu.permissions.forEach((permission) => {
//                         records.push({
//                             user_id: 1, // Assuming user_id is in the request
//                             menu_id: parseInt(menuId),
//                             permissions: permission,
//                         });
//                     });
//                 } else {
//                     // Store sub_menu without permissions if necessary
//                     records.push({
//                         user_id: 1,
//                         menu_id: parseInt(menuId),
//                         permissions: "", // No permissions assigned
//                     });
//                 }
//             });
//         }
//     }
//     const extractMenuPermissions = (session_data) => {
//         let records = [];

//         for (const parentId in session_data) {
//             if (session_data.hasOwnProperty(parentId)) {
//                 const menu = session_data[parentId];

//                 menu.sub_menus.forEach((subMenu) => {
//                     let existingRecord = records.find(
//                         (record) => record.menu_id === subMenu.id && record.parent_id === parseInt(parentId)
//                     );

//                     if (existingRecord) {
//                         // Append new permissions to existing record
//                         if (subMenu.permissions.length > 0) {
//                             existingRecord.permissions = [
//                                 ...new Set([...existingRecord.permissions, ...subMenu.permissions])
//                             ].join(",");
//                         }
//                     } else {
//                         // Create a new record
//                         records.push({
//                             menu_id: subMenu.id,
//                             sub_menu_id: subMenu.id,
//                             parent_id: parseInt(parentId),
//                             permissions: subMenu.permissions.length > 0 ? subMenu.permissions.join(",") : null,
//                             user_id: selectedEmployee?.value
//                         });
//                     }
//                 });
//             }
//         }

//         return records;
//     };



//     // console.log(extractMenuPermissions(checkedItems));
//     function processPermissions(menus, userPermissions) {
//         const validMenus = new Map();

//         // Store valid menus and their permissions
//         menus.forEach(menu => {
//             validMenus.set(menu.id, menu.permissions ? menu.permissions.split(",") : []);
//         });

//         const validPermissions = [];
//         const invalidPermissions = [];

//         userPermissions.forEach(userPerm => {
//             if (!validMenus.has(userPerm.menu_id)) {
//                 // If menu_id is not found, push to invalid with null permissions
//                 invalidPermissions.push({ ...userPerm, permissions: null });
//                 return;
//             }

//             if (userPerm.permissions) {
//                 const userPermArray = userPerm.permissions.split(",");
//                 const validMenuPermissions = validMenus.get(userPerm.menu_id);
//                 const filteredPermissions = userPermArray.filter(p => validMenuPermissions.includes(p));

//                 if (filteredPermissions.length === 0) {
//                     // If no valid permissions remain, move to invalid with null permissions
//                     invalidPermissions.push({ ...userPerm, permissions: null });
//                 } else {
//                     // Store valid permissions
//                     validPermissions.push({ ...userPerm, permissions: filteredPermissions.join(",") });
//                 }
//             } else {
//                 // If no permissions exist, keep it valid with null permissions
//                 validPermissions.push({ ...userPerm, permissions: null });
//             }
//         });

//         // Merge valid and invalid lists
//         return [...validPermissions, ...invalidPermissions];
//     }
//     const save_data = () => {
//         const dummy = extractMenuPermissions(checkedItems).map((item) => {
//             return {
//                 user_id: selectedEmployee?.value,
//                 menu_id: item?.menu_id,
//                 permissions: item?.permissions
//             }
//         })
//         const param = {
//             user_role: processPermissions(menus_data, dummy),
//             user_id: selectedEmployee?.value
//         }

//         create_system_role_menu_api(param).then((res) => {
//             if (res) {
//                 OpenNotification("success", "Role Creaetd Successfully!")
//             }

//         }).catch((err) => {
//             console.error(err);

//         })
//     }
//     function processPermissions(menus, userPermissions) {
//         const validMenus = new Map();

//         // Store valid menus and their permissions
//         menus.forEach(menu => {
//             validMenus.set(menu.id, menu.permissions ? menu.permissions.split(",") : []);
//         });

//         const validPermissions = [];
//         const invalidPermissions = [];

//         userPermissions.forEach(userPerm => {
//             if (!validMenus.has(userPerm.menu_id)) {
//                 // If menu_id is not found, push to invalid with null permissions
//                 invalidPermissions.push({ ...userPerm, permissions: null });
//                 return;
//             }

//             if (userPerm.permissions) {
//                 const userPermArray = userPerm.permissions.split(",");
//                 const validMenuPermissions = validMenus.get(userPerm.menu_id);
//                 const filteredPermissions = userPermArray.filter(p => validMenuPermissions.includes(p));

//                 if (filteredPermissions.length === 0) {
//                     // If no valid permissions remain, move to invalid with null permissions
//                     invalidPermissions.push({ ...userPerm, permissions: null });
//                 } else {
//                     // Store valid permissions
//                     validPermissions.push({ ...userPerm, permissions: filteredPermissions.join(",") });
//                 }
//             } else {
//                 // If no permissions exist, keep it valid with null permissions
//                 validPermissions.push({ ...userPerm, permissions: null });
//             }
//         });

//         // Merge valid and invalid lists
//         return [...validPermissions, ...invalidPermissions];
//     }



//     const get_checked_data = (user_id) => {
//         if (user_id) {
//             const param = {
//                 user_id: user_id
//             }
//             get_system_role_menu_api(param).then((res) => {
//                 setCheckedItems(res?.data)
//             }).catch((err) => {
//                 console.error(err);

//             })
//         }
//     }
//     const [activeTab, setActiveTab] = useState("1");


//     function findMenuByName(menuList, menu_id) {
//         for (const menu of menuList) {
//             if (menu.id == menu_id) {
//                 return menu;
//             }
//             if (menu.sub_menu && menu.sub_menu.length > 0) {
//                 const found = findMenuByName(menu.sub_menu, menu_id);
//                 if (found) {
//                     return found;
//                 }
//             }
//         }
//         return null;
//     }
//     // console.log(buildMenuTree?.(menus_data));
//     // console.log([findMenuByName(buildMenuTree?.(menus_data), activeTab)]);
//     const isIdPresent = (menu) => {
//         if (checkedItems.hasOwnProperty(menu.id)) {
//             return true;
//         }
//         return menu?.sub_menu?.some(sub => checkedItems.hasOwnProperty(sub.id));
//     };


//     const [dialogIsOpen, setIsOpen] = useState(false)

//     const openDialog = () => {
//         setIsOpen(true)
//     }

//     const onDialogClose = (e) => {
//         console.log('onDialogClose', e)
//         setIsOpen(false)
//     }


//     const [role_type, setrole_type] = useState()
//     const onDialogOk = () => {
//         const param = {
//             role_name: role_type
//         }
//         add_system_role_type_api(param).then((res) => {
//             setrole_list([...role_list, { label: role_type, value: res?.data?.data?.role_id, }])
//             setIsOpen(false)
//             setSelectedEmployee({ label: role_type, value: res?.data?.data?.role_id, })
//             get_checked_data(res?.data?.data?.role_id);

//         }).catch((err) => {
//             console.error(err);

//         })
//     }
//     // console.log("checkedItems", checkedItems);
//     // console.log("buildMenuTree(menus_data)", buildMenuTree(menus_data));

//     return (
//         <>
//             <div>
//                 <NavHeading heading="SYSTEM ACCESS ROLE" />
//                 <div>
//                     <div
//                         style={{
//                             background: "#f5f5fb",
//                             borderTop: "1px solid #E2E2E2",
//                             borderBottom: "1px solid #E2E2E2",
//                         }}
//                         className="flex items-center justify-between flex-wrap  pl-5 py-2 "
//                     >
//                         <div className="flex  ">
//                             <div className="max-w-[300px] flex items-center gap-2">
//                                 <div className="max-w-[300px] relative">
//                                     <Select
//                                         placeholder="Please Select"
//                                         options={[...role_list, { label: "➕ Add Role", value: "add_user", isAddUser: true }]}
//                                         value={selectedEmployee}
//                                         onChange={(e) => {
//                                             if (e?.value === "add_user") {
//                                                 openDialog()
//                                                 return
//                                             } else {
//                                                 setSelectedEmployee(e);
//                                                 get_checked_data(e?.value);
//                                             }
//                                         }}
//                                         size="sm"
//                                     />
//                                 </div>

//                             </div>


//                         </div>

//                         {/* <div className=" xl:my-0" style={{ minHeight: "50px" }}>

//                             <Card
//                                 bodyClass="p-1 px-3 m-0 flex  justify-between"
//                                 className="sm:min-w-[300px] w-full  border-0 "
//                                 style={{
//                                     backgroundColor: "#f5f5fb",
//                                 }}
//                             >
//                                 <div className="flex justify-center items-center">
//                                     <Avatar
//                                         size={40}
//                                         src={get_staff_img_name(selectedEmployee?.profile_pic, db_name, selectedEmployee?.value)}
//                                         className="ml-1"
//                                         icon={<HiOutlineUser />}
//                                     />
//                                     <div className="ml-2" style={{ fontSize: "13px" }}>
//                                         <p className="flex">
//                                             <span className="font-bold">{selectedEmployee?.name}</span>
//                                         </p>
//                                         <p className="flex">
//                                             <span className="font-bold">{selectedEmployee?.father_name}</span>
//                                         </p>
//                                     </div>
//                                 </div>

//                             </Card>

//                         </div> */}
//                     </div>
//                 </div>
//                 {/* <div className="flex flex-1 mt-4 mr-4 flex-end justify-end items-end">
//                     <Button
//                         onClick={save_data}
//                         // className=""
//                         disabled={!selectedEmployee?.value}
//                         variant={"solid"}
//                     >
//                         Save
//                     </Button>
//                 </div>
//                 <div className="grid grid-cols-3 gap-6 px-6 py-4">
//                     {buildMenuTree(menus_data)?.map?.(renderMenu)}
//                 </div> */}
//                 <div className="flex justify-between items-center border border-b">
//                     <div className="flex-1 overflow-x-auto ">
//                         <Tabs
//                             onChange={(value) => setActiveTab(value)}
//                             defaultValue={activeTab}
//                             // variant="pill"
//                             className="w-full"
//                         >
//                             <TabList className="flex w-max min-w-full overflow-x-auto scrollbar-hide">
//                                 {/* {buildMenuTree(menus_data)?.map((item) => (
//                                     <TabNav key={item?.id?.toString()} value={item?.id?.toString()} className={`flex-shrink-0 `}>
//                                         <span style={{ backgroundColor: activeTab == item?.id || isIdPresent(item?.id) ? "#F3F5FF" : "transparent", color: activeTab == item?.id ? "#5046E3" : "#4D5566" }} className={`${activeTab == item?.id || isIdPresent(item?.id) ? ' px-2 rounded-md py-2' : ''}`}>{item?.menu_name}</span>

//                                     </TabNav>
//                                 ))} */}
//                                 {buildMenuTree(menus_data)?.map((item) => {
//                                     const isPresent = isIdPresent(item); // Pass full item here

//                                     return (
//                                         <TabNav key={item?.id?.toString()} value={item?.id?.toString()} className="flex-shrink-0">
//                                             <span
//                                                 style={{
//                                                     backgroundColor:
//                                                         activeTab == item?.id || isPresent ? "#F3F5FF" : "transparent",
//                                                     color: activeTab == item?.id ? "#5046E3" : "#4D5566"
//                                                 }}
//                                                 className={`${activeTab == item?.id || isPresent ? ' px-2 rounded-md py-1' : ''}`}
//                                             >
//                                                 {item?.menu_name}
//                                             </span>
//                                         </TabNav>
//                                     );
//                                 })}

//                             </TabList>
//                         </Tabs>
//                     </div>

//                     <Button
//                         onClick={save_data}
//                         disabled={!selectedEmployee?.value}
//                         variant="solid"
//                         className="mx-4"
//                     >
//                         Save
//                     </Button>
//                 </div>
//                 <div className="gap-12 mt-0 py-4 px-16">
//                     {activeTab && menus_data && menus_data?.length > 0 && [findMenuByName(buildMenuTree?.(menus_data), activeTab)].length > 0 && [findMenuByName(buildMenuTree?.(menus_data), activeTab)]?.map?.(renderMenu)}
//                 </div>
//             </div >
//             <div className="absolute bottom-4 right-4">
//                 <img src={doodle_role_bg} className="h-[300px] w-[300px]" />
//             </div>
//             <Dialog
//                 isOpen={dialogIsOpen}
//                 onClose={onDialogClose}
//                 onRequestClose={onDialogClose}
//             >
//                 <h5 className="mb-4">Add Role Type</h5>
//                 <div className="mb-4">
//                     <Input
//                         placeholder="Enter Role Type"
//                         prefix={<HiOutlineUser className="text-lg" />}
//                         onChange={(e) => {
//                             setrole_type(e.target.value)
//                         }}
//                     />
//                 </div>
//                 <div className="text-right mt-6">
//                     <Button
//                         className="ltr:mr-2 rtl:ml-2"
//                         variant="plain"
//                         onClick={onDialogClose}
//                     >
//                         Cancel
//                     </Button>
//                     <Button variant="solid" onClick={onDialogOk}>
//                         Okay
//                     </Button>
//                 </div>
//             </Dialog>
//         </>
//     );
// };


// export default SystemAssignRoles;



import { Avatar, Button, Card, Checkbox, Dialog, Input, Select, Tabs } from "components/ui";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import React, { useEffect, useState } from "react";
import { HiOutlineUser, HiSearch } from "react-icons/hi";
import { useSelector } from "react-redux";
import { add_system_role_type_api, create_system_role_menu_api, create_user_role_menu_api, get_menus_api, get_system_role_menu_api, get_system_roles_api, staff_search_api } from "services/SchoolService";
import { get_staff_img_name } from "utilities/getst_img_name";
import NavHeading from "utilities/NavHeading";
import CryptoJS from "crypto-js";
import OpenNotification from "utilities/ToastNotification";
import TabList from "components/ui/Tabs/TabList";
import TabNav from "components/ui/Tabs/TabNav";
import VerticalMenuIcon from "components/template/VerticalMenuContent/VerticalMenuIcon";
import doodle_role_bg from "../../assets/images/doodle_role_bg.png";
import { useMediaQuery } from "@mui/material";

const SystemAssignRoles = () => {
    const [checkedItems, setCheckedItems] = useState({});
    const permissionsMap = {
        "1": "Edit",
        "2": "Del",
        "3": "Toggle",
        "4": "PDF",
        "5": "XLS",
        "6": "Cancel Fee",
        "7": "Custom Date"
    };
    const handleCheckboxChange = (parentId, menuId, value, type) => {
        setCheckedItems((prev) => {
            const parentSelections = prev[parentId] || { menu_name: "", sub_menus: [] };
            let subMenus = [...parentSelections.sub_menus];

            console.log("Existing subMenus:", subMenus);

            let submenuIndex = subMenus.findIndex((sub) => sub.id === menuId);
            console.log("submenuIndex:", submenuIndex);

            const allPermissions = Object.keys(permissionsMap);
            console.log("All Permissions:", allPermissions);

            if (type === "submenu") {
                if (submenuIndex !== -1) {
                    console.log("Submenu already selected. Removing it and its permissions...");
                    subMenus.splice(submenuIndex, 1); // Remove it entirely
                } else {
                    console.log("Submenu not selected yet. Adding it with all permissions...");
                    subMenus.push({
                        id: menuId,
                        name: value,
                        permissions: [...allPermissions],
                    });
                }
            }

            if (type === "permission") {
                console.log("Toggling a permission...");

                if (submenuIndex !== -1) {
                    let currentSubmenu = subMenus[submenuIndex];
                    let updatedPermissions = [...currentSubmenu.permissions];
                    console.log("Current permissions before toggle:", updatedPermissions);

                    if (updatedPermissions.includes(value)) {
                        updatedPermissions = updatedPermissions.filter((perm) => perm !== value);
                        console.log(`Removed permission '${value}'`);
                    } else {
                        updatedPermissions.push(value);
                        console.log(`Added permission '${value}'`);
                    }

                    if (updatedPermissions.length === 0) {
                        console.log("No permissions left. Removing submenu...");
                        subMenus.splice(submenuIndex, 1);
                    } else {
                        subMenus[submenuIndex].permissions = updatedPermissions;
                        console.log("Updated permissions:", updatedPermissions);
                    }
                } else {
                    console.log("Submenu not found. Creating new with selected permission...");
                    subMenus.push({
                        id: menuId,
                        name: value,
                        permissions: [value],
                    });
                }
            }

            const updated = {
                ...prev,
                [parentId]: {
                    ...parentSelections,
                    sub_menus: subMenus,
                },
            };

            console.log("Updated Checked Items for parent:", updated[parentId]);
            return updated;
        });
    };




    const renderMenu = (menu, parentId = null) => {


        return (
            <div key={menu?.id} className="px-0 mb-1">
                {/* {(menu?.id != 41 && menu?.id != 42 && menu?.id != 57) ? ( */}
                <div className="flex items-center gap-1 mb-1">
                    {menu.icon && <VerticalMenuIcon icon={menu.icon} />}
                    <h3 className="font-semibold text-[16px] text-[#000000]">
                        {menu?.menu_name?.toUpperCase()}
                    </h3>
                </div>
                {/* ) : null} */}

                {menu?.id == 41 ? ( // If the menu is Reports (id = 41), show it in a grid layout
                    <div className="flex flex-row gap-10">
                        {/* Column for Exam */}
                        <div className="">
                            {/* <h3 className="font-bold text-lg text-[#000] mb-2 ml-8">EXAM</h3> */}
                            {menu?.sub_menu
                                .filter((sub) => sub.menu_name.toLowerCase().includes("exam"))
                                .map((sub) => renderSubMenu(sub, menu))}
                        </div>

                        {/* Column for Fee */}
                        <div className="">
                            {/* <h3 className="font-bold text-lg text-[#000] mb-2 ml-8">FEE</h3> */}
                            {menu?.sub_menu
                                .filter((sub) => sub.menu_name.toLowerCase().includes("fee"))
                                .map((sub) => renderSubMenu(sub, menu))}
                        </div>
                    </div>
                ) : (
                    // Default rendering for other menus
                    menu?.sub_menu.map((sub) => renderSubMenu(sub, menu))
                )}
            </div>
        );

    }
    // Helper function to render submenus
    const renderSubMenu = (sub, menu) => {
        const subMenus = checkedItems[menu.id]?.sub_menus || [];
        const selectedSub = subMenus.find((s) => s.id === sub.id);
        const isSubMenuChecked = !!selectedSub;

        return (
            <div key={sub?.id} className={`${sub?.sub_menu?.length > 0 ? 'ml-8' : 'ml-2'} p-1`}>
                {sub?.sub_menu?.length === 0 && (
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            position: "relative"
                        }}
                    >
                        <Checkbox
                            disabled={!selectedEmployee?.value}

                            checked={isSubMenuChecked}
                            onChange={() =>
                                handleCheckboxChange(menu.id, sub.id, sub.menu_name, "submenu")
                            }
                            style={{ zIndex: 10 }}
                        >
                            <p className="text-[#4D5566] text-[15px] font-semi-bold ml-1 mb-1">
                                {sub?.menu_name}
                            </p>
                        </Checkbox>

                        {(menu?.id === 42 || menu?.id === 57) && (
                            <div
                                style={{
                                    width: "1px",
                                    height: "135%",
                                    backgroundColor: "#d1d5db",
                                    marginTop: "4px",
                                    position: "absolute",
                                    top: 17,
                                    left: "4%"
                                }}
                            />
                        )}
                    </div>
                )}

                {/* Always show permissions, but visually unchecked if submenu not checked */}
                {sub?.permissions?.length > 0 && (
                    <div className="flex flex-row ml-4 mb-2">
                        {sub.permissions.map((perm) => (
                            <Checkbox
                                disabled={!selectedEmployee?.value}
                                key={perm}
                                checked={
                                    isSubMenuChecked &&
                                    selectedSub?.permissions?.includes(perm)
                                }
                                onChange={() =>
                                    handleCheckboxChange(menu.id, sub.id, perm, "permission")
                                }
                                className="text-gray-700 ml-4"
                                style={{ transform: "scale(0.85)" }}
                            >
                                <p className="text-[#4D5566] text-[12px] font-bold">
                                    {permissionsMap[perm]}
                                </p>
                            </Checkbox>
                        ))}
                    </div>
                )}

                {sub?.sub_menu?.length > 0 && <div>{renderMenu(sub, menu.id)}</div>}
            </div>
        );
    };





    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [emp_id, setemp_id] = useState()

    const get_staff_search = () => {
        if (emp_id == null || emp_id == undefined) {
            return
        }
        const params = {
            staff_id: emp_id
        }
        staff_search_api(params).then((res) => {

            setSelectedEmployee(res?.data?.staff_data)
            setCheckedItems(res?.data?.staff_menu)
        }).catch((err) => {
            console.error(err);

        })
    }
    // useEffect(() => {
    //     document.getElementById("emp_reg_input").focus();
    // }, []);
    const enterKeyPressed = (event) => {
        if (event.charCode === 13 && emp_id != 0) {
            get_staff_search();
            return true;
        }
        return false;
    };
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user
        ? JSON.parse(
            CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
                CryptoJS.enc.Utf8
            )
        )
        : {};
    const db_name = parsed_user_data?.db_name;
    const [menus_data, setmenus_data] = useState()
    const [role_list, setrole_list] = useState([])
    const get_data = () => {
        get_menus_api().then((res) => {
            setmenus_data(res?.data?.data)
            setrole_list(res?.data?.system_define_roles?.map((item) => {
                return {
                    value: item?.role_id,
                    label: item?.role_name
                }
            }))
        }).catch((err) => {
            console.error(err);

        })
        // get_system_roles_api().then((res) => {
        //     setrole_list(res?.data?.data?.map((item) => {
        //         return {
        //             value: item?.role_id,
        //             label: item?.role_name
        //         }
        //     }))
        // }).catch((err) => {
        //     console.error(err);

        // })
    }
    useEffect(() => {
        get_data()
    }, [])
    function buildMenuTree(menuItems, parentId = 0) {
        return menuItems
            ?.filter(item => item?.parent_id === parentId)
            ?.map(item => ({
                id: item?.id,
                menu_name: item?.menu_name,
                permissions: (item?.permissions && item?.permissions.trim() !== "" && item?.permissions !== "[]")
                    ? item?.permissions?.split(',')
                    : null, // Store null if permissions are empty or contain just ['']
                icon: item?.icon,
                sub_menu: buildMenuTree(menuItems, item?.id) // Recursively find sub-menus
            }));
    }


    let records = [];

    // Iterate over session_data to extract menu_id, sub_menu IDs, and permissions
    for (const menuId in checkedItems) {
        if (checkedItems.hasOwnProperty(menuId)) {
            const menu = checkedItems[menuId];
            menu.sub_menus.forEach((subMenu) => {
                if (subMenu.permissions.length > 0) {
                    subMenu.permissions.forEach((permission) => {
                        records.push({
                            user_id: 1, // Assuming user_id is in the request
                            menu_id: parseInt(menuId),
                            permissions: permission,
                        });
                    });
                } else {
                    // Store sub_menu without permissions if necessary
                    records.push({
                        user_id: 1,
                        menu_id: parseInt(menuId),
                        permissions: "", // No permissions assigned
                    });
                }
            });
        }
    }
    const extractMenuPermissions = (session_data) => {
        let records = [];

        for (const parentId in session_data) {
            if (session_data.hasOwnProperty(parentId)) {
                const menu = session_data[parentId];

                menu.sub_menus.forEach((subMenu) => {
                    let existingRecord = records.find(
                        (record) => record.menu_id === subMenu.id && record.parent_id === parseInt(parentId)
                    );

                    if (existingRecord) {
                        // Append new permissions to existing record
                        if (subMenu.permissions.length > 0) {
                            existingRecord.permissions = [
                                ...new Set([...existingRecord.permissions, ...subMenu.permissions])
                            ].join(",");
                        }
                    } else {
                        // Create a new record
                        records.push({
                            menu_id: subMenu.id,
                            sub_menu_id: subMenu.id,
                            parent_id: parseInt(parentId),
                            permissions: subMenu.permissions.length > 0 ? subMenu.permissions.join(",") : null,
                            user_id: selectedEmployee?.value
                        });
                    }
                });
            }
        }

        return records;
    };



    // console.log(extractMenuPermissions(checkedItems));
    function processPermissions(menus, userPermissions) {
        const validMenus = new Map();

        // Store valid menus and their permissions
        menus.forEach(menu => {
            validMenus.set(menu.id, menu.permissions ? menu.permissions.split(",") : []);
        });

        const validPermissions = [];
        const invalidPermissions = [];

        userPermissions.forEach(userPerm => {
            if (!validMenus.has(userPerm.menu_id)) {
                // If menu_id is not found, push to invalid with null permissions
                invalidPermissions.push({ ...userPerm, permissions: null });
                return;
            }

            if (userPerm.permissions) {
                const userPermArray = userPerm.permissions.split(",");
                const validMenuPermissions = validMenus.get(userPerm.menu_id);
                const filteredPermissions = userPermArray.filter(p => validMenuPermissions.includes(p));

                if (filteredPermissions.length === 0) {
                    // If no valid permissions remain, move to invalid with null permissions
                    invalidPermissions.push({ ...userPerm, permissions: null });
                } else {
                    // Store valid permissions
                    validPermissions.push({ ...userPerm, permissions: filteredPermissions.join(",") });
                }
            } else {
                // If no permissions exist, keep it valid with null permissions
                validPermissions.push({ ...userPerm, permissions: null });
            }
        });

        // Merge valid and invalid lists
        return [...validPermissions, ...invalidPermissions];
    }
    const save_data = () => {
        const dummy = extractMenuPermissions(checkedItems).map((item) => {
            return {
                user_id: selectedEmployee?.value,
                menu_id: item?.menu_id,
                permissions: item?.permissions
            }
        })
        const param = {
            user_role: processPermissions(menus_data, dummy),
            user_id: selectedEmployee?.value
        }

        create_system_role_menu_api(param).then((res) => {
            if (res) {
                OpenNotification("success", "Role Creaetd Successfully!")
            }

        }).catch((err) => {
            console.error(err);

        })
    }
    function processPermissions(menus, userPermissions) {
        const validMenus = new Map();

        // Store valid menus and their permissions
        menus.forEach(menu => {
            validMenus.set(menu.id, menu.permissions ? menu.permissions.split(",") : []);
        });

        const validPermissions = [];
        const invalidPermissions = [];

        userPermissions.forEach(userPerm => {
            if (!validMenus.has(userPerm.menu_id)) {
                // If menu_id is not found, push to invalid with null permissions
                invalidPermissions.push({ ...userPerm, permissions: null });
                return;
            }

            if (userPerm.permissions) {
                const userPermArray = userPerm.permissions.split(",");
                const validMenuPermissions = validMenus.get(userPerm.menu_id);
                const filteredPermissions = userPermArray.filter(p => validMenuPermissions.includes(p));

                if (filteredPermissions.length === 0) {
                    // If no valid permissions remain, move to invalid with null permissions
                    invalidPermissions.push({ ...userPerm, permissions: null });
                } else {
                    // Store valid permissions
                    validPermissions.push({ ...userPerm, permissions: filteredPermissions.join(",") });
                }
            } else {
                // If no permissions exist, keep it valid with null permissions
                validPermissions.push({ ...userPerm, permissions: null });
            }
        });

        // Merge valid and invalid lists
        return [...validPermissions, ...invalidPermissions];
    }



    const get_checked_data = (user_id) => {
        if (user_id) {
            const param = {
                user_id: user_id
            }
            get_system_role_menu_api(param).then((res) => {
                setCheckedItems(res?.data)
            }).catch((err) => {
                console.error(err);

            })
        }
    }
    const [activeTab, setActiveTab] = useState("1");


    function findMenuByName(menuList, menu_id) {
        for (const menu of menuList) {
            if (menu.id == menu_id) {
                return menu;
            }
            if (menu.sub_menu && menu.sub_menu.length > 0) {
                const found = findMenuByName(menu.sub_menu, menu_id);
                if (found) {
                    return found;
                }
            }
        }
        return null;
    }
    // console.log(buildMenuTree?.(menus_data));
    // console.log([findMenuByName(buildMenuTree?.(menus_data), activeTab)]);
    const isIdPresent = (menu) => {
        if (checkedItems.hasOwnProperty(menu.id)) {
            return true;
        }
        return menu?.sub_menu?.some(sub => checkedItems.hasOwnProperty(sub.id));
    };


    const [dialogIsOpen, setIsOpen] = useState(false)

    const openDialog = () => {
        setIsOpen(true)
    }

    const onDialogClose = (e) => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }


    const [role_type, setrole_type] = useState()
    const onDialogOk = () => {
        const param = {
            role_name: role_type
        }
        add_system_role_type_api(param).then((res) => {
            setrole_list([...role_list, { label: role_type, value: res?.data?.data?.role_id, }])
            setIsOpen(false)
            setSelectedEmployee({ label: role_type, value: res?.data?.data?.role_id, })
            get_checked_data(res?.data?.data?.role_id);

        }).catch((err) => {
            console.error(err);

        })
    }
    // console.log("checkedItems", checkedItems);
    // console.log("buildMenuTree(menus_data)", buildMenuTree(menus_data));
    const matches = useMediaQuery("(max-width:1280px)");
    const accessMatches = useMediaQuery("(max-width:720px)");

    return (
        <>
            <div>
                <NavHeading heading="SYSTEM ACCESS ROLE" />
                <div>
                    <div
                        style={{
                            background: "#f5f5fb",
                            borderTop: "1px solid #E2E2E2",
                            borderBottom: "1px solid #E2E2E2",
                        }}
                        className="flex  flex-wrap  pl-5 py-2 "
                    >
                        <div className="flex">
                            <div className="w-[380px] flex gap-2">
                                {/* Changed from w-[30px] to w-full to allow proper sizing */}
                                <div className="w-full relative">
                                    <Select
                                        placeholder="Please Select"
                                        options={[
                                            ...(Array.isArray(role_list) ? role_list : []),
                                            { label: "➕Add", value: "add_user", isAddUser: true }
                                        ]}
                                        value={selectedEmployee}
                                        onChange={(e) => {
                                            if (e?.value === "add_user") {
                                                openDialog();
                                                return;
                                            } else {
                                                setSelectedEmployee(e);
                                                get_checked_data(e?.value);
                                            }
                                        }}
                                        size="sm"
                                    />

                                </div>
                            </div>
                        </div>


                        {/* <div className=" xl:my-0" style={{ minHeight: "50px" }}>

                            <Card
                                bodyClass="p-1 px-3 m-0 flex  justify-between"
                                className="sm:min-w-[300px] w-full  border-0 "
                                style={{
                                    backgroundColor: "#f5f5fb",
                                }}
                            >
                                <div className="flex justify-center items-center">
                                    <Avatar
                                        size={40}
                                        src={get_staff_img_name(selectedEmployee?.profile_pic, db_name, selectedEmployee?.value)}
                                        className="ml-1"
                                        icon={<HiOutlineUser />}
                                    />
                                    <div className="ml-2" style={{ fontSize: "13px" }}>
                                        <p className="flex">
                                            <span className="font-bold">{selectedEmployee?.name}</span>
                                        </p>
                                        <p className="flex">
                                            <span className="font-bold">{selectedEmployee?.father_name}</span>
                                        </p>
                                    </div>
                                </div>

                            </Card>

                        </div> */}
                    </div>
                </div>
                {/* <div className="flex flex-1 mt-4 mr-4 flex-end justify-end items-end">
                    <Button
                        onClick={save_data}
                        // className=""
                        disabled={!selectedEmployee?.value}
                        variant={"solid"}
                    >
                        Save
                    </Button>
                </div>
                <div className="grid grid-cols-3 gap-6 px-6 py-4">
                    {buildMenuTree(menus_data)?.map?.(renderMenu)}
                </div> */}
                <div className="flex justify-between items-center border border-b">
                    <div className="flex-1 overflow-x-auto ">
                        <Tabs
                            onChange={(value) => setActiveTab(value)}
                            defaultValue={activeTab}
                            // variant="pill"
                            className="w-full"
                        >
                            <TabList className="flex w-max min-w-full overflow-x-auto scrollbar-hide">
                                {/* {buildMenuTree(menus_data)?.map((item) => (
                                    <TabNav key={item?.id?.toString()} value={item?.id?.toString()} className={`flex-shrink-0 `}>
                                        <span style={{ backgroundColor: activeTab == item?.id || isIdPresent(item?.id) ? "#F3F5FF" : "transparent", color: activeTab == item?.id ? "#5046E3" : "#4D5566" }} className={`${activeTab == item?.id || isIdPresent(item?.id) ? ' px-2 rounded-md py-2' : ''}`}>{item?.menu_name}</span>

                                    </TabNav>
                                ))} */}
                                {buildMenuTree(menus_data)?.map((item) => {
                                    const isPresent = isIdPresent(item); // Pass full item here

                                    return (
                                        <TabNav key={item?.id?.toString()} value={item?.id?.toString()} className="flex-shrink-0">
                                            <span
                                                style={{
                                                    backgroundColor:
                                                        activeTab == item?.id || isPresent ? "#F3F5FF" : "transparent",
                                                    color: activeTab == item?.id ? "#5046E3" : "#4D5566"
                                                }}
                                                className={`${activeTab == item?.id || isPresent ? ' px-2 rounded-md py-1' : ''}`}
                                            >
                                                {item?.menu_name}
                                            </span>
                                        </TabNav>
                                    );
                                })}

                            </TabList>
                        </Tabs>
                    </div>

                    <Button
                        onClick={save_data}
                        disabled={!selectedEmployee?.value}
                        variant="solid"
                        className="mx-4"
                    >
                        Save
                    </Button>
                </div>
                {/* <div className="gap-12 mt-0 py-4 px-16"> */}
                <div className={`mt-0 py-4  ${accessMatches ? "px-8" : "px-16"}`}>
                    {activeTab && menus_data && menus_data?.length > 0 && [findMenuByName(buildMenuTree?.(menus_data), activeTab)].length > 0 && [findMenuByName(buildMenuTree?.(menus_data), activeTab)]?.map?.(renderMenu)}
                </div>
            </div >
            {/* <div className="absolute bottom-4 right-4">
                <img src={doodle_role_bg} className="h-[300px] w-[300px]" />
            </div> */}
            {!matches && (
                <div className="absolute bottom-4 right-4 ">
                    <img src={doodle_role_bg} className="h-[300px] w-[300px]" />
                </div>
            )}
            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
            >
                <h5 className="mb-4">Add Role Type</h5>
                <div className="mb-4">
                    <Input
                        placeholder="Enter Role Type"
                        prefix={<HiOutlineUser className="text-lg" />}
                        onChange={(e) => {
                            setrole_type(e.target.value)
                        }}
                    />
                </div>
                <div className="text-right mt-6">
                    <Button
                        className="ltr:mr-2 rtl:ml-2"
                        variant="plain"
                        onClick={onDialogClose}
                    >
                        Cancel
                    </Button>
                    <Button variant="solid" onClick={onDialogOk}>
                        Okay
                    </Button>
                </div>
            </Dialog>
        </>
    );
};


export default SystemAssignRoles;
