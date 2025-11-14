import { useMemo } from 'react'
import isPlainObject from 'lodash/isPlainObject'

const getRouteInfo = (navTree, key) => {
    if (!navTree) return null; // Ensure navTree is not null

    if (navTree.key === key) {
        return navTree;
    }

    let activedRoute = null;
    let isIncludeActivedRoute = false;

    for (let p in navTree) {
        if (p !== 'icon' && navTree.hasOwnProperty(p) && typeof navTree[p] === 'object' && navTree[p] !== null) {
            
            // Ensure it's a plain object and subMenu exists
            if (isPlainObject(navTree[p]) && Array.isArray(navTree[p].subMenu) && navTree[p].subMenu.length > 0) {
                if (navTree[p].subMenu.some(el => el.key === key)) {
                    isIncludeActivedRoute = true;
                }
            }

            activedRoute = getRouteInfo(navTree[p], key);
            
            if (activedRoute) {
                if (isIncludeActivedRoute) {
                    activedRoute.parentKey = navTree[p]?.key || null; // Ensure key exists
                }
                return activedRoute;
            }
        }
    }
    
    return activedRoute;
};


const findNestedRoute = (navTree, key) => {
    let found = navTree?.find(node => {
		return node?.key === key
	})
	if(found) {
		return true
	}
    return navTree?.some((c) => findNestedRoute(c.subMenu, key))
}

const getTopRouteKey = (navTree, key) => {
	// Ensure navTree is an array; if not, default to an empty array
	if (!Array.isArray(navTree)) {
		console.error("getTopRouteKey Error: navTree is not an array", navTree);
		return {};
	}

	let foundNav = {};
	navTree.forEach(nav => {
		if (findNestedRoute([nav], key)) {
			foundNav = nav;
		}
	});
	return foundNav;
};

function useMenuActive(navTree, key) {


    const activedRoute = useMemo(() => {
        const route = getRouteInfo(navTree, key)
        return route
    }, [navTree, key])

    const includedRouteTree = useMemo(() => {
        const included = getTopRouteKey(navTree, key)
        return included
    }, [navTree, key])
	
    return { activedRoute, includedRouteTree }
}

export default useMenuActive
