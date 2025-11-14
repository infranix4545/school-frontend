import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import PropTypes from "prop-types";
import { Menu } from "components/ui";
import VerticalSingleMenuItem from "./VerticalSingleMenuItem";
import VerticalCollapsedMenuItem from "./VerticalCollapsedMenuItem";
import { themeConfig } from "configs/theme.config";
import {
  NAV_ITEM_TYPE_TITLE,
  NAV_ITEM_TYPE_COLLAPSE,
  NAV_ITEM_TYPE_ITEM,
} from "constants/navigation.constant";
import useMenuActive from "utils/hooks/useMenuActive";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";

const { MenuGroup } = Menu;

const VerticalMenuContent = (props) => {
  const {
    navMode = themeConfig.navMode,
    collapsed,
    routeKey,
    navigationTree = [],
    userAuthority = [],
    onMenuItemClick,
    direction = themeConfig.direction,
  } = props;

  const { t } = useTranslation();

  const [defaulExpandKey, setDefaulExpandKey] = useState([]);

  const { activedRoute } = useMenuActive(navigationTree, routeKey);

  useEffect(() => {
    if (defaulExpandKey.length === 0 && activedRoute?.parentKey) {
      setDefaulExpandKey([activedRoute?.parentKey]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activedRoute?.parentKey]);

  const handleLinkClick = () => {
    onMenuItemClick?.();
  };


  const getNavItem = (nav) => {
    if (nav?.subMenu?.length === 0 && nav?.type === NAV_ITEM_TYPE_ITEM) {
      return (
        <VerticalSingleMenuItem
          key={nav.key}
          nav={nav}
          onLinkClick={handleLinkClick}
          sideCollapsed={collapsed}
          userAuthority={userAuthority}
          direction={direction}
          activedRoute={activedRoute}
        />
      );
    }

    if (nav?.subMenu?.length > 0 && nav?.type === NAV_ITEM_TYPE_COLLAPSE) {
      return (
        <>
          <VerticalCollapsedMenuItem
            key={nav.key}
            nav={nav}
            onLinkClick={onMenuItemClick}
            sideCollapsed={collapsed}
            userAuthority={userAuthority}
            direction={direction}
            activedRoute={activedRoute}
          />
        </>
      );
    }

    if (nav?.type === NAV_ITEM_TYPE_TITLE) {
      if (nav?.subMenu?.length > 0) {
        return (
          <MenuGroup key={nav.key} label={t(nav?.translateKey) || nav.title}>
            {nav.subMenu.map((subNav) =>
              subNav?.subMenu?.length > 0 ? (
                <VerticalCollapsedMenuItem
                  key={subNav?.key}
                  nav={subNav}
                  onLinkClick={onMenuItemClick}
                  sideCollapsed={collapsed}
                  userAuthority={userAuthority}
                  direction={direction}
                  activedRoute={activedRoute}
                />
              ) : (
                <VerticalSingleMenuItem
                  key={subNav.key}
                  nav={subNav}
                  onLinkClick={onMenuItemClick}
                  sideCollapsed={collapsed}
                  userAuthority={userAuthority}
                  direction={direction}
                  activedRoute={activedRoute}
                />
              )
            )}
          </MenuGroup>
        );
      } else {
        <MenuGroup label={nav.title} />;
      }
    }
  };
  const { pathname } = useLocation();


  // const checkPathExists = (pathname) => {
  //   // console.log("Checking if path exists:", pathname);
  //   let subExists
  //   const exists = navigationTree.some(menu => {
  //     // console.log("Checking menu:", menu.path);

  //     if (menu.path === pathname) {
  //       // console.log(`✅ Found matching path in main menu: ${menu.path}`);
  //       return true;
  //     }

  //     if (menu.subMenu) {
  //       // console.log(`🔍 Checking submenus for menu: ${menu.path}`);
  //       // console.log("menu?.subMenu", menu?.subMenu);

  //       subExists = menu.subMenu.some(sub => {
  //         // console.log("sub?.path", sub?.path + ' <=====>  ' + 'pathname' + pathname);

  //         // console.log("Checking submenu:", sub.path);
  //         return sub.path === pathname;
  //       });

  //       if (subExists) {
  //         // console.log(`✅ Found matching path in submenu: ${pathname}`);
  //       } else {
  //         // console.log(`❌ Path not found in submenus of: ${menu.path}`);
  //       }

  //       return subExists;
  //     } else {
  //       // console.log(`⚠️ No submenus found for menu: ${menu.path}`);
  //     }

  //     return false;
  //   });

  //   if (!exists && !subExists) {
  //     // console.log(`❌ Path ${pathname} not found in navigation tree. Redirecting...`);
  //     navigation('/school-profile');
  //   } else {
  //     // console.log(`✅ Path ${pathname} exists.`);
  //   }
  // };

  // console.log("navigationTree",navigationTree);


  function findMenuPath(menuList, targetPath, currentPath = []) {
    for (let menu of menuList) {
      // Add the current menu to the path
      let newPath = [...currentPath, menu.path];

      // Check if the current menu's path matches the target
      if (menu.path === targetPath) {
        return newPath;
      }

      // If there are subMenus, search recursively
      if (menu.subMenu && menu.subMenu.length > 0) {
        let foundPath = findMenuPath(menu.subMenu, targetPath, newPath);
        if (foundPath) {
          return foundPath;
        }
      }
    }
    return null;
  }
  // const isFirstRender = useRef(true);
  const navigate = useNavigate();
  const isFirstRender = useRef(true);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!navigationTree || navigationTree.length === 0) return;

    const resultPath = findMenuPath(navigationTree, pathname);

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (resultPath == null) {
      timeoutRef.current = setTimeout(() => {
        navigate("/school-profile");
      }, 500); // 3 seconds delay
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [pathname, navigationTree, navigate]);

  return (
    <Menu
      className="px-4 pb-4"
      variant={navMode}
      sideCollapsed={collapsed}
      defaultActiveKeys={activedRoute?.key ? [activedRoute.key] : []}
      defaultExpandedKeys={defaulExpandKey}
    >
      {(Array.isArray(navigationTree) ? navigationTree : []).map((nav) =>
        getNavItem(nav)
      )}
    </Menu>
  );

};

VerticalMenuContent.propTypes = {
  navMode: PropTypes.oneOf(["light", "dark", "themed", "transparent"]),
  collapsed: PropTypes.bool,
  routeKey: PropTypes.string,
  navigationTree: PropTypes.array,
  userAuthority: PropTypes.array,
  direction: PropTypes.oneOf(["rtl", "ltr"]),
};

export default VerticalMenuContent;
