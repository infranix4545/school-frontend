
import React, { useState } from 'react'
import { Avatar, Upload } from 'components/ui'
import { HiOutlinePlus } from 'react-icons/hi'
import { beforeUpload, onFileUpload } from 'utilities/Form_files';
import { FcImageFile } from 'react-icons/fc';

const Image_Form = (props) => {
	const { form, field, setImg, Img, Icon, height, no_form_value, no_resize, width,contain } = props;
	return (
		<Upload
			className="cursor-pointer"
			onChange={files => onFileUpload(form, field, files, setImg, no_form_value, no_resize)}
			showList={false}
			uploadLimit={1}
			accept="image/*"
			// beforeUpload={beforeUpload}
			style={{ height: height, width: width || "100%" }}
		>
			<div className=" text-6xl group relative justify-center items-center border-0 rounded  max-w-full  flex" style={{ height: height, width: '100%', backgroundColor: '#8e939d' }}>
				{
					(Img) ?
						<img className={`rounded ${contain}`} style={{ width: '-webkit-fill-available', border: "1px dashed #000", height: '-webkit-fill-available' }}
							src={Img ? Img : field} alt={"/"} />
						:
						<>{Icon}</>
				}
			</div>
		</Upload>
	)
}

export default Image_Form;


