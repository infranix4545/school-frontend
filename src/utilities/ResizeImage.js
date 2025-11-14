import Resizer from "react-image-file-resizer";

const ResizeFile = (file, l, b) => {

    const length = l || 150;
    const breadth = b || 250;

    return new Promise((resolve) => {
        Resizer.imageFileResizer(
            file,
            // length,
            // breadth,
            "PNG",
            100,
            0,
            (uri) => {
                resolve(uri);
            },
            "base64"
        );
    })
};

export default ResizeFile;