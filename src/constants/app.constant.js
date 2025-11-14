import CryptoJS from "crypto-js";
export const APP_NAME = "School_App";
export const PERSIST_STORE_NAME = "admin";
export const REDIRECT_URL_KEY = "redirectUrl";
export const SCHOOL_DATA_ENCRYPTION_KEY = "jsdyt43htjpou";
export const EDIT = "1";
export const DELETE = "2";
export const ACTIVE_INACTIVE = "3";
export const PDF = "4";
export const EXCEL = "5";
export const FEE_CANCEL = "6";



// export function getFormattedDate(date) {
//   // Check if date is a valid object
//   if (!date || !(date instanceof Date)) {
//     throw new TypeError(
//       "Invalid date argument. Please provide a valid Date object."
//     );
//   }

//   const months = [
//     "Jan",
//     "Feb",
//     "Mar",
//     "Apr",
//     "May",
//     "Jun",
//     "Jul",
//     "Aug",
//     "Sep",
//     "Oct",
//     "Nov",
//     "Dec",
//   ];

//   const day = date.getDate().toString().padStart(2, "0"); // Ensure two-digit day
//   const month = months[date.getMonth()];
//   const year = date.getFullYear().toString().slice(-2); // Get the last two digits of the year

//   return `${day}-${month}-${year}`;
// }
export function getFormattedDate(date) {
  // Check if date is a valid object
  if (!date || !(date instanceof Date)) {
    throw new TypeError(
      "Invalid date argument. Please provide a valid Date object."
    );
  }

  // Get date components in UTC to avoid timezone issues
  const day = date.getUTCDate().toString().padStart(2, "0"); // Ensure two-digit day
  const month = date.getUTCMonth();
  const year = date.getUTCFullYear().toString().slice(-2); // Get the last two digits of the year

  // Array of months in abbreviated format
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return `${day}-${months[month]}-${year}`;
}

export const get_table_index = (pageSize, pageIndex, index) => {
  return pageSize * pageIndex - pageSize + index + 1;
};
export const check_undefined = (data) => {
  return data?.length == undefined ? 0 : data?.length;
};

// export const page_options = [
//   // { value: 2, label: "2 / page" },

//   { value: 15, label: "15 / page" },
//   // { value: 20, label: "20 / page" },
//   { value: 30, label: "30 / page" },
//   // { value: 40, label: "40 / page" },
//   { value: 50, label: "50 / page" },

//   { value: 100, label: "100 / page" },
// ];
export const page_options = [
  { value: 50, label: "50 / page" },
  { value: 100, label: "100 / page" },
  { value: 200, label: "200 / page" },
  { value: 500, label: "500 / page" },
  { value: 1000, label: "1000 / page" },
  { value: -1, label: "All" } // assuming -1 will be used to represent 'All'
];

export const sort_az = (data, key_name) => {
  return data.sort((a, b) => a?.[key_name].localeCompare(b?.[key_name]));
};
export const limit_check = (total_count, page_number) => {
  if (total_count <= page_number) {
    return false;
  } else {
    return true;
  }
};
const encryptData = (key, data) => {
  return CryptoJS.AES.encrypt(data, key).toString(); // Encrypt and return as a string
};
export const updateKeyData = (updates) => {
  const existingData = localStorage.getItem("keys");

  let dummy_data = {};
  if (existingData) {
    try {
      dummy_data = JSON.parse(
        CryptoJS.AES.decrypt(existingData, SCHOOL_DATA_ENCRYPTION_KEY).toString(
          CryptoJS.enc.Utf8
        )
      );
    } catch (error) {
      console.error("Decryption error:", error);
      return;
    }
  }

  // Update only the keys provided in `updates`
  const updated_store_data = {
    ...dummy_data,
    ...updates, // This merges new updates with the existing data
  };

  // Encrypt and store updated data
  const encryptedData = encryptData(
    SCHOOL_DATA_ENCRYPTION_KEY,
    JSON.stringify(updated_store_data)
  );

  localStorage.setItem("keys", encryptedData);
};

export const getKeyData = (key) => {
  try {
    const existingData = localStorage.getItem("keys");
    if (!existingData) {
      handleLogout();
      return null;
    }

    const decrypted = CryptoJS.AES.decrypt(
      existingData,
      SCHOOL_DATA_ENCRYPTION_KEY
    ).toString(CryptoJS.enc.Utf8);

    if (!decrypted) {
      handleLogout();
      return null;
    }

    const dummy_data = JSON.parse(decrypted);

    if (!key) {
      return dummy_data;
    } else {
      return key === "px"
        ? typeof dummy_data?.[key] === "string"
          ? JSON.parse(dummy_data?.[key])
          : dummy_data?.[key]
        : dummy_data?.[key];
    }
  } catch (error) {
    console.error("Decryption/Parsing failed:", error);
    handleLogout();
    return null;
  }
};

const handleLogout = () => {
  localStorage.clear();
  window.location.href = "/#/sign-in?redirectUrl=/"; // redirect to sign-in page
};

// export function getPermissionsByPath(path) {
//   const menus = JSON.parse(localStorage.getItem("user_menus")) || [];

//   function findPermissions(menus, path) {
//     for (const menu of menus) {
//       if (menu.path == path) {
//         return menu.permission?.split(',') || [];
//       }

//       if (menu.subMenu && menu.subMenu.length > 0) {
//         const permissions = findPermissions(menu.subMenu, path);
//         if (permissions.length > 0) {
//           return permissions;
//         }
//       }
//     }
//     return [];
//   }

//   return findPermissions(menus, path);
// }
export function getPermissionsByPath(path) {
  let menus = [];

  try {
    const rawData = localStorage.getItem("user_menus");
    menus = rawData ? JSON.parse(rawData) : [];

    // Ensure menus is an array, fallback to []
    if (!Array.isArray(menus)) {
      menus = [];
    }
  } catch (error) {
    console.error("Error parsing JSON from localStorage:", error);
    menus = [];
  }

  function findPermissions(menus, path) {
    for (const menu of menus) {
      if (menu.path === path) {
        return menu.permission?.split(',') || [];
      }

      if (menu.subMenu && Array.isArray(menu.subMenu) && menu.subMenu.length > 0) {
        const permissions = findPermissions(menu.subMenu, path);
        if (permissions.length > 0) {
          return permissions;
        }
      }
    }
    return [];
  }

  return findPermissions(menus, path);
}

export const check_permission = (permission_array, permission) => {
  return permission_array.includes(permission)
}


