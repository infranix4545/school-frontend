export const RemoveSpecialCharacters = (text) => {
    // Use a regular expression to match all characters that are not alphabets, dots, or numbers
    const regex = /[^a-zA-Z0-9.]+/g;

    // Use the replace method to replace all matched characters with an empty string
    const cleanedText = text.replace(regex, '');

    return cleanedText;
}
export const CleanNumText = (text, num) => {
    if (!text) return "";

    // Remove all characters except digits and dots
    let cleaned = text.replace(/[^0-9.]/g, "");

    // Allow only one decimal point
    const parts = cleaned.split(".");
    if (parts.length > 1) {
        cleaned = parts[0] + "." + parts.slice(1).join(""); // Keep first dot, remove others
    }

    // Limit total length (excluding dot)
    const numericPart = cleaned.replace(".", "");
    if (num && num > 0 && numericPart.length > num) {
        const limited = numericPart.slice(0, num);
        // Reinsert decimal if applicable
        const decimalIndex = cleaned.indexOf(".");
        if (decimalIndex !== -1 && decimalIndex < num) {
            return (
                limited.slice(0, decimalIndex) + "." + limited.slice(decimalIndex)
            );
        } else {
            return limited;
        }
    }

    return cleaned;
};


export const Clean_alphanumericFormat = (text, num) => {
    // Remove all non-alphanumeric characters and convert lowercase letters to uppercase
    const cleanedText = text.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();


    // Ensure the resulting string is no longer than 12 characters
    if (cleanedText.length > num) {
        return cleanedText.slice(0, num);
    }

    return cleanedText;
}


export const Clean_alphabetFormat = (text, num) => {
    // Remove all non-alphanumeric characters and convert lowercase letters to uppercase
    const cleanedText = text.replace(/[^a-zA-Z ]/g, '');


    // Ensure the resulting string is no longer than 12 characters
    if (cleanedText.length > num) {
        return cleanedText.slice(0, num);
    }

    return cleanedText;
}

export const alpha_num_at_Start_Format = (text, num) => {
    if (text === null || text === undefined) {
        return null; // Return null if the input is null or undefined
    }

    // Remove non-alphanumeric characters and convert lowercase letters to uppercase
    const cleanedText = text.replace(/[^a-zA-Z\d ]|[a-zA-Z](?=\d)/g, '').toUpperCase();

    return cleanedText;
}


export const Clean_alphabetFormat_withdots = (text, num) => {
    // Remove all non-alphanumeric characters and convert lowercase letters to uppercase
    const cleanedText = text.replace(/[^a-zA-Z.' ]/g, '');


    // Ensure the resulting string is no longer than 12 characters
    if (cleanedText.length > num) {
        return cleanedText.slice(0, num);
    }

    return cleanedText;
}

