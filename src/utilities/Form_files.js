import { compress_img } from "./Compress_img";
import ResizeFile from "./ResizeImage";

export function onFileUpload(form, field, file, setImg, no_form_value, no_resize) {
    // alert('jhhhgh')
    if (no_resize != true) {
        compress_img(file[0],
            (result) => {
                if (no_form_value != true) {
                    form.setFieldValue(field.name, result);
                }
                console.log(result);
                if (setImg) {
                    setImg(result);
                }
            },
            0.7)
    }
    else {
        const reader = new FileReader();
        reader.readAsDataURL(file[0]);
        reader.onload = () => {
            if (no_form_value != true) {
                form.setFieldValue(field.name, reader.result);
            }
            console.log(reader.result);
            if (setImg) {
                setImg(reader.result);
            }
        }
    }

}

export function beforeUpload(files) {
    let valid = true
    const allowedFileType = ['image/jpeg', 'image/png'];
    for (let file of files) {
        if (!allowedFileType.includes(file.type)) {
            valid = 'Please upload a .jpeg or .png file!'
        }
    }

    return valid
}