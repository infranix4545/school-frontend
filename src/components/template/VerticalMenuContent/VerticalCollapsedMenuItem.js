// import React, { useState } from "react";
// import { Menu, Dropdown } from "components/ui";
// import { Link, useLocation } from "react-router-dom";
// import VerticalMenuIcon from "./VerticalMenuIcon";
// import { Trans } from "react-i18next";
// import { AuthorityCheck } from "components/shared";
// import useMenuActive from "utils/hooks/useMenuActive";
// // import PDF_filter from 'views/PDF_Nav_title'
// import PDF_Nav_title from "views/PDF/PDF_Nav_title";
// import { close_confirm_dialog } from "utilities/Confirm_Dialog";

// const { MenuItem, MenuCollapse } = Menu;


// // const DefaultItem = ({
// //   nav,
// //   onLinkClick,
// //   userAuthority,
// //   activedRoute,
// //   dialog_props,
// // }) => {
// //   const [openMenus, setOpenMenus] = useState({});
// //   const { pathname } = useLocation()
// //   const toggleMenu = (key) => {
// //     setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
// //   };

// //   /**
// //    * Recursively render menu items & submenus
// //    * @param {Object} item - Current menu item
// //    * @param {number} level - Current nesting level
// //    */
// //   const renderMenu = (item, level = 0) => {
// //     const isExpanded = openMenus[item.key] || false;
// //     const hasChildren = item?.subMenu && item?.subMenu?.length > 0;


// //     // Indent nested items
// //     const indentStyle = {
// //       // marginLeft: level * 10,
// //     };

// //     // If the item has submenus, render a collapsible header
// //     if (hasChildren) {
// //       return (
// //         <AuthorityCheck
// //           key={item.key}
// //           userAuthority={userAuthority}
// //           authority={item.authority}
// //         >
// //           <div
// //             style={{
// //               ...indentStyle,
// //               position: "relative",
// //               // height:"40px",
// //               padding: "2px 0px",
// //               // borderRadius: level === 0 ? "6px" : "0",
// //               overflow: "visible",
// //               // backgroundColor: level === 0 ? "#f0f0f0" : "transparent",
// //             }}
// //           >
// //             {/* Collapsible header */}
// //             <div
// //               style={{
// //                 display: "flex",
// //                 alignItems: "center",
// //                 cursor: "pointer",
// //                 // padding: "0px 6px",
// //                 //   borderRadius: level === 0 ? "6px" : "0",
// //                 //   backgroundColor: isExpanded ? "#f3f5ff" : undefined,
// //                 position: "relative",
// //               }}
// //               onClick={() => toggleMenu(item.key)}
// //             >
// //               {/* Icon on the left (optional) */}
// //               {item.icon && (
// //                 <VerticalMenuIcon icon={item.icon}
// //                 //   style={{ marginRight: 8 }}
// //                 />
// //               )}

// //               {/* Title */}
// //               <span style={{ fontWeight: "600", fontSize: "15px" }}>
// //                 <Trans i18nKey={item.translateKey} defaults={item.title} />
// //               </span>

// //               {/* Expand/Collapse icon (plus/minus) on the right */}
// //               <span
// //                 style={{
// //                   marginLeft: "auto",
// //                   fontSize: "22px",
// //                   color: "#666"
// //                 }}>
// //                 {isExpanded ? "–" : "+"}
// //               </span>

// //               {/* Active Route Indicator (left bar) */}
// //               {activedRoute?.key === item.key && (
// //                 <div
// //                   style={{
// //                     position: "absolute",
// //                     height: "100%",
// //                     width: "4px",
// //                     left: 0,
// //                     top: 0,
// //                     borderRadius: "2px",
// //                     backgroundColor: "#000",
// //                   }}
// //                 />
// //               )}
// //             </div>

// //             {/* Children */}
// //             {isExpanded && (
// //               <div
// //                 style={{
// //                   paddingLeft: 16,
// //                   marginLeft: 8,
// //                   marginTop: 0,
// //                   overflow: "visible",
// //                   borderLeft: "1px solid #ccc",
// //                 }}
// //               >
// //                 {item.subMenu.map((child) => renderMenu(child, level + 1))}
// //               </div>
// //             )}
// //           </div>
// //         </AuthorityCheck>
// //       );
// //     }

// //     // Leaf item (no subMenu)
// //     return (
// //       <AuthorityCheck
// //         key={item.key}
// //         userAuthority={userAuthority}
// //         authority={item.authority}
// //       >
// //         <MenuItem
// //           onClick={
// //             item?.link_type === "report"
// //               ? () =>
// //                 dialog_props?.close_confirm_dialog &&
// //                 dialog_props?.close_confirm_dialog()
// //               : () =>
// //                 onLinkClick?.({
// //                   key: item?.key,
// //                   title: item?.title,
// //                   path: item?.path,
// //                 })
// //           }
// //           eventKey={item?.key}
// //           style={{
// //             ...indentStyle,
// //             position: "relative",
// //             marginBottom: "0px",
// //             padding: "0px 8px",
// //             width: "100%",
// //             fontWeight: "normal",
// //           }}
// //         >
// //           {activedRoute?.key === item?.key && (
// //             <div
// //               style={{
// //                 position: "absolute",
// //                 height: "100%",
// //                 width: "0px",
// //                 left: 0,
// //                 top: 0,
// //                 borderRadius: "2px",
// //                 backgroundColor: "#000",
// //               }}
// //             />
// //           )}

// //           {/* Use display: block or flex + width: 100% so Link fills the row */}
// //           <Link
// //             to={item?.path}
// //             style={{
// //               display: "block",         // or "flex" if you need items aligned
// //               width: "100%",            // ensures full-width click area
// //               textDecoration: "none",
// //               // color: activedRoute?.key === item?.key ? "#5046E3" : "#333",
// //               fontSize: "13px",
// //               fontWeight: 500,
// //               paddingLeft: 0,           // optional indentation

// //             }}
// //           >
// //             <Trans i18nKey={item?.translateKey} defaults={item?.title} />
// //           </Link>
// //         </MenuItem>

// //       </AuthorityCheck>
// //     );
// //   };

// //   return (
// //     <div style={{ overflow: "visible", position: "relative", paddingLeft: "8px", paddingRight: "8px", paddingTop: "13px" }}>
// //       {renderMenu(nav)}
// //     </div>
// //   );
// // };

// // const CollapsedItem = ({
// //   nav,
// //   onLinkClick,
// //   userAuthority,
// //   direction,
// //   activedRoute,
// // }) => {
// //   // console.log({ nav, activedRoute })

// //   const activated_key = nav.key == activedRoute?.parentKey;

// //   const menuItem = (
// //     <MenuItem
// //       key={nav.key}
// //       eventKey={nav.key}
// //       style={{
// //         color: activated_key && "#5046E3",
// //         backgroundColor: activated_key && "#f3f5ff",
// //       }}
// //       className="mb-2"
// //     >
// //       <VerticalMenuIcon icon={nav.icon} />
// //     </MenuItem>
// //   );

// //   return (
// //     <AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
// //       <Dropdown
// //         trigger="hover"
// //         renderTitle={menuItem}
// //         placement={
// //           direction === "rtl"
// //             ? nav.key == "reportMenu"
// //               ? "middle-end-bottom"
// //               : "middle-end-top"
// //             : nav.key == "reportMenu"
// //             ? "middle-start-bottom"
// //             : "middle-start-top"
// //         }
// //       >
// //         {nav.subMenu.map((subNav) => {
// //           return (
// //             <AuthorityCheck
// //               userAuthority={userAuthority}
// //               authority={subNav.authority}
// //               key={subNav.key}
// //             >
// //               {subNav.link_type == "report" && (
// //                 <Dropdown.Item
// //                   eventKey={subNav.key}
// //                   onClick={close_confirm_dialog}
// //                   style={{
// //                     borderLeft: "1px solid gray",
// //                     backgroundColor: "#fff",
// //                     borderRadius: "0px",
// //                     fontWeight: "100",
// //                   }}
// //                 >
// //                   {activedRoute?.key == subNav.key && (
// //                     <div
// //                       style={{
// //                         position: "absolute",
// //                         height: "20px",
// //                         width: "4px",
// //                         left: "2.5%",
// //                         borderRadius: "2px",
// //                         backgroundColor: "#000",
// //                       }}
// //                     ></div>
// //                   )}

// //                   <PDF_Nav_title subNav={subNav} />
// //                 </Dropdown.Item>
// //               )}
// //               {subNav.link_type != "report" && (
// //                 <Dropdown.Item
// //                   eventKey={subNav.key}
// //                   style={{
// //                     borderLeft: "1px solid gray",
// //                     backgroundColor: "#fff",
// //                     borderRadius: "0px",
// //                     fontWeight: "100",
// //                   }}
// //                 >
// //                   {activedRoute?.key == subNav.key && (
// //                     <div
// //                       style={{
// //                         position: "absolute",
// //                         height: "20px",
// //                         width: "4px",
// //                         left: "2.5%",
// //                         borderRadius: "2px",
// //                         backgroundColor: "#000",
// //                       }}
// //                     ></div>
// //                   )}
// //                   {subNav.path ? (
// //                     <Link
// //                       className="h-full w-full flex items-center"
// //                       style={{
// //                         borderRadius: "5px",
// //                         fontSize: "13px",
// //                         fontWeight: "500",
// //                         paddingLeft: "11px",
// //                         backgroundColor:
// //                           activedRoute?.key == subNav.key && "#f3f5ff",
// //                         color: activedRoute?.key == subNav.key && "#5046E3",
// //                       }}
// //                       onClick={() =>
// //                         onLinkClick?.({
// //                           key: subNav.key,
// //                           title: subNav.title,
// //                           path: subNav.path,
// //                         })
// //                       }
// //                       to={subNav.path}
// //                     >
// //                       <span>
// //                         <Trans
// //                           i18nKey={subNav.translateKey}
// //                           defaults={subNav.title}
// //                         />
// //                       </span>
// //                     </Link>
// //                   ) : (
// //                     <span>
// //                       <Trans
// //                         i18nKey={subNav.translateKey}
// //                         defaults={subNav.title}
// //                       />
// //                     </span>
// //                   )}
// //                 </Dropdown.Item>
// //               )}
// //             </AuthorityCheck>
// //           );
// //         })}
// //       </Dropdown>
// //     </AuthorityCheck>
// //   );
// // };

// const DefaultItem = ({
//   nav,
//   onLinkClick,
//   userAuthority,
//   activedRoute,
//   dialog_props,
// }) => {
//   const [openMenus, setOpenMenus] = useState({});
//   const { pathname } = useLocation();

//   const toggleMenu = (key) => {
//     setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
//   };

//   /**
//    * Check if a menu item or any of its submenus are active based on the pathname
//    */
//   const isMenuActive = (item) => {
//     if (item.path === pathname) return true; // Direct match

//     if (item.subMenu && item.subMenu.length > 0) {
//       return item.subMenu.some((sub) => isMenuActive(sub)); // Recursively check submenus
//     }

//     return false;
//   };

//   /**
//    * Recursively render menu items & submenus
//    * @param {Object} item - Current menu item
//    * @param {number} level - Current nesting level
//    */
//   const renderMenu = (item, level = 0) => {
//     if (item.is_visible === false) return null; 
//     const isExpanded = openMenus[item.key] || isMenuActive(item); // Auto-expand if active
//     const hasChildren = item?.subMenu && item?.subMenu?.length > 0;
//     const isActive = isMenuActive(item); // Check if the menu is active

//     if (hasChildren) {
//       return (
//         <AuthorityCheck key={item.key} userAuthority={userAuthority} authority={item.authority}>
//           <div style={{ position: "relative", padding: "2px 0px" }}>
//             {/* Collapsible Header */}
//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 cursor: "pointer",
//                 position: "relative",
//                 // color: "#333", // Apply green color if active
//                 fontWeight: isActive ? "bold" : "normal",
//               }}
//               onClick={() => toggleMenu(item.key)}
//             >
//               {/* Icon */}
//               {item.icon && <VerticalMenuIcon icon={item.icon} />}

//               {/* Title */}
//               <span style={{ fontWeight: "600", fontSize: "15px" }}>
//                 <Trans i18nKey={item.translateKey} defaults={item.title} />
//               </span>

//               {/* Expand/Collapse Icon */}
//               <span style={{ marginLeft: "auto", fontSize: "22px", color: "#666" }}>
//                 {isExpanded ? "–" : "+"}
//               </span>

//               {/* Active Route Indicator */}
//               {/* {isActive && (
//                 <div style={{
//                   position: "absolute",
//                   height: "100%",
//                   width: "4px",
//                   left: 0,
//                   top: 0,
//                   borderRadius: "2px",
//                   backgroundColor: "green", // Change active indicator color to green
//                 }} />
//               )} */}
//             </div>

//             {/* Submenus */}
//             {isExpanded && (
//               <div style={{ paddingLeft: 16, marginLeft: 8, borderLeft: "1px solid #ccc" }}>
//                 {item.subMenu.map((child) => renderMenu(child, level + 1))}
//               </div>
//             )}
//           </div>
//         </AuthorityCheck>
//       );
//     }

//     // Leaf Item (No SubMenu)
//     return (
//       <AuthorityCheck key={item.key} userAuthority={userAuthority} authority={item.authority}>
//         <MenuItem
//           onClick={() => onLinkClick?.({ key: item?.key, title: item?.title, path: item?.path })}
//           eventKey={item?.key}
//           style={{
//             position: "relative",
//             // padding: "0px 8px",
//             fontWeight: isActive ? "bold" : "normal",
//             color: isActive ? "green" : "#333", // Apply green color if active
//           }}
//         >
//           {isActive && (
//             <div style={{
//               position: "absolute",
//               height: "60%",
//               width: "4px",
//               left: "-8.8%",
//               top: "15%",
//               borderRadius: "2px",
//               backgroundColor: "#5046e3",
//             }} />
//           )}

//           <Link to={item?.path} style={{
//             display: "block",
//             width: "100%",
//             textDecoration: "none",
//             fontSize: "13px",
//             fontWeight: isActive ? 700 : 500,
//             color: isActive ? "#5046e3" : "#333",
//             backgroundColor: isActive ? "#f3f5ff" : "transparent",
//             padding: "8px",
//             borderRadius: "3px"
//           }}>
//             <Trans i18nKey={item?.translateKey} defaults={item?.title} />
//           </Link>
//         </MenuItem>
//       </AuthorityCheck>
//     );
//   };

//   return (
//     <div style={{ overflow: "visible", position: "relative", paddingLeft: "8px", paddingRight: "8px", paddingTop: "13px" }}>
//       {renderMenu(nav)}
//     </div>
//   );
// };



// const CollapsedItem = ({
//   nav,
//   onLinkClick,
//   userAuthority,
//   direction,
//   activedRoute,
// }) => {
//   const activated_key = nav.key === activedRoute?.parentKey;

//   const menuItem = (
//     <MenuItem
//       key={nav.key}
//       eventKey={nav.key}
//       style={{
//         color: activated_key && "#5046E3",
//         backgroundColor: activated_key && "#f3f5ff",
//       }}
//       className="mb-2"
//     >
//       <VerticalMenuIcon icon={nav.icon} />
//     </MenuItem>
//   );

//   const renderSubMenu = (subNav) => {
//     return (
//       <AuthorityCheck
//         userAuthority={userAuthority}
//         authority={subNav.authority}
//         key={subNav.key}
//       >
//         {subNav.subMenu && subNav.subMenu.length > 0 ? (
//           <Dropdown
//             trigger="hover"
//             renderTitle={
//               <Dropdown.Item
//                 eventKey={subNav.key}
//                 style={{
//                   borderLeft: "1px solid gray",
//                   backgroundColor: "#fff",
//                   borderRadius: "0px",
//                   fontWeight: "100",
//                 }}
//               >
//                 {activedRoute?.key === subNav.key && (
//                   <div
//                     style={{
//                       position: "absolute",
//                       height: "20px",
//                       width: "4px",
//                       left: "2.5%",
//                       borderRadius: "2px",
//                       backgroundColor: "#000",
//                     }}
//                   ></div>
//                 )}
//                 <span>
//                   <Trans
//                     i18nKey={subNav.translateKey}
//                     defaults={subNav.title}
//                   />
//                 </span>
//               </Dropdown.Item>
//             }
//             placement={
//               direction === "rtl"
//                 ? subNav.key === "reportMenu"
//                   ? "middle-end-bottom"
//                   : "middle-end-top"
//                 : subNav.key === "reportMenu"
//                   ? "middle-start-bottom"
//                   : "middle-start-top"
//             }
//           >
//             {subNav.subMenu.map((nestedSubNav) => renderSubMenu(nestedSubNav))}
//           </Dropdown>
//         ) : (
//           <Dropdown.Item
//             eventKey={subNav.key}
//             onClick={() =>
//               subNav.link_type === "report" ? close_confirm_dialog() : null
//             }
//             style={{
//               borderLeft: "1px solid gray",
//               backgroundColor: "#fff",
//               borderRadius: "0px",
//               fontWeight: "100",
//             }}
//           >
//             {activedRoute?.key === subNav.key && (
//               <div
//                 style={{
//                   position: "absolute",
//                   height: "20px",
//                   width: "4px",
//                   left: "2.5%",
//                   borderRadius: "2px",
//                   backgroundColor: "#000",
//                 }}
//               ></div>
//             )}
//             {subNav.path ? (
//               <Link
//                 className="h-full w-full flex items-center"
//                 style={{
//                   borderRadius: "5px",
//                   fontSize: "13px",
//                   fontWeight: "500",
//                   paddingLeft: "11px",
//                   backgroundColor:
//                     activedRoute?.key === subNav.key && "#f3f5ff",
//                   color: activedRoute?.key === subNav.key && "#5046E3",
//                 }}
//                 onClick={() =>
//                   onLinkClick?.({
//                     key: subNav.key,
//                     title: subNav.title,
//                     path: subNav.path,
//                   })
//                 }
//                 to={subNav.path}
//               >
//                 <span>
//                   <Trans
//                     i18nKey={subNav.translateKey}
//                     defaults={subNav.title}
//                   />
//                 </span>
//               </Link>
//             ) : (
//               <span>
//                 <Trans i18nKey={subNav.translateKey} defaults={subNav.title} />
//               </span>
//             )}
//           </Dropdown.Item>
//         )}
//       </AuthorityCheck>
//     );
//   };

//   return (
//     <AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
//       <Dropdown
//         trigger="hover"
//         renderTitle={menuItem}
//         placement={
//           direction === "rtl"
//             ? nav.key === "reportMenu"
//               ? "middle-end-bottom"
//               : "middle-end-top"
//             : nav.key === "reportMenu"
//               ? "middle-start-bottom"
//               : "middle-start-top"
//         }
//       >
//         {nav.subMenu.map((subNav) => renderSubMenu(subNav))}
//       </Dropdown>
//     </AuthorityCheck>
//   );
// };

// const VerticalCollapsedMenuItem = ({ sideCollapsed, ...rest }) => {
//   return sideCollapsed ? (
//     <CollapsedItem {...rest} />
//   ) : (
//     <DefaultItem {...rest} />
//   );
// };

// export default VerticalCollapsedMenuItem;


import React, { useEffect, useRef, useState } from "react";
import { Menu, Dropdown } from "components/ui";
import { Link, useLocation } from "react-router-dom";
import VerticalMenuIcon from "./VerticalMenuIcon";
import { Trans } from "react-i18next";
import { AuthorityCheck } from "components/shared";
import useMenuActive from "utils/hooks/useMenuActive";
// import PDF_filter from 'views/PDF_Nav_title'
import PDF_Nav_title from "views/PDF/PDF_Nav_title";
import { close_confirm_dialog } from "utilities/Confirm_Dialog";
const { MenuItem, MenuCollapse } = Menu;
const DefaultItem = ({
  nav,
  onLinkClick,
  userAuthority,
  activedRoute,
  dialog_props,
}) => {
  const [openMenus, setOpenMenus] = useState({});
  const { pathname } = useLocation();
  // const toggleMenu = (key) => {
  //   setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  // };
  const [lastExpandedKey, setLastExpandedKey] = useState(null);
  const toggleMenu = (key) => {
    setOpenMenus((prev) => {
      const isOpening = !prev[key];
      if (isOpening) {
        setLastExpandedKey(key); // mark which was just opened
      }
      return { ...prev, [key]: isOpening };
    });
  };
  /**
   * Check if a menu item or any of its submenus are active based on the pathname
   */
  const isMenuActive = (item) => {
    if (item.path === pathname) return true; // Direct match
    if (item.subMenu && item.subMenu.length > 0) {
      return item.subMenu.some((sub) => isMenuActive(sub)); // Recursively check submenus
    }
    return false;
  };
  /**
   * Recursively render menu items & submenus
   * @param {Object} item - Current menu item
   * @param {number} level - Current nesting level
   */
  // const renderMenu = (item, level = 0) => {
  //   if (item.is_visible === false) return null;
  //   const isExpanded = openMenus[item.key] || isMenuActive(item); // Auto-expand if active
  //   const hasChildren = item?.subMenu && item?.subMenu?.length > 0;
  //   const isActive = isMenuActive(item); // Check if the menu is active
  //   if (hasChildren) {
  //     return (
  //       <AuthorityCheck key={item.key} userAuthority={userAuthority} authority={item.authority}>
  //         <div style={{ position: "relative", padding: "2px 0px" }}>
  //           {/* Collapsible Header */}
  //           <div
  //             style={{
  //               display: "flex",
  //               alignItems: "center",
  //               cursor: "pointer",
  //               position: "relative",
  //               // color: "#333", // Apply green color if active
  //               fontWeight: isActive ? "bold" : "normal",
  //             }}
  //             onClick={() => toggleMenu(item.key)}
  //           >
  //             {/* Icon */}
  //             {item.icon && <VerticalMenuIcon icon={item.icon} />}
  //             {/* Title */}
  //             <span style={{ fontWeight: "600", fontSize: "15px" }}>
  //               <Trans i18nKey={item.translateKey} defaults={item.title} />
  //             </span>
  //             {/* Expand/Collapse Icon */}
  //             <span style={{ marginLeft: "auto", fontSize: "22px", color: "#666" }}>
  //               {isExpanded ? "–" : "+"}
  //             </span>
  //           </div>
  //           {/* Submenus */}
  //           {isExpanded && (
  //             <div style={{ paddingLeft: 16, marginLeft: 8, borderLeft: "1px solid #ccc" }}>
  //               {item.subMenu.map((child) => renderMenu(child, level + 1))}
  //             </div>
  //           )}
  //         </div>
  //       </AuthorityCheck>
  //     );
  //   }
  //   // Leaf Item (No SubMenu)
  //   return (
  //     <AuthorityCheck key={item.key} userAuthority={userAuthority} authority={item.authority}>
  //       <MenuItem
  //         onClick={() => onLinkClick?.({ key: item?.key, title: item?.title, path: item?.path })}
  //         eventKey={item?.key}
  //         style={{
  //           position: "relative",
  //           padding: "0px 0px",
  //           fontWeight: isActive ? "bold" : "normal",
  //           color: isActive ? "green" : "#333", // Apply green color if active
  //         }}
  //       >
  //         {isActive && (
  //           <div style={{
  //             position: "absolute",
  //             height: "60%",
  //             width: "4px",
  //             left: "-8.8%",
  //             top: "15%",
  //             borderRadius: "2px",
  //             backgroundColor: "#5046E3",
  //           }} />
  //         )}
  //         <Link to={item?.path} style={{
  //           display: "block",
  //           width: "100%",
  //           textDecoration: "none",
  //           fontSize: "13px",
  //           fontWeight: isActive ? 700 : 500,
  //           color: isActive ? "#5046E3" : "#333",
  //           backgroundColor: isActive ? "#F3F5FF" : "transparent",
  //           padding: "10px",
  //           borderRadius: "3px"
  //         }}>
  //           <Trans i18nKey={item?.translateKey} defaults={item?.title} />
  //         </Link>
  //       </MenuItem>
  //     </AuthorityCheck>
  //   );
  // };
  const MenuItemWrapper = ({ isExpanded, children, shouldScroll, onScrolled }) => {
    const ref = useRef();
    useEffect(() => {
      if (shouldScroll && ref.current) {
        ref.current.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "nearest",
        });
        // Let parent know scroll is done — to reset the scroll trigger
        if (onScrolled) {
          onScrolled();
        }
      }
    }, [shouldScroll]);
    return <div ref={ref}>{children}</div>;
  };

  const renderMenu = (item, level = 0) => {
    if (item.is_visible === false) return null;
    const isExpanded = openMenus[item.key] || isMenuActive(item);
    const hasChildren = item?.subMenu && item?.subMenu?.length > 0;
    const isActive = isMenuActive(item);

    if (hasChildren) {
      return (
        <AuthorityCheck key={item.key} userAuthority={userAuthority} authority={item.authority}>
          <MenuItemWrapper isExpanded={isExpanded}
            shouldScroll={lastExpandedKey === item.key}
            onScrolled={() => setLastExpandedKey(null)}>
            <div style={{ position: "relative", padding: "2px 0px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  cursor: "pointer",
                  position: "relative",
                  fontWeight: isActive ? "bold" : "normal",
                }}
                onClick={() => toggleMenu(item.key)}
              >
                {item.icon && <VerticalMenuIcon icon={item.icon} />}
                <span style={{ fontWeight: "600", fontSize: "15px" }}>
                  <Trans i18nKey={item.translateKey} defaults={item.title} />
                </span>
                <span style={{ marginLeft: "auto", fontSize: "22px", color: "#666" }}>
                  {isExpanded ? "–" : "+"}
                </span>
              </div>

              {isExpanded && (
                <div style={{ paddingLeft: 16, marginLeft: 8, borderLeft: "1px solid #ccc" }}>
                  {item.subMenu.map((child) => renderMenu(child, level + 1))}
                </div>
              )}
            </div>
          </MenuItemWrapper>
        </AuthorityCheck>
      );
    }

    return (
      <AuthorityCheck key={item.key} userAuthority={userAuthority} authority={item.authority}>
        <MenuItemWrapper isExpanded={isExpanded}
          shouldScroll={lastExpandedKey === item.key}
          onScrolled={() => setLastExpandedKey(null)}>
          <MenuItem
            onClick={() => onLinkClick?.({ key: item?.key, title: item?.title, path: item?.path })}
            eventKey={item?.key}
            style={{
              position: "relative",
              padding: "0px 0px",
              fontWeight: isActive ? "bold" : "normal",
              color: isActive ? "green" : "#333",
            }}
          >
            {isActive && (
              <div style={{
                position: "absolute",
                height: "60%",
                width: "4px",
                left: "-8.8%",
                top: "15%",
                borderRadius: "2px",
                backgroundColor: "#5046E3",
              }} />
            )}
            <Link to={item?.path} style={{
              display: "block",
              width: "100%",
              textDecoration: "none",
              fontSize: "13px",
              fontWeight: isActive ? 700 : 500,
              color: isActive ? "#5046E3" : "#333",
              backgroundColor: isActive ? "#F3F5FF" : "transparent",
              padding: "10px",
              borderRadius: "3px"
            }}>
              <Trans i18nKey={item?.translateKey} defaults={item?.title} />
            </Link>
          </MenuItem>
        </MenuItemWrapper>
      </AuthorityCheck>
    );
  };

  return (
    <div style={{ overflow: "visible", position: "relative", paddingLeft: "8px", paddingRight: "8px", paddingTop: "13px" }}>
      {renderMenu(nav)}
    </div>
  );
};
const CollapsedItem = ({
  nav,
  onLinkClick,
  userAuthority,
  direction,
  activedRoute,
}) => {
  const activated_key = nav.key === activedRoute?.parentKey;
  const menuItem = (
    <MenuItem
      key={nav.key}
      eventKey={nav.key}
      style={{
        color: activated_key && "#5046E3",
        backgroundColor: activated_key && "#F3F5FF",
      }}
      className="mb-2"
    >
      <VerticalMenuIcon icon={nav.icon} />
    </MenuItem>
  );
  const renderSubMenu = (subNav) => {
    return (
      <AuthorityCheck
        userAuthority={userAuthority}
        authority={subNav.authority}
        key={subNav.key}
      >
        {subNav.subMenu && subNav.subMenu.length > 0 ? (
          <Dropdown
            trigger="hover"
            renderTitle={
              <Dropdown.Item
                eventKey={subNav.key}
                style={{
                  borderLeft: "1px solid gray",
                  backgroundColor: "#fff",
                  borderRadius: "0px",
                  fontWeight: "100",
                }}
              >
                {activedRoute?.key === subNav.key && (
                  <div
                    style={{
                      position: "absolute",
                      height: "20px",
                      width: "4px",
                      left: "2.5%",
                      borderRadius: "2px",
                      backgroundColor: "#000",
                    }}
                  ></div>
                )}
                <span>
                  <Trans
                    i18nKey={subNav.translateKey}
                    defaults={subNav.title}
                  />
                </span>
              </Dropdown.Item>
            }
            placement={
              direction === "rtl"
                ? subNav.key === "reportMenu"
                  ? "middle-end-bottom"
                  : "middle-end-top"
                : subNav.key === "reportMenu"
                  ? "middle-start-bottom"
                  : "middle-start-top"
            }
          >
            {subNav.subMenu.map((nestedSubNav) => renderSubMenu(nestedSubNav))}
          </Dropdown>
        ) : (
          <Dropdown.Item
            eventKey={subNav.key}
            onClick={() =>
              subNav.link_type === "report" ? close_confirm_dialog() : null
            }
            style={{
              borderLeft: "1px solid gray",
              backgroundColor: "#fff",
              borderRadius: "0px",
              fontWeight: "100",
            }}
          >
            {activedRoute?.key === subNav.key && (
              <div
                style={{
                  position: "absolute",
                  height: "20px",
                  width: "4px",
                  left: "2.5%",
                  borderRadius: "2px",
                  backgroundColor: "#000",
                }}
              ></div>
            )}
            {subNav.path ? (
              <Link
                className="h-full w-full flex items-center"
                style={{
                  borderRadius: "5px",
                  fontSize: "13px",
                  fontWeight: "500",
                  paddingLeft: "11px",
                  backgroundColor:
                    activedRoute?.key === subNav.key && "#F3F5FF",
                  color: activedRoute?.key === subNav.key && "#5046E3",
                }}
                onClick={() =>
                  onLinkClick?.({
                    key: subNav.key,
                    title: subNav.title,
                    path: subNav.path,
                  })
                }
                to={subNav.path}
              >
                <span>
                  <Trans
                    i18nKey={subNav.translateKey}
                    defaults={subNav.title}
                  />
                </span>
              </Link>
            ) : (
              <span>
                <Trans i18nKey={subNav.translateKey} defaults={subNav.title} />
              </span>
            )}
          </Dropdown.Item>
        )}
      </AuthorityCheck>
    );
  };
  return (
    <AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
      <Dropdown
        trigger="hover"
        renderTitle={menuItem}
        placement={
          direction === "rtl"
            ? nav.key === "reportMenu"
              ? "middle-end-bottom"
              : "middle-end-top"
            : nav.key === "reportMenu"
              ? "middle-start-bottom"
              : "middle-start-top"
        }
      >
        {nav.subMenu.map((subNav) => renderSubMenu(subNav))}
      </Dropdown>
    </AuthorityCheck>
  );
};
const VerticalCollapsedMenuItem = ({ sideCollapsed, ...rest }) => {
  return sideCollapsed ? (
    <CollapsedItem {...rest} />
  ) : (
    <DefaultItem {...rest} />
  );
};
export default VerticalCollapsedMenuItem;









