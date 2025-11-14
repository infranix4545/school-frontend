import { Avatar, Button, Card, Checkbox, Input, Select, Tabs } from "components/ui";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import React, { useEffect, useState } from "react";
import { HiOutlineUser, HiSearch } from "react-icons/hi";
import { useSelector } from "react-redux";
import { create_user_role_menu_api, get_menus_api, get_system_role_menu_api, staff_search_api } from "services/SchoolService";
import { get_staff_img_name } from "utilities/getst_img_name";
import NavHeading from "utilities/NavHeading";
import CryptoJS from "crypto-js";
import OpenNotification from "utilities/ToastNotification";
import TabList from "components/ui/Tabs/TabList";
import TabNav from "components/ui/Tabs/TabNav";
import VerticalMenuIcon from "components/template/VerticalMenuContent/VerticalMenuIcon";
const AssignRoles = () => {
    const [checkedItems, setCheckedItems] = useState({});

    // const handleCheckboxChange = (checkedValues) => {
    //     setCheckedItems(checkedValues);
    // };

    // Recursive function to render menu and submenus
    const permissionsMap = {
        "1": "Edit",
        "2": "Del",
        "3": "Toggle",
        "4": "PDF",
        "5": "XLS",
        "6": "CancelFee"
    };



    // const handleCheckboxChange = (parentId, menuId, value, type) => {
    //     setCheckedItems((prev) => {
    //         // Get parent menu selections
    //         const parentSelections = prev[parentId] || { menu_name: "", sub_menus: [] };

    //         // Find if this submenu already exists
    //         let subMenus = [...parentSelections.sub_menus];
    //         let submenuIndex = subMenus.findIndex((sub) => sub.id === menuId);

    //         if (type === "submenu") {
    //             // Toggle submenu selection
    //             if (submenuIndex !== -1) {
    //                 subMenus.splice(submenuIndex, 1); // Remove submenu if already selected
    //             } else {
    //                 subMenus.push({ id: menuId, name: value, permissions: [] }); // Add submenu
    //             }
    //         } else if (type === "permission") {
    //             if (submenuIndex !== -1) {
    //                 let updatedPermissions = [...subMenus[submenuIndex].permissions];

    //                 if (updatedPermissions.includes(value)) {
    //                     updatedPermissions = updatedPermissions.filter((perm) => perm !== value); // Remove permission
    //                 } else {
    //                     updatedPermissions.push(value); // Add permission
    //                 }

    //                 subMenus[submenuIndex].permissions = updatedPermissions;
    //             }
    //         }

    //         return {
    //             ...prev,
    //             [parentId]: { ...parentSelections, sub_menus: subMenus },
    //         };
    //     });
    // };
    const handleCheckboxChange = (parentId, menuId, value, type) => {
        setCheckedItems((prev) => {
            const parentSelections = prev[parentId] || { menu_name: "", sub_menus: [] };
            let subMenus = [...parentSelections.sub_menus];
            let submenuIndex = subMenus.findIndex((sub) => sub.id === menuId);

            if (type === "submenu") {
                // If submenu is checked, add all permissions; if unchecked, remove it
                if (submenuIndex !== -1) {
                    subMenus.splice(submenuIndex, 1);
                } else {
                    const fullPermissions = Object.keys(permissionsMap); // Get all available permissions
                    subMenus.push({ id: menuId, name: value, permissions: fullPermissions }); // Add submenu with all permissions
                }
            } else if (type === "permission") {
                if (submenuIndex !== -1) {
                    let updatedPermissions = [...subMenus[submenuIndex].permissions];

                    if (updatedPermissions.includes(value)) {
                        updatedPermissions = updatedPermissions.filter((perm) => perm !== value); // Remove permission
                    } else {
                        updatedPermissions.push(value); // Add permission
                    }

                    subMenus[submenuIndex].permissions = updatedPermissions;

                    // Ensure submenu is checked if any permission is selected
                    if (updatedPermissions.length > 0) {
                        subMenus[submenuIndex].checked = true;
                    }
                } else {
                    // If the permission is checked for an unselected submenu, select the submenu first
                    subMenus.push({ id: menuId, name: value, permissions: [value] });
                }
            }

            return {
                ...prev,
                [parentId]: { ...parentSelections, sub_menus: subMenus },
            };
        });
    };

    const renderMenu = (menu, parentId = null) => (
        <div key={menu?.id} className="px-8 mb-2">
            <div className="flex items-center gap-2 mb-2">
                {menu.icon && <VerticalMenuIcon icon={menu.icon} />}
                <h3 className="font-semibold text-[16px] text-[#000000] ">
                    {menu?.menu_name?.toUpperCase()}
                </h3>
            </div>


            {menu?.sub_menu.map((sub) => (
                <div key={sub?.id} className="ml-0 p-1">
                    {/* Sub Menu Checkbox */}
                    <Checkbox
                        checked={checkedItems[menu.id]?.sub_menus?.some((item) => item.id === sub.id)}
                        onChange={() => handleCheckboxChange(menu.id, sub.id, sub.menu_name, "submenu")}
                        className="text-gray-700"
                    >
                        <p className="text-[#4D5566] text-[16px] font-500">{sub?.menu_name}</p>
                    </Checkbox>

                    {/* Permissions */}
                    {sub?.permissions?.length > 0 && (
                        <div className="flex flex-col  ml-3 mt-1">
                            {sub.permissions.map((perm) => (
                                <Checkbox
                                    key={perm}
                                    checked={checkedItems[menu.id]?.sub_menus?.find((s) => s.id === sub.id)?.permissions?.includes(perm)}
                                    onChange={() => handleCheckboxChange(menu.id, sub.id, perm, "permission")}
                                    className="text-gray-700 m-1 "
                                >
                                    <p className="text-[#4D5566] text-[14px] font-bold">{permissionsMap[perm]}</p>
                                </Checkbox>
                            ))}
                        </div>
                    )}

                    {/* Recursive Rendering of Nested Sub Menus */}
                    {sub?.sub_menu?.length > 0 && (
                        <div className="ml-4 border-l pl-4">{renderMenu(sub, menu.id)}</div>
                    )}
                </div>
            ))}
        </div>
    );




    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [emp_id, setemp_id] = useState()
    const [selected_option, setselected_option] = useState([])

    const get_staff_search = () => {
        if (emp_id == null || emp_id == undefined) {
            return
        }
        const params = {
            staff_id: emp_id
        }
        staff_search_api(params).then((res) => {
            setselected_option(null)
            setSelectedEmployee(res?.data?.staff_data)
            setCheckedItems(res?.data?.staff_menu)
        }).catch((err) => {
            console.error(err);

        })
    }
    useEffect(() => {
        document.getElementById("emp_reg_input").focus();
    }, []);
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
    const [system_roles, setsystem_roles] = useState()
    const get_data = () => {
        get_menus_api().then((res) => {
            setmenus_data(res?.data?.data)
            setsystem_roles(res?.data?.system_define_roles?.map((item) => {
                return {
                    value: item?.role_id,
                    label: item?.role_name
                }
            }))
        }).catch((err) => {
            console.error(err);

        })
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
                permissions: item?.permissions?.split(','),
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
                            user_id: selectedEmployee?.id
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
                user_id: item?.user_id,
                menu_id: item?.menu_id,
                permissions: item?.permissions
            }
        })
        const param = {
            user_role: processPermissions(menus_data, dummy),
            user_id: selectedEmployee?.id
        }
        create_user_role_menu_api(param).then((res) => {
            if (res) {
                OpenNotification("success", "Role Creaetd Successfully!")
            }
        }).catch((err) => {
            console.error(err);
        })
    }
    // console.log("checkedItems", checkedItems);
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
    // console.log(buildMenuTree(menus_data));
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

    return (
        <>
            <div>
                <NavHeading heading="USER ACCESS ROLE" />
                <div>
                    <div
                        style={{
                            background: "#f5f5fb",
                            borderTop: "1px solid #E2E2E2",
                            borderBottom: "1px solid #E2E2E2",
                        }}
                        className="flex items-center justify-between flex-wrap  pl-5 py-2 "
                    >
                        <div className="flex  ">
                            <div className="">
                                <Input
                                    style={{
                                        boxShadow:
                                            "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
                                    }}
                                    type="text"
                                    id="emp_reg_input"
                                    onChange={(e) => setemp_id(e.target.value)}
                                    onKeyPress={enterKeyPressed}
                                    value={emp_id}
                                    size="sm"
                                    placeholder="Employee ID"
                                    suffix={
                                        <HiSearch
                                            className="text-lg cursor-pointer"
                                            onClick={get_staff_search}
                                        />
                                    }
                                />
                            </div>
                            <div className="max-w-[300px] mx-4">
                                <Select
                                    placeholder="Please Select"
                                    isDisabled={!selectedEmployee?.id}
                                    options={system_roles}
                                    value={system_roles?.filter((item) => item?.value == selected_option)}
                                    onChange={(e) => {
                                        // setSelectedEmployee(e)
                                        if (selectedEmployee?.id) {
                                            setselected_option(e?.value)
                                            get_checked_data(e?.value)
                                        }
                                    }}
                                    size="sm"
                                ></Select>
                            </div>
                        </div>

                        <div className=" xl:my-0" style={{ minHeight: "50px" }}>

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
                                        src={get_staff_img_name(selectedEmployee?.profile_pic, db_name, selectedEmployee?.id)}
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

                        </div>
                    </div>
                </div>
                {/* <div className="flex flex-1 mt-4 mr-4 flex-end justify-end items-end">
                    <Button
                        onClick={save_data}
                        disabled={!selectedEmployee?.id}
                        variant={"solid"}
                    >
                        Save
                    </Button>
                </div> */}
                {/* <div className="grid grid-cols-3 gap-6 px-6 py-4">
                    {buildMenuTree(menus_data)?.map?.(renderMenu)}
                </div> */}
                <div className="flex justify-between items-center mt-4 mx-4">
                    <div className="flex-1 overflow-x-auto">
                        <Tabs
                            onChange={(value) => setActiveTab(value)}
                            defaultValue={activeTab}
                            variant="pill"
                            className="w-full"
                        >
                            <TabList className="flex w-max min-w-full overflow-x-auto scrollbar-hide">
                                {buildMenuTree(menus_data)?.map((item) => (
                                    <TabNav key={item?.id?.toString()} value={item?.id?.toString()} className="flex-shrink-0">
                                        {item?.menu_name}
                                    </TabNav>
                                ))}
                            </TabList>
                        </Tabs>
                    </div>

                    <Button
                        onClick={save_data}
                        disabled={!selectedEmployee?.id}
                        variant="solid"
                        className="ml-4"
                    >
                        Save
                    </Button>
                </div>
                <div className="grid grid-cols-3 gap-6 px-6 py-4">
                    {activeTab && menus_data && menus_data?.length > 0 && [findMenuByName(buildMenuTree?.(menus_data), activeTab)].length > 0 && [findMenuByName(buildMenuTree?.(menus_data), activeTab)]?.map?.(renderMenu)}
                </div>
            </div >
        </>
    );
};


export default AssignRoles;

/////////////////
import { Avatar, Button, Card, Checkbox, Dialog, Input, Select, Table, Tabs } from "components/ui";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import React, { useEffect, useState } from "react";
import { HiOutlineUser, HiSearch, HiX } from "react-icons/hi";
import { useSelector } from "react-redux";
import { create_user_role_menu_api, get_menus_api, get_staff_list_api, get_system_role_menu_api, staff_search_api } from "services/SchoolService";
import { get_staff_img_name } from "utilities/getst_img_name";
import NavHeading from "utilities/NavHeading";
import CryptoJS from "crypto-js";
import OpenNotification from "utilities/ToastNotification";
import TabList from "components/ui/Tabs/TabList";
import TabNav from "components/ui/Tabs/TabNav";
import VerticalMenuIcon from "components/template/VerticalMenuContent/VerticalMenuIcon";
import doodle_role_bg from "../../assets/images/doodle_role_bg.png";
import { ImTable } from "react-icons/im";
import THead from "components/ui/Table/THead";
import Tr from "components/ui/Table/Tr";
import Th from "components/ui/Table/Th";
import TBody from "components/ui/Table/TBody";
import Td from "components/ui/Table/Td";

const AssignRoles = () => {
    const [checkedItems, setCheckedItems] = useState({});

    // const handleCheckboxChange = (checkedValues) => {
    //     setCheckedItems(checkedValues);
    // };

    // Recursive function to render menu and submenus
    const permissionsMap = {
        "1": "Edit",
        "2": "Del",
        "3": "Toggle",
        "4": "PDF",
        "5": "XLS",
        "6": "CancelFee"
    };



    // const handleCheckboxChange = (parentId, menuId, value, type) => {
    //     setCheckedItems((prev) => {
    //         // Get parent menu selections
    //         const parentSelections = prev[parentId] || { menu_name: "", sub_menus: [] };

    //         // Find if this submenu already exists
    //         let subMenus = [...parentSelections.sub_menus];
    //         let submenuIndex = subMenus.findIndex((sub) => sub.id === menuId);

    //         if (type === "submenu") {
    //             // Toggle submenu selection
    //             if (submenuIndex !== -1) {
    //                 subMenus.splice(submenuIndex, 1); // Remove submenu if already selected
    //             } else {
    //                 subMenus.push({ id: menuId, name: value, permissions: [] }); // Add submenu
    //             }
    //         } else if (type === "permission") {
    //             if (submenuIndex !== -1) {
    //                 let updatedPermissions = [...subMenus[submenuIndex].permissions];

    //                 if (updatedPermissions.includes(value)) {
    //                     updatedPermissions = updatedPermissions.filter((perm) => perm !== value); // Remove permission
    //                 } else {
    //                     updatedPermissions.push(value); // Add permission
    //                 }

    //                 subMenus[submenuIndex].permissions = updatedPermissions;
    //             }
    //         }

    //         return {
    //             ...prev,
    //             [parentId]: { ...parentSelections, sub_menus: subMenus },
    //         };
    //     });
    // };
    const handleCheckboxChange = (parentId, menuId, value, type) => {
        setCheckedItems((prev) => {
            const parentSelections = prev[parentId] || { menu_name: "", sub_menus: [] };
            let subMenus = [...parentSelections.sub_menus];
            let submenuIndex = subMenus.findIndex((sub) => sub.id === menuId);

            if (type === "submenu") {
                // If submenu is checked, add all permissions; if unchecked, remove it
                if (submenuIndex !== -1) {
                    subMenus.splice(submenuIndex, 1);
                } else {
                    const fullPermissions = Object.keys(permissionsMap); // Get all available permissions
                    subMenus.push({ id: menuId, name: value, permissions: fullPermissions }); // Add submenu with all permissions
                }
            } else if (type === "permission") {
                if (submenuIndex !== -1) {
                    let updatedPermissions = [...subMenus[submenuIndex].permissions];

                    if (updatedPermissions.includes(value)) {
                        updatedPermissions = updatedPermissions.filter((perm) => perm !== value); // Remove permission
                    } else {
                        updatedPermissions.push(value); // Add permission
                    }

                    subMenus[submenuIndex].permissions = updatedPermissions;

                    // Ensure submenu is checked if any permission is selected
                    if (updatedPermissions.length > 0) {
                        subMenus[submenuIndex].checked = true;
                    }
                } else {
                    // If the permission is checked for an unselected submenu, select the submenu first
                    subMenus.push({ id: menuId, name: value, permissions: [value] });
                }
            }

            return {
                ...prev,
                [parentId]: { ...parentSelections, sub_menus: subMenus },
            };
        });
    };



    // ---------------------------


    // const renderMenu = (menu, parentId = null) => (
    //     <div key={menu?.id} className="px-8 mb-2">
    //         <div className="flex items-center gap-2 mb-2">
    //             {menu.icon && <VerticalMenuIcon icon={menu.icon} />}
    //             <h3 className="font-semibold text-[16px] text-[#000000] ">
    //                 {menu?.menu_name?.toUpperCase()}
    //             </h3>
    //         </div>
    //         {menu?.sub_menu.map((sub) => (
    //             <div key={sub?.id} className="ml-8 p-1">
    //                 <Checkbox
    //                     checked={checkedItems[menu.id]?.sub_menus?.some((item) => item.id === sub.id)}
    //                     onChange={() => handleCheckboxChange(menu.id, sub.id, sub.menu_name, "submenu")}
    //                     className="text-gray-700"
    //                 >
    //                     <p className="text-[#4D5566] text-[15px] font-semi-bold ml-1 mb-2">{sub?.menu_name}</p>
    //                 </Checkbox>

    //                 {sub?.permissions?.length > 0 && (
    //                     <div className="flex flex-row  ml-3 mt-1">
    //                         {sub.permissions.map((perm) => (
    //                             <Checkbox
    //                                 key={perm}
    //                                 checked={checkedItems[menu.id]?.sub_menus?.find((s) => s.id === sub.id)?.permissions?.includes(perm)}
    //                                 onChange={() => handleCheckboxChange(menu.id, sub.id, perm, "permission")}
    //                                 className="text-gray-700 m-1 "
    //                             >
    //                                 <p className="text-[#4D5566] text-[14px] font-bold">{permissionsMap[perm]}</p>
    //                             </Checkbox>
    //                         ))}
    //                     </div>
    //                 )}
    //                 {sub?.sub_menu?.length > 0 && (
    //                     <div className="ml-4 border-l pl-4 ">{renderMenu(sub, menu.id)}</div>
    //                 )}
    //             </div>
    //         ))}
    //     </div>
    // );

    const renderMenu = (menu, parentId = null) => {


        return (
            <div key={menu?.id} className="px-0 mb-1">
                {(menu?.id != 41 && menu?.id != 42 && menu?.id != 60) ? (
                    <div className="flex items-center gap-1 mb-1">
                        {menu.icon && <VerticalMenuIcon icon={menu.icon} />}
                        <h3 className="font-semibold text-[16px] text-[#000000]">
                            {menu?.menu_name?.toUpperCase()}
                        </h3>
                    </div>
                ) : null}

                {menu?.id == 41 ? ( // If the menu is Reports (id = 41), show it in a grid layout
                    <div className="flex flex-row gap-10">
                        {/* Column for Exam */}
                        <div className="p-2">
                            <h3 className="font-bold text-lg text-[#000] mb-2 ml-8">EXAM</h3>
                            {menu?.sub_menu
                                .filter((sub) => sub.menu_name.toLowerCase().includes("exam"))
                                .map((sub) => renderSubMenu(sub, menu))}
                        </div>

                        {/* Column for Fee */}
                        <div className="p-2">
                            <h3 className="font-bold text-lg text-[#000] mb-2 ml-8">FEE</h3>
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
    const renderSubMenu = (sub, menu) => (
        <div key={sub?.id} className={`${sub?.sub_menu?.length > 0 ? 'ml-8' : 'ml-2'} p-1`}>
            {/* {sub?.sub_menu?.length == 0 && <Checkbox
                checked={checkedItems[menu.id]?.sub_menus?.some((item) => item.id === sub.id)}
                onChange={() => handleCheckboxChange(menu.id, sub.id, sub.menu_name, "submenu")}
                className="text-gray-700"
            >
                <p className="text-[#4D5566] text-[15px] font-semi-bold ml-1 mb-2">{sub?.menu_name}</p>
            </Checkbox>
            } */}
            {sub?.sub_menu?.length == 0 && (
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column", // Stack items vertically
                        // alignItems: "center",
                        position: "relative"
                    }}
                >
                    <Checkbox
                        checked={checkedItems[menu.id]?.sub_menus?.some((item) => item.id == sub.id)}
                        onChange={() => handleCheckboxChange(menu.id, sub.id, sub.menu_name, "submenu")}
                        style={{ zIndex: 10 }} // Ensures checkbox is on top
                    >
                        <p className={`text-[#4D5566] text-[15px] font-semi-bold ml-1 mb-2`}>{sub?.menu_name}</p>
                    </Checkbox>

                    {/* Vertical connecting line */}
                    {(menu?.id === 42 || menu?.id === 60) && (
                        <div
                            style={{
                                width: "1px", // Vertical line thickness
                                height: "140%", // Adjust height as needed
                                backgroundColor: "#d1d5db", // Light gray color
                                marginTop: "4px", // Space between checkbox and line
                                position: "absolute",
                                top: 17,
                                left: "4%"
                            }}
                        />
                    )}

                </div>
            )}

            {sub?.permissions?.length > 0 && (
                <div className="flex flex-row ml-4 my-1">
                    {sub.permissions.map((perm) => (
                        <Checkbox
                            key={perm}
                            checked={checkedItems[menu.id]?.sub_menus?.find((s) => s.id === sub.id)?.permissions?.includes(perm)}
                            onChange={() => handleCheckboxChange(menu.id, sub.id, perm, "permission")}
                            className="text-gray-700 ml-4"
                        >
                            <p className="text-[#4D5566] text-[12px] font-bold">{permissionsMap[perm]}</p>
                        </Checkbox>
                    ))}
                </div>
            )}
            {/* className="border-l" */}
            {sub?.sub_menu?.length > 0 && (
                <div >{renderMenu(sub, menu.id)}</div>
            )}
        </div>
    );


    // -------------------------


    // const renderMenu = (menu, parentId = null) => (
    //     <div key={menu?.id} className="px-8 mb-2">
    //         <div className="flex items-center gap-2 mb-2">
    //             {menu.icon && <VerticalMenuIcon icon={menu.icon} />}
    //             <h3 className="font-semibold text-[16px] text-[#000000]">
    //                 {menu?.menu_name?.toUpperCase()}
    //             </h3>
    //         </div>

    //         {menu?.sub_menu.length > 0 && (
    //             <div className="grid grid-cols-2 gap-2">
    //                 {menu.sub_menu.map((sub) => (
    //                     <div key={sub?.id} className="p-1 ">
    //                         {/* Sub Menu Title */}
    //                         <Checkbox
    //                             checked={checkedItems[menu.id]?.sub_menus?.some((item) => item.id === sub.id)}
    //                             onChange={() => handleCheckboxChange(menu.id, sub.id, sub.menu_name, "submenu")}
    //                             className="text-gray-700"
    //                         >
    //                             <p className="text-[#4D5566] text-[15px] font-500">{sub?.menu_name}</p>
    //                         </Checkbox>

    //                         {/* Permissions */}
    //                         {sub?.permissions?.length > 0 && (
    //                             <div className="flex flex-col ml-3 mt-1">
    //                                 {sub.permissions.map((perm) => (
    //                                     <Checkbox
    //                                         key={perm}
    //                                         checked={checkedItems[menu.id]?.sub_menus?.find((s) => s.id === sub.id)?.permissions?.includes(perm)}
    //                                         onChange={() => handleCheckboxChange(menu.id, sub.id, perm, "permission")}
    //                                         className="text-gray-700 m-1"
    //                                     >
    //                                         <p className="text-[#4D5566] text-[14px] font-bold">{permissionsMap[perm]}</p>
    //                                     </Checkbox>
    //                                 ))}
    //                             </div>
    //                         )}

    //                         {/* Recursive Submenu Rendering */}
    //                         {sub?.sub_menu?.length > 0 && (
    //                             <div className="ml-4  pl-4">{renderMenu(sub, menu.id)}</div>
    //                         )}
    //                     </div>
    //                 ))}
    //             </div>
    //         )}
    //     </div>
    // );

    // const renderMenu = (menu, parentId = null) => (
    //     <div key={menu?.id} className="px-8 mb-4">
    //         {/* Menu Header */}
    //         <div className="flex items-center gap-2 mb-2">
    //             {menu.icon && <VerticalMenuIcon icon={menu.icon} />}
    //             <h3 className="font-semibold text-[16px] text-[#000000]">
    //                 {menu?.menu_name?.toUpperCase()}
    //             </h3>
    //         </div>

    //         {/* Handle Submenus in a Two-Column Grid If Nested */}
    //         {menu?.sub_menu?.length > 0 && (
    //             <div className={`grid ${parentId ? 'grid-cols-2 gap-4' : 'grid-cols-1'}`}>
    //                 {menu.sub_menu.map((sub) => (
    //                     <div key={sub?.id} className="p-3 border rounded-lg shadow-sm bg-white">
    //                         {/* Sub Menu Checkbox */}
    //                         <Checkbox
    //                             checked={checkedItems[menu.id]?.sub_menus?.some((item) => item.id === sub.id)}
    //                             onChange={() => handleCheckboxChange(menu.id, sub.id, sub.menu_name, "submenu")}
    //                             className="text-gray-700"
    //                         >
    //                             <p className="text-[#4D5566] text-[15px] font-500">{sub?.menu_name}</p>
    //                         </Checkbox>

    //                         {/* Render Permissions */}
    //                         {sub?.permissions?.length > 0 && (
    //                             <div className="flex flex-col ml-3 mt-1">
    //                                 {sub.permissions.map((perm) => (
    //                                     <Checkbox
    //                                         key={perm}
    //                                         checked={checkedItems[menu.id]?.sub_menus?.find((s) => s.id === sub.id)?.permissions?.includes(perm)}
    //                                         onChange={() => handleCheckboxChange(menu.id, sub.id, perm, "permission")}
    //                                         className="text-gray-700 m-1"
    //                                     >
    //                                         <p className="text-[#4D5566] text-[14px] font-bold">{permissionsMap[perm]}</p>
    //                                     </Checkbox>
    //                                 ))}
    //                             </div>
    //                         )}

    //                         {/* Recursive Submenu Rendering */}
    //                         {sub?.sub_menu?.length > 0 && (
    //                             <div className="ml-4 border-l pl-4">{renderMenu(sub, menu.id)}</div>
    //                         )}
    //                     </div>
    //                 ))}
    //             </div>
    //         )}
    //     </div>
    // );



    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [emp_id, setemp_id] = useState()
    const [teacher_list, setteacher_list] = useState([]);
    const [selected_option, setselected_option] = useState([])
    const get_staff_list = () => {
        get_staff_list_api({ staff_type: 1 })
            .then((res) => {
                // setteacher_list(
                //   res.data.rows.map((li) => {
                //     return {
                //       value: li.id,
                //       label: li?.m_designation?.designation + " - " + li.name,
                //     };
                //   })
                // );
                setteacher_list(
                    res.data.rows
                );
            })
            .catch((err) => {
                console.log(err);
            });
    };
    const get_staff_search = () => {
        if (emp_id == null || emp_id == undefined) {
            return
        }
        const params = {
            staff_id: emp_id
        }
        staff_search_api(params).then((res) => {
            setselected_option(null)
            setSelectedEmployee(res?.data?.staff_data)
            setCheckedItems(res?.data?.staff_menu)
        }).catch((err) => {
            console.error(err);

        })
    }
    useEffect(() => {
        document.getElementById("emp_reg_input").focus();
    }, []);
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
    const [system_roles, setsystem_roles] = useState()
    const get_data = () => {
        get_menus_api().then((res) => {
            setmenus_data(res?.data?.data)
            setsystem_roles(res?.data?.system_define_roles?.map((item) => {
                return {
                    value: item?.role_id,
                    label: item?.role_name
                }
            }))
        }).catch((err) => {
            console.error(err);

        })
    }
    useEffect(() => {
        get_data()
        get_staff_list()
    }, [])
    function buildMenuTree(menuItems, parentId = 0) {
        return menuItems
            ?.filter(item => item?.parent_id === parentId)
            ?.map(item => ({
                id: item?.id,
                menu_name: item?.menu_name,
                permissions: item?.permissions?.split(','),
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
                            user_id: selectedEmployee?.id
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
                user_id: item?.user_id,
                menu_id: item?.menu_id,
                permissions: item?.permissions
            }
        })
        const param = {
            user_role: processPermissions(menus_data, dummy),
            user_id: selectedEmployee?.id
        }
        create_user_role_menu_api(param).then((res) => {
            if (res) {
                OpenNotification("success", "Role Creaetd Successfully!")
            }
        }).catch((err) => {
            console.error(err);
        })
    }
    // console.log("checkedItems", checkedItems);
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
    // console.log(buildMenuTree(menus_data));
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
    const isIdPresent = (id) => {
        return checkedItems.hasOwnProperty(id);
    };
    const [dialogIsOpen, setIsOpen] = useState(false)

    const openDialog = () => {
        setIsOpen(true)
    }

    const onDialogClose = (e) => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = (e) => {
        console.log('onDialogOk', e)
        setIsOpen(false)
    }
    console.log([findMenuByName(buildMenuTree?.(menus_data), activeTab)]);

    const [text, settext] = useState("");
    return (
        <>
            <div>
                <NavHeading heading="USER ACCESS ROLE" />
                <div>
                    <div
                        style={{
                            background: "#f5f5fb",
                            borderTop: "1px solid #E2E2E2",
                            borderBottom: "1px solid #E2E2E2",
                        }}
                        className="flex items-center justify-between flex-wrap  pl-5 py-2 "
                    >
                        <div className="flex  ">
                            <div className="flex flex-row gap-2">
                                <Input
                                    style={{
                                        boxShadow:
                                            "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
                                    }}
                                    type="text"
                                    id="emp_reg_input"
                                    onChange={(e) => setemp_id(e.target.value)}
                                    onKeyPress={enterKeyPressed}
                                    value={emp_id}
                                    size="sm"
                                    placeholder="Employee ID"
                                    suffix={
                                        <HiSearch
                                            className="text-lg cursor-pointer"
                                            onClick={get_staff_search}
                                        />
                                    }
                                />
                                <Button
                                    size="sm"
                                    className="border border-gray-400"
                                    style={{
                                        boxShadow:
                                            "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
                                    }}
                                    icon={<ImTable size={20} />}
                                    onClick={() => openDialog()}
                                ></Button>
                            </div>
                            {/* <div className="max-w-[300px] mx-4">
                                <Select
                                    placeholder="Please Select"
                                    isDisabled={!selectedEmployee?.id}
                                    options={system_roles}
                                    value={system_roles?.filter((item) => item?.value == selected_option)}
                                    onChange={(e) => {
                                        // setSelectedEmployee(e)
                                        if (selectedEmployee?.id) {
                                            setselected_option(e?.value)
                                            get_checked_data(e?.value)
                                        }
                                    }}
                                    size="sm"
                                ></Select>
                            </div> */}
                        </div>

                        <div className=" xl:my-0" style={{ minHeight: "50px" }}>

                            <Card
                                bodyClass="p-1 px-3 m-0 flex  justify-between"
                                className="sm:min-w-[300px] w-full  border-0 "
                                style={{
                                    backgroundColor: "#f5f5fb",
                                }}
                            >
                                <div className="flex justify-center items-center">
                                    <Avatar
                                        size={48}
                                        src={selectedEmployee?.profile_pic ? get_staff_img_name(selectedEmployee?.profile_pic, db_name, selectedEmployee?.id) : undefined}
                                        className="ml-1"
                                        icon={<HiOutlineUser />}
                                        onError={(e) => e.target.src = ''} // Ensures fallback to icon if image fails
                                    />

                                    <div className="ml-2 " style={{ fontSize: "13px" }}>
                                        <p className="flex">
                                            <span className="font-bold ml-2">{selectedEmployee?.name}</span>
                                        </p>
                                        {/* <p className="flex">
                                            <span className="font-bold">{selectedEmployee?.father_name}</span>
                                        </p> */}
                                        <div className="flex">
                                            <Select
                                                placeholder="Select User Type"
                                                isDisabled={!selectedEmployee?.id}
                                                options={system_roles}
                                                value={system_roles?.filter((item) => item?.value == selected_option)}
                                                onChange={(e) => {
                                                    if (selectedEmployee?.id) {
                                                        setselected_option(e?.value);
                                                        get_checked_data(e?.value);
                                                    }
                                                }}
                                                size="sm"
                                                styles={{
                                                    control: (base) => ({
                                                        ...base,
                                                        minHeight: "26px",
                                                        height: "26px",
                                                        padding: "0px",
                                                        border: "none", // Remove border
                                                        boxShadow: "none", // Remove focus outline
                                                        backgroundColor: "transparent", // Optional: Make background transparent
                                                    }),
                                                    valueContainer: (base) => ({
                                                        ...base,
                                                        padding: "0px 8px",
                                                    }),
                                                    input: (base) => ({
                                                        ...base,
                                                        margin: "0px",
                                                        padding: "0px",
                                                    }),
                                                    indicatorsContainer: (base) => ({
                                                        ...base,
                                                        height: "26px",
                                                    }),
                                                }}
                                            />


                                        </div>
                                    </div>
                                </div>

                            </Card>

                        </div>
                    </div>
                </div>
                {/* <div className="flex flex-1 mt-4 mr-4 flex-end justify-end items-end">
                    <Button
                        onClick={save_data}
                        disabled={!selectedEmployee?.id}
                        variant={"solid"}
                    >
                        Save
                    </Button>
                </div> */}
                {/* <div className="grid grid-cols-3 gap-6 px-6 py-4">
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
                                {buildMenuTree(menus_data)?.map((item) => (
                                    <TabNav key={item?.id?.toString()} value={item?.id?.toString()} className={`flex-shrink-0 `}>
                                        <span style={{ backgroundColor: activeTab == item?.id || isIdPresent(item?.id) ? "#F3F5FF" : "transparent", color: activeTab == item?.id ? "#5046E3" : "#4D5566" }} className={`${activeTab == item?.id || isIdPresent(item?.id) ? ' px-2 rounded-md py-1' : ''}`}>{item?.menu_name}</span>
                                    </TabNav>
                                ))}
                            </TabList>
                        </Tabs>
                    </div>

                    <Button
                        onClick={save_data}
                        disabled={!selectedEmployee?.id}
                        variant="solid"
                        className="mx-4"
                    >
                        Save
                    </Button>
                </div>
                {/* {menus
            .filter((menu) => menu.id === 41) // Only show menus where id === 41
            .map((menu) => (
                <div key={menu.id}>{renderMenuTree(menu)}</div>
            ))} */}

                <div className="gap-12 mt-4 py-8 px-16">
                    {activeTab && menus_data && menus_data?.length > 0 && [findMenuByName(buildMenuTree?.(menus_data), activeTab)].length > 0 && [findMenuByName(buildMenuTree?.(menus_data), activeTab)]?.map?.(renderMenu)}
                </div>
            </div>
            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
                contentClassName="p-0 overflow-hidden"
                width={700}
                closable={false}

            // height={300}
            >
                <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
                    <h5 className="">Staff Table</h5>
                    <h5 className="flex items-center justify-center cursor-pointer">
                        <HiX onClick={onDialogClose} />
                    </h5>
                </div>
                {/* <Table>
                    <THead>
                        <Tr>
                            <Th>#</Th>
                            <Th>ID</Th>
                            <Th>NAME</Th>
                        </Tr>
                    </THead>

                    <TBody>
                        {teacher_list?.map((item, index) => {
                            console.log("item", item);

                            return (
                                <>
                                    <Tr>
                                        <Td>{index + 1}</Td>
                                        <Td>{item?.id}</Td>
                                        <Td>{item?.name}</Td>
                                    </Tr>
                                </>
                            )
                        })}

                    </TBody>
                </Table> */}

                <div className="flex justify-around items-center px-4 py-1">
                    <Input
                        type="text"
                        size={"sm"}
                        className="w-full"
                        placeholder="Search here.."
                        value={text}
                        onChange={(e) => {
                            settext(e.target.value);
                        }}
                    />
                </div>
                <div
                    className="w-full border"
                    style={{
                        height: "337px",
                        marginTop: "10px",
                        overflowY: "auto",
                        position: "relative",
                    }}
                >
                    <Table>
                        {/* Sticky Header */}
                        <THead style={{ position: "sticky", top: 0, background: "#fff", zIndex: 10 }}>
                            <Tr>
                                <Th>#</Th>
                                <Th>ID</Th>
                                <Th>NAME</Th>
                                <Th>FATHER NAME</Th>
                            </Tr>
                        </THead>

                        {/* Scrollable Table Body */}
                        <TBody>
                            {teacher_list?.map((item, index) => (
                                <Tr onClick={() => {
                                    setSelectedEmployee({
                                        name: item?.name,
                                        id: item?.id
                                    })
                                    onDialogClose()
                                }} key={item?.id || index}>
                                    <Td>{index + 1}</Td>
                                    <Td>{item?.id}</Td>
                                    <Td>{item?.name}</Td>
                                    <Td>{item?.father_name}</Td>
                                </Tr>
                            ))}
                        </TBody>
                    </Table>
                </div>

                {/* <div className="text-right p-8">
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
                </div> */}
            </Dialog>
            <div className="absolute bottom-4 right-4">
                <img src={doodle_role_bg} className="h-[300px] w-[300px]" />
            </div>
        </>
    );
};


export default AssignRoles;

