export const createNumber = (starting, numDigits) => {
    // Convert starting number to string
    let startingStr = starting?.toString();
    // Check if the number of digits is greater than the length of the starting number
    if (numDigits > startingStr?.length) {
        // Calculate the number of leading zeros needed
        let numZeros = numDigits - startingStr?.length;
        // Concatenate leading zeros with the starting number
        return '0'.repeat(numZeros) + startingStr;
    } else {
        // If the number of digits is less than or equal to the length of the starting number, use the starting number as is
        return startingStr;
    }
}

