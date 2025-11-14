export const FormatDateToDDMMYYYY = (date) => {
    if (!date || !(date instanceof Date) || isNaN(date.getTime())) {
        return ""; // Return an empty string for null, undefined, or invalid date values
    }

    const day = date.getDate().toString().padStart(2, '0'); 
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); 
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
};
