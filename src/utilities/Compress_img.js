import Compressor from "compressorjs";
import { convert_into_base64 } from "./Rename_file";
import { GenerateRandomString } from "./Generate_random_string";

export const compress_img = (file, func, qual) => {
    new Compressor(file, {
        quality: (qual || 0.55),
        success: (compressedResult) => {
            convert_into_base64(compressedResult, func);
        },
    });
}

export const resize_and_store = (val, form, field) => {

    // Extract the mime type from the Base64 string
    const mimeType = val.split(';')[0].split(':')[1];

    // Convert Base64 to binary
    const binaryString = atob(val.split(',')[1]);

    // Create Uint8Array from binary string
    const uint8Array = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
        uint8Array[i] = binaryString.charCodeAt(i);
    }

    // Create a Blob from the Uint8Array
    const blob = new Blob([uint8Array], { type: mimeType });
    const random_string = GenerateRandomString(8);
    // Create a File object from the Blob
    const file = new File([blob], random_string + ".png", { type: mimeType });
    compress_img(file, (base64img) => {
        // convert_into_base64(compressedResult, (base64img) => {
        form.setFieldValue(field.name, base64img);
        // });
    })
}