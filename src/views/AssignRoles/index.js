

import { Avatar, Button, Card, Checkbox, Dialog, Input, Select, Table, Tabs } from "components/ui";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import React, { useEffect, useState } from "react";
import { HiOutlineUser, HiSearch, HiX } from "react-icons/hi";
import { useSelector } from "react-redux";
import { create_user_role_menu_api, get_desg_api, get_menus_api, get_staff_list_api, get_staff_list_roles, get_system_role_menu_api, staff_search_api } from "services/SchoolService";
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
import { useLocation } from "react-router-dom";
import { useMediaQuery } from "@mui/material";

const AssignRoles = () => {
    const [checkedItems, setCheckedItems] = useState({});
    const route_data = useLocation()
    // console.log("route_data", route_data?.state?.staff_id);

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
        "6": "Cancel Fee",
        "7": "Custom Date"
    };




    const handleCheckboxChange = (parentId, menuId, value, type) => {
        setCheckedItems((prev) => {
            const parentSelections = prev[parentId] || { menu_name: "", sub_menus: [] };
            let subMenus = [...parentSelections.sub_menus];
            let submenuIndex = subMenus.findIndex((sub) => sub.id === menuId);

            if (type === "submenu") {
                console.log("sub menu call here");
                console.log("submenuIndex", submenuIndex);

                // If submenu is checked, add all permissions; if unchecked, remove it
                if (submenuIndex !== -1) {
                    subMenus.splice(submenuIndex, 1);
                } else {
                    const fullPermissions = Object.keys(permissionsMap); // Get all available permissions
                    subMenus.push({ id: menuId, name: value, permissions: fullPermissions }); // Add submenu with all permissions
                }
            } else if (type === "permission") {
                console.log("call here");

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
                    console.log("main call here");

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


    const renderMenu = (menu, parentId = null) => {
        return (
            <div key={menu?.id} className="px-0 mb-1">
                {/* {(menu?.id != 41 && menu?.id != 42 && menu?.id != 60) ? ( */}
                <div className="flex items-center gap-1 ">
                    {menu.icon && <VerticalMenuIcon icon={menu.icon} />}
                    <h3 className="font-semibold text-[16px] text-[#000000]">
                        {menu?.menu_name?.toUpperCase()}
                    </h3>
                </div>
                {/* ) : null} */}

                {menu?.id == 41 ? (
                    <div className="flex flex-row gap-8">
                        {Object.entries(
                            menu.sub_menu.reduce((groups, sub) => {
                                const keyword = sub.menu_name?.split(" ")[0]?.toLowerCase();
                                if (!groups[keyword]) groups[keyword] = [];
                                groups[keyword].push(sub);
                                return groups;
                            }, {})
                        ).map(([keyword, group]) => (
                            <div key={keyword}>
                                {/* Optional heading: */}
                                {/* <h3 className="font-semibold text-[16px] text-[#000000] ml-8">{keyword.toUpperCase()}</h3> */}
                                {group.map((sub) => renderSubMenu(sub, menu))}
                            </div>
                        ))}
                    </div>
                ) : (

                    menu?.sub_menu.map((sub) => renderSubMenu(sub, menu))
                )}
            </div>
        );

    }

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
                            disabled={!selectedEmployee?.id}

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
                                disabled={!selectedEmployee?.id}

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


    const [selected_desgination, setselected_desgination] = useState(null)

    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [emp_id, setemp_id] = useState(route_data?.state?.staff_id ? route_data?.state?.staff_id : '')
    const [teacher_list, setteacher_list] = useState([]);
    const [selected_option, setselected_option] = useState([])
    const get_staff_list = (text) => {
        get_staff_list_roles({ query: text, desgination_id: selected_desgination })
            .then((res) => {
                setteacher_list(
                    res.data
                );
            })
            .catch((err) => {
                console.log(err);
            });
    };
    const get_staff_search = (id) => {
        if (!emp_id && (id == null || id == undefined)) {
            return;
        }
        const params = {
            staff_id: emp_id || id
        };
        staff_search_api(params)
            .then((res) => {
                setselected_option(null);
                setSelectedEmployee(res?.data?.staff_data);
                setCheckedItems(res?.data?.staff_menu);

            })
            .catch((err) => {
                console.error(err);
            });
    };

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
            user_id: selectedEmployee?.id,
            role_type: selectedRole,
            update_role_type: route_data?.state?.staff_id ? route_data?.state?.role_type != selectedRole : true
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

    // console.log("checkedItems", checkedItems);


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

    const onDialogOk = (e) => {
        console.log('onDialogOk', e)
        setIsOpen(false)
    }
    const [text, settext] = useState("");
    const [selectedRole, setselectedRole] = useState("")

    useEffect(() => {
        if (text || selected_option != null) {
            get_staff_list(text)
        }
    }, [text, selected_desgination])
    const [pickup_list, setpickup_list] = useState([]);
    const get_pickups = () => {
        get_desg_api()
            .then((res) => {
                function formatDesignations(data) {
                    // Define the mapping for desig_type prefixes
                    const typePrefix = {
                        3: "M~",
                        1: "T~",
                        2: "NT~"
                    };
                    // Sort the data by desig_type in descending order
                    data.sort((a, b) => b.desig_type - a.desig_type);
                    // Transform the data into the required format
                    return data.map(item => ({
                        label: `${typePrefix[item.desig_type] || ''}${item.designation}`,
                        value: item.id
                    }));
                }

                setpickup_list(formatDesignations(res.data));
            })
            .catch((err) => {
                console.log(err);
            });
    };
    useEffect(get_pickups, []);
    useEffect(() => {
        if (route_data?.state?.staff_id) {
            get_staff_search(route_data?.state?.staff_id)
        }
    }, [route_data?.state?.staff_id])


    const matches = useMediaQuery("(max-width:1280px)");
    const uiMatches = useMediaQuery("(min-width:1152px)");
    const accessMatches = useMediaQuery("(max-width:720px)");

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
                        className="flex items-center justify-between flex-wrap  px-5 py-1"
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
                        </div>

                        {/* <div className=" xl:my-0" style={{ minHeight: "50px" }}> */}
                        <div className="">

                            {/* <Card
                                bodyClass=" flex  justify-between"
                                className="sm:min-w-[300px] w-full  border-0 "
                                style={{
                                    backgroundColor: "#f5f5fb",
                                }}
                            >
                                {selectedEmployee?.name && <div className="flex justify-center items-center">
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
                                        <div className="flex">
                                            <Select
                                                placeholder="Select User Type"
                                                isDisabled={!selectedEmployee?.id}
                                                options={system_roles}
                                                // value={system_roles?.filter((item) => item?.value == selected_option || item?.label == selectedEmployee?.role_type)}
                                                value={
                                                    system_roles?.find(
                                                        (item) =>
                                                            item?.value === selected_option ||
                                                            item?.label === selectedEmployee?.role_type
                                                    )
                                                }

                                                onChange={(e) => {
                                                    if (selectedEmployee?.id) {
                                                        setselected_option(e?.value);
                                                        setselectedRole(e?.label)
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
                                </div>}

                            </Card> */}



                            <div
                                bodyClass=" flex  justify-between"
                                // className="sm:min-w-[300px] w-full  border-0 "
                                className=" w-full  border-0 "
                                style={{
                                    backgroundColor: "#f5f5fb",
                                }}
                            >
                                {selectedEmployee?.name && <div className="flex justify-center items-center">
                                    <Avatar
                                        size={48}
                                        src={selectedEmployee?.profile_pic ? get_staff_img_name(selectedEmployee?.profile_pic, db_name, selectedEmployee?.id) : undefined}
                                        className="ml-1"
                                        icon={<HiOutlineUser />}
                                        onError={(e) => e.target.src = ''} // Ensures fallback to icon if image fails
                                    />

                                    <div className="ml-2 " style={{ fontSize: "13px" }}>
                                        <p className="ml-2 font-bold">
                                            {selectedEmployee?.name}{' '}
                                            <span className="text-[10px] font-semibold">({selectedEmployee?.m_designation?.designation})</span>
                                        </p>

                                        <div className="flex">
                                            <Select
                                                placeholder="Select User Type"
                                                isDisabled={!selectedEmployee?.id}
                                                options={system_roles}
                                                // value={system_roles?.filter((item) => item?.value == selected_option || item?.label == selectedEmployee?.role_type)}
                                                value={
                                                    system_roles?.find(
                                                        (item) =>
                                                            item?.value === selected_option ||
                                                            item?.label === selectedEmployee?.role_type
                                                    )
                                                }

                                                onChange={(e) => {
                                                    if (selectedEmployee?.id) {
                                                        setselected_option(e?.value);
                                                        setselectedRole(e?.label)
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
                                </div>}

                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between items-center border border-b">
                    <div className="flex-1 overflow-x-auto ">
                        <Tabs
                            onChange={(value) => setActiveTab(value)}
                            defaultValue={activeTab}
                            className="w-full"
                        >
                            <TabList className="flex w-max min-w-full overflow-x-auto scrollbar-hide">
                                {/* {buildMenuTree(menus_data)?.map((item) => {
                                    console.log("Menu Item:", item); // 👈 log the item here
                                    return (
                                        <TabNav key={item?.id?.toString()} value={item?.id?.toString()} className={`flex-shrink-0`}>
                                            <span
                                                style={{
                                                    backgroundColor:
                                                        activeTab == item?.id || isIdPresent(item?.id)
                                                            ? "#F3F5FF"
                                                            : "transparent",
                                                    color:
                                                        activeTab == item?.id
                                                            ? "#5046E3"
                                                            : "#4D5566"
                                                }}
                                                className={`${activeTab == item?.id || isIdPresent(item?.id)
                                                        ? ' px-2 rounded-md py-1'
                                                        : ''
                                                    }`}
                                            >
                                                {item?.menu_name}
                                            </span>
                                        </TabNav>
                                    );
                                })} */}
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
                        disabled={!selectedEmployee?.id}
                        variant="solid"
                        className="mx-4"
                    >
                        Save
                    </Button>
                </div>
                {/* <div className="gap-12 mt-0 py-4 px-16"> */}
                {/* {`${uiMatches ? "" : "text-[13px]"}`} */}
                <div className={`mt-0 py-4  ${accessMatches ? "px-8" : "px-16"}`}>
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
            >
                <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
                    <h5 className="">Staff Table</h5>
                    <h5 className="flex items-center justify-center cursor-pointer">
                        <HiX onClick={onDialogClose} />
                    </h5>
                </div>
                <div className="flex flex-row items-center gap-x-4  gap-2 px-4 py-1">

                    <Input
                        type="text"
                        size="sm"
                        className="w-1/2"
                        placeholder="Search here.."
                        value={text}
                        onChange={(e) => settext(e.target.value)}

                    />
                    <Select
                        onChange={(e) => setselected_desgination(e?.value)}
                        placeholder="Select Designation"
                        options={pickup_list}
                        className="w-1/2"
                        size="sm"
                    />
                </div>

                <div
                    className="w-full border"
                    style={{
                        height: "337px",
                        // marginTop: "2px",
                        overflowY: "auto",
                        position: "relative",
                    }}
                >
                    <table className="w-full">
                        {/* Sticky Header */}
                        <thead style={{ position: "sticky", top: 0, background: "#fff", zIndex: 10 }}>
                            <tr className={`h-[35px] ${uiMatches ? "" : "text-[13px]"}`}>
                                <th className="">#</th>
                                <th className="text-left">ID</th>
                                <th className="px-5 text-left">NAME</th>
                                <th className="px-5 text-left">FATHER NAME</th>
                            </tr>
                        </thead>

                        {/* Scrollable Table Body */}
                        <tbody>
                            {teacher_list?.map((item, index) => (
                                <tr className={`cursor-pointer h-[40px] border-b ${uiMatches ? "" : "text-[12px]"}`}
                                    onClick={() => {
                                        setSelectedEmployee({
                                            name: item?.name,
                                            id: item?.id
                                        })
                                        setemp_id(item?.id)
                                        onDialogClose()
                                        const params = {
                                            staff_id: item?.id
                                        };
                                        function findRoleValueByText(searchText) {
                                            if (!searchText) return [];
                                            return system_roles
                                                .filter(role =>
                                                    role.label &&
                                                    role.label.toLowerCase().replaceAll(" ", "") === searchText.toLowerCase().replaceAll(" ", "")
                                                )
                                                .map(role => role.value);
                                        }
                                        staff_search_api(params)
                                            .then((res) => {
                                                setselected_option(findRoleValueByText(res?.data?.staff_data?.role_type))
                                                setSelectedEmployee(res?.data?.staff_data);
                                                setCheckedItems(res?.data?.staff_menu);
                                            })
                                            .catch((err) => {
                                                console.error(err);
                                            });
                                    }} key={item?.id || index}>
                                    <td className="pl-2">{index + 1}</td>
                                    <td className="text-left">{item?.staff_id}</td>
                                    <td className="px-5">{item?.name}</td>
                                    <td className="px-5">{item?.father_name}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Dialog>
            {/* <div className="absolute bottom-4 right-4 ">
                <img src={doodle_role_bg} className="h-[300px] w-[300px]" />
            </div> */}

            {!matches && (
                <div className="absolute bottom-4 right-4 ">
                    <img src={doodle_role_bg} className="h-[300px] w-[300px]" />
                </div>
            )}
        </>
    );
};


export default AssignRoles;