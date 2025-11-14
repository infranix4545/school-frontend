import { GenerateRandomString } from "./Generate_random_string";
import { RemoveSpecialCharacters } from "./remove_special_chars";

export const HandleFileInput = (file) => {
    // Prompt user for new name
    const clean_string = RemoveSpecialCharacters(file.name);
    const newName = clean_string.split(".").length == 2 ? clean_string : GenerateRandomString(8) + "." + clean_string.split('.')[clean_string.split(".").length - 1]

    if (newName) {
        // Create a new File object with the updated name
        const renamedFile = new File([file], newName, { type: file.type });

        // Call a function with the renamed file
        // handleRenamedFile(renamedFile);
        return renamedFile;
    }
}

export const renameFile = (originalFile, newName) => {
    return new File([originalFile], newName, {
        type: originalFile.type,
        lastModified: originalFile.lastModified,
    });
}

// export const convert_into_base64 = (file, func) => {
//     const reader = new FileReader();

//     // Define the onload event handler for the FileReader
//     reader.onload = function (event) {
//         // 'result' contains the Base64-encoded string
//         const base64String = event.target.result;

//         // Now you can use the 'base64String' as needed
//         // console.log(base64String);
//         func(base64String);
//     };

//     // Read the Blob as a Data URL, which will be Base64-encoded
//     reader.readAsDataURL(file);
// }
export const convert_into_base64 = (file, func) => {
    const reader = new FileReader();

    // Define the onload event handler for the FileReader
    reader.onload = function (event) {
      // Create an image element from the base64 result
      const img = new Image();
      img.src = event.target.result;

      // Once the image is loaded, compress and convert it to base64
      img.onload = function () {
        // Create a canvas to draw the image onto
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        // Set the canvas size based on the image dimensions (auto resize based on the original size)
        canvas.width = img.width;
        canvas.height = img.height;

        // Draw the image onto the canvas
        ctx.drawImage(img, 0, 0, img.width, img.height);

        // Compress and convert the image to base64 (JPEG/WEBP format with reduced quality)
        const base64String = canvas.toDataURL('image/jpeg', 0.30); // You can use 'image/jpeg' or 'image/webp' as needed

        // Pass the base64 string to the callback function
        func(base64String);
      };
    };

    // Read the file as a Data URL (Base64-encoded)
    reader.readAsDataURL(file);
  };