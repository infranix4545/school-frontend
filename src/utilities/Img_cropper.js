import React, { useState, useRef, useEffect } from "react";

import ReactCrop, {
  centerCrop,
  makeAspectCrop,
  Crop,
  PixelCrop,
  convertToPixelCrop,
} from "react-image-crop";
import { canvasPreview } from "./Canvaspreview";
import { useDebounceEffect } from "./useDebounceEffect";

import "react-image-crop/dist/ReactCrop.css";
import { Button, Dialog } from "components/ui";

// This is to demonstate how to make and center a % aspect crop
// which is a bit trickier so we use some helper functions.
function centerAspectCrop(mediaWidth, mediaHeight, aspect) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: "px",
        width: mediaWidth,
      },
      aspect,
      mediaWidth,
      mediaHeight
    ),
    mediaWidth,
    mediaHeight
  );
}

export default function Img_cropper({
  aspect,
  src,
  setIsOpen,
  setCropped_img,
  cropped_img_height,
  cropped_img_width,
  isOpen,
}) {
  const [imgSrc, setImgSrc] = useState("");
  const previewCanvasRef = useRef(null);
  const imgRef = useRef(null);
  const hiddenAnchorRef = useRef(null);
  const blobUrlRef = useRef("");
  const [crop, setCrop] = useState();
  const [completedCrop, setCompletedCrop] = useState();
  const [scale, setScale] = useState(1);
  const [rotate, setRotate] = useState(0);
  const [aspdhsdect, setAspect] = useState(aspect);
  function onSelectFile(e) {
    if (e.target.files && e.target.files.length > 0) {
      setCrop(undefined); // Makes crop preview update between images.
      const reader = new FileReader();
      reader.addEventListener("load", () =>
        setImgSrc(reader.result?.toString() || "")
      );
      reader.readAsDataURL(e.target.files[0]);
    }
  }
  function onImageLoad(e) {
    const { width, height } = e.currentTarget;
    setCrop(centerAspectCrop(width, height, aspect));
  }
  async function onDownloadCropClick() {
    const image = imgRef.current;
    const previewCanvas = previewCanvasRef.current;
    if (!image || !previewCanvas || !completedCrop) {
      throw new Error("Crop canvas does not exist");
    }
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    const offscreen = new OffscreenCanvas(
      completedCrop.width * scaleX,
      completedCrop.height * scaleY
    );
    const ctx = offscreen.getContext("2d");
    if (!ctx) {
      throw new Error("No 2d context");
    }
    ctx.drawImage(
      previewCanvas,
      0,
      0,
      previewCanvas.width,
      previewCanvas.height,
      0,
      0,
      offscreen.width,
      offscreen.height
    );
    const blob = await offscreen.convertToBlob({
      type: "image/png",
    });
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Image = event.target.result;
      setCropped_img(base64Image);
      setIsOpen(false);
      console.log({ blob, url: URL.createObjectURL(blob), base64Image });
    };
    reader.readAsDataURL(blob);
  }
  // async function onDownloadCropClick() {
  //   const image = imgRef.current;
  //   const previewCanvas = previewCanvasRef.current;
  //   if (!image || !previewCanvas || !completedCrop) {
  //     throw new Error("Crop canvas does not exist");
  //   }
  //   const scaleX = image.naturalWidth / image.width;
  //   const scaleY = image.naturalHeight / image.height;
  
  //   const offscreen = new OffscreenCanvas(
  //     completedCrop.width * scaleX,
  //     completedCrop.height * scaleY
  //   );
  //   const ctx = offscreen.getContext("2d");
  //   if (!ctx) {
  //     throw new Error("No 2d context");
  //   }
  //   ctx.drawImage(
  //     previewCanvas,
  //     0,
  //     0,
  //     previewCanvas.width,
  //     previewCanvas.height,
  //     0,
  //     0,
  //     offscreen.width,
  //     offscreen.height
  //   );
  //   const blob = await offscreen.convertToBlob({
  //     type: "image/webp", // Changed this to 'image/webp'
  //   });
  //   const reader = new FileReader();
  //   reader.onload = (event) => {
  //     const base64Image = event.target.result;
  //     setCropped_img(base64Image);
  //     setIsOpen(false);
  //     console.log({ blob, url: URL.createObjectURL(blob), base64Image });
  //   };
  //   reader.readAsDataURL(blob);
  // }
  

  useDebounceEffect(
    async () => {
      if (
        completedCrop?.width &&
        completedCrop?.height &&
        imgRef.current &&
        previewCanvasRef.current
      ) {
        // We use canvasPreview as it's much faster than imgPreview.
        canvasPreview(
          imgRef.current,
          previewCanvasRef.current,
          completedCrop,
          scale,
          rotate
        );
      }
    },
    100,
    [completedCrop, scale, rotate],
    onDownloadCropClick
  );

  function handleToggleAspectClick() {
    if (aspect) {
      setAspect(undefined);
    } else {
      setAspect(aspect);

      if (imgRef.current) {
        const { width, height } = imgRef.current;
        const newCrop = centerAspectCrop(width, height, aspect);
        setCrop(newCrop);
        // Updates the preview
        setCompletedCrop(convertToPixelCrop(newCrop, width, height));
      }
    }
  }

  const onDialogClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Dialog
        contentClassName="max-h-[80vh]"
        isOpen={isOpen}
        onClose={onDialogClose}
        // onRequestClose={onDialogClose}
        closable={false}
        // width={'100%'}
        // height={'80vh'}
      >
        {src && (
          <ReactCrop
            crop={crop}
            onChange={(_, percentCrop) => setCrop(percentCrop)}
            onComplete={(c) => {
              setCompletedCrop(c);
            }}
            // aspect={aspect}
          >
            <img
              ref={imgRef}
              alt="Crop me"
              src={src}
              style={{
                height: "100%",
                width: "100%",
                maxHeight: "66vh",
              }}
              onLoad={onImageLoad}
            />
          </ReactCrop>
        )}
        {!!completedCrop && (
          <>
            <div>
              <canvas
                ref={previewCanvasRef}
                style={{
                  display: "none",
                  border: "1px solid black",
                  objectFit: "contain",
                  width: completedCrop.width,
                  height: completedCrop.height,
                }}
              />
            </div>
            <div
              className="py-2"
              style={{
                // width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "end",
              }}
            >
              <Button
                onClick={() => setIsOpen(false)}
                style={{
                  backgroundColor: "red",
                  color: "#fff",
                  fontWeight: "600",
                  padding: "5px 8px",
                  borderRadius: "5px",
                }}
              >
                Close
              </Button>
              &nbsp; &nbsp;
              <Button
                onClick={onDownloadCropClick}
                style={{
                  backgroundColor: "blue",
                  color: "#fff",
                  fontWeight: "600",
                  padding: "2px 5px",
                  borderRadius: "5px",
                }}
              >
                Submit
              </Button>
            </div>
          </>
        )}
      </Dialog>
    </>
  );
}
