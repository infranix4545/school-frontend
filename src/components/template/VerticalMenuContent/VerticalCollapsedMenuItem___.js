import React, { useState } from "react";
import { Menu, Dropdown } from "components/ui";
import { Link } from "react-router-dom";
import VerticalMenuIcon from "./VerticalMenuIcon";
import { Trans } from "react-i18next";
import { AuthorityCheck } from "components/shared";
import useMenuActive from "utils/hooks/useMenuActive";
// import PDF_filter from 'views/PDF_Nav_title'
import PDF_Nav_title from "views/PDF/PDF_Nav_title";
import { close_confirm_dialog } from "utilities/Confirm_Dialog";

const { MenuItem, MenuCollapse } = Menu;

// const DefaultItem = ({
//   nav,
//   onLinkClick,
//   userAuthority,
//   activedRoute,
//   dialog_props,
// }) => {
//   return (
//     <AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
//       <MenuCollapse
//         label={
//           <>
//             <VerticalMenuIcon icon={nav.icon} />
//             <span>
//               <Trans i18nKey={nav.translateKey} defaults={nav.title} />
//             </span>
//           </>
//         }
//         key={nav.key}
//         eventKey={nav.key}
//         expanded={false}
//         className="mb-2"
//         algebric_icons={true}
//       >
//         {nav.subMenu.map((subNav) => (
//           <AuthorityCheck
//             userAuthority={userAuthority}
//             authority={subNav.authority}
//             key={subNav.key}
//             style={{ position: "relative" }}
//           >
//             {/* Check if the subNav has another level of submenu */}
//             {subNav.subMenu && subNav.subMenu.length > 0 ? (
//               <DefaultItem
//                 nav={subNav}
//                 onLinkClick={onLinkClick}
//                 userAuthority={userAuthority}
//                 activedRoute={activedRoute}
//                 dialog_props={dialog_props}
//               />
//             ) : (
//               <MenuItem
//                 onClick={close_confirm_dialog}
//                 eventKey={subNav.key}
//                 className="py-1"
//                 style={{
//                   borderLeft: "1px solid gray",
//                   backgroundColor: "#fff",
//                   borderRadius: "0px",
//                   fontWeight: "100",
//                 }}
//               >
//                 {activedRoute?.key == subNav.key && (
//                   <div
//                     style={{
//                       position: "absolute",
//                       height: "20px",
//                       width: "4px",
//                       left: "11.93%",
//                       borderRadius: "2px",
//                       backgroundColor: "#000",
//                     }}
//                   ></div>
//                 )}
//                 {subNav.path ? (
//                   <>
//                     {subNav.link_type == "report" && (
//                       <PDF_Nav_title subNav={subNav} />
//                     )}
//                     {subNav.link_type != "report" && (
//                       <Link
//                         className="h-full w-full flex items-center"
//                         style={{
//                           borderRadius: "5px",
//                           fontSize: "13px",
//                           fontWeight: "500",
//                           paddingLeft: "11px",
//                           backgroundColor:
//                             activedRoute?.key == subNav.key && "#f3f5ff",
//                           color: activedRoute?.key == subNav.key && "#5046E3",
//                         }}
//                         onClick={() =>
//                           onLinkClick?.({
//                             key: subNav.key,
//                             title: subNav.title,
//                             path: subNav.path,
//                           })
//                         }
//                         to={subNav.path}
//                       >
//                         <span>
//                           <Trans
//                             i18nKey={subNav.translateKey}
//                             defaults={subNav.title}
//                           />
//                         </span>
//                       </Link>
//                     )}
//                   </>
//                 ) : (
//                   <span>
//                     <Trans
//                       i18nKey={subNav.translateKey}
//                       defaults={subNav.title}
//                     />
//                   </span>
//                 )}
//               </MenuItem>
//             )}
//           </AuthorityCheck>
//         ))}
//       </MenuCollapse>
//     </AuthorityCheck>
//   );
// };


const DefaultItem = ({
  nav,
  onLinkClick,
  userAuthority,
  activedRoute,
  dialog_props,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => setIsExpanded((prev) => !prev);
  const [openMenus, setOpenMenus] = useState({});

  const toggleSubMenu = (key) => {
    setOpenMenus((prev) => ({
      ...prev,
      [key]: !prev[key], // Toggle menu state
    }));
  };
  const renderSubMenu = (subNav) => {
    return (
      <div key={subNav.key} style={{ marginBottom: "5px" }}>
        <div
          className="submenu-header"
          style={{
            cursor: "pointer",
            padding: "8px 12px",
            borderBottom: "1px solid #ddd",
            backgroundColor: openMenus[subNav.key] ? "#f3f5ff" : "#fff",
            fontWeight: openMenus[subNav.key] ? "bold" : "normal",
          }}
          onClick={() => toggleSubMenu(subNav.key)}
        >
          {subNav.title}
        </div>

        {/* Submenu Items - Visible Only When Open */}
        <div
          style={{
            display: openMenus[subNav.key] ? "block" : "none",
            paddingLeft: "20px",
            backgroundColor: "#fafafa",
            transition: "max-height 0.3s ease-out",
          }}
        >
          {subNav.subMenu &&
            subNav.subMenu.map((innerSubNav) => (
              <div key={innerSubNav.key} style={{ padding: "5px 0" }}>
                <Link to={innerSubNav.path} style={{ textDecoration: "none", color: "#333" }}>
                  <Trans i18nKey={innerSubNav.translateKey} defaults={innerSubNav.title} />
                </Link>
              </div>
            ))}
        </div>
      </div>
    );
  };
  return (

    <AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
      <MenuCollapse
        label={
          <>
            <VerticalMenuIcon icon={nav.icon} />
            <span>
              <Trans i18nKey={nav.translateKey} defaults={nav.title} />
            </span>
          </>
        }
        key={nav.key}
        eventKey={nav.key}
        expanded={isExpanded}
        className="mb-2"
        algebric_icons={true}
        onClick={toggleExpand}
      >
        {nav.subMenu.map((subNav) => (
          <AuthorityCheck
            userAuthority={userAuthority}
            authority={subNav.authority}
            key={subNav.key}
          >
            {subNav.subMenu && subNav.subMenu.length > 0 ? (
              <>
                { subNav.subMenu.map((subNav) => renderSubMenu(subNav))}
              </>
            ) : (
              <MenuItem
                onClick={close_confirm_dialog}
                eventKey={subNav.key}
                className="py-1"
                style={{
                  position: "relative",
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
                      // left: "0.93%",
                      borderRadius: "2px",
                      backgroundColor: "#000",
                    }}
                  ></div>
                )}
                {subNav.path ? (
                  <>
                    {subNav.link_type === "report" && (
                      <PDF_Nav_title subNav={subNav} />
                    )}
                    {subNav.link_type !== "report" && (
                      <Link
                        className="h-full w-full flex items-center"
                        style={{
                          borderRadius: "5px",
                          fontSize: "13px",
                          fontWeight: "500",
                          paddingLeft: "11px",
                          backgroundColor:
                            activedRoute?.key === subNav.key ? "#f3f5ff" : "transparent",
                          color: activedRoute?.key === subNav.key ? "#5046E3" : "inherit",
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
                    )}
                  </>
                ) : (
                  <span>
                    <Trans
                      i18nKey={subNav.translateKey}
                      defaults={subNav.title}
                    />
                  </span>
                )}
              </MenuItem>
            )}
          </AuthorityCheck>
        ))}
      </MenuCollapse>
    </AuthorityCheck>

  );
};


const CollapsedItem = ({
  nav,
  onLinkClick,
  userAuthority,
  direction,
  activedRoute,
}) => {
  // console.log({ nav, activedRoute })

  const activated_key = nav.key == activedRoute?.parentKey;

  const menuItem = (
    <MenuItem
      key={nav.key}
      eventKey={nav.key}
      style={{
        color: activated_key && "#5046E3",
        backgroundColor: activated_key && "#f3f5ff",
      }}
      className="mb-2"
    >
      <VerticalMenuIcon icon={nav.icon} />
    </MenuItem>
  );

  return (
    <AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
      <Dropdown
        trigger="hover"
        renderTitle={menuItem}
        placement={
          direction === "rtl"
            ? nav.key == "reportMenu"
              ? "middle-end-bottom"
              : "middle-end-top"
            : nav.key == "reportMenu"
              ? "middle-start-bottom"
              : "middle-start-top"
        }
      >
        {nav.subMenu.map((subNav) => {
          return (
            <AuthorityCheck
              userAuthority={userAuthority}
              authority={subNav.authority}
              key={subNav.key}
            >
              {subNav.link_type == "report" && (
                <Dropdown.Item
                  eventKey={subNav.key}
                  onClick={close_confirm_dialog}
                  style={{
                    borderLeft: "1px solid gray",
                    backgroundColor: "#fff",
                    borderRadius: "0px",
                    fontWeight: "100",
                  }}
                >
                  {activedRoute?.key == subNav.key && (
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

                  <PDF_Nav_title subNav={subNav} />
                </Dropdown.Item>
              )}
              {subNav.link_type != "report" && (
                <Dropdown.Item
                  eventKey={subNav.key}
                  style={{
                    borderLeft: "1px solid gray",
                    backgroundColor: "#fff",
                    borderRadius: "0px",
                    fontWeight: "100",
                  }}
                >
                  {activedRoute?.key == subNav.key && (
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
                          activedRoute?.key == subNav.key && "#f3f5ff",
                        color: activedRoute?.key == subNav.key && "#5046E3",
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
                      <Trans
                        i18nKey={subNav.translateKey}
                        defaults={subNav.title}
                      />
                    </span>
                  )}
                </Dropdown.Item>
              )}
            </AuthorityCheck>
          );
        })}
      </Dropdown>
    </AuthorityCheck>
  );
};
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
//                 ? "middle-start-bottom"
//                 : "middle-start-top"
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
//             ? "middle-start-bottom"
//             : "middle-start-top"
//         }
//       >
//         {nav.subMenu.map((subNav) => renderSubMenu(subNav))}
//       </Dropdown>
//     </AuthorityCheck>
//   );
// };

const VerticalCollapsedMenuItem = ({ sideCollapsed, ...rest }) => {
  return sideCollapsed ? (
    <>
      <CollapsedItem {...rest} />
    </>
  ) : (
    <>
      <DefaultItem {...rest} />
    </>
  );
};

export default VerticalCollapsedMenuItem;
