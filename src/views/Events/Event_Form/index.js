import React, { forwardRef, useState } from 'react'
import { FormContainer, Button, hooks } from 'components/ui'
import { Form, Formik } from 'formik'
import cloneDeep from 'lodash/cloneDeep'
import * as Yup from 'yup'
import GalleryPage from './GalleryPage'
import SelectHoliday from './SelectHoliday'

const { useUniqueId } = hooks

const validationSchema = Yup.object().shape({
	name: Yup.string().required('Product Name Required'),
	price: Yup.number().required('Price Required'),
	stock: Yup.number().required('SKU Required'),
	category: Yup.string().required('Category Required'),
})



const Event_Form = forwardRef((props, ref) => {

	const { type, initialData, onFormSubmit, onDiscard, onDelete } = props;

	const newId = useUniqueId('product-')





	return (
		<>
			<div>
				<Formik
					innerRef={ref}
					initialValues={{
						...initialData,
						tags: initialData?.tags ? initialData.tags.map(value => ({ label: value, value })) : []
					}}
					validationSchema={validationSchema}
					onSubmit={(values, { setSubmitting }) => {
						const formData = cloneDeep(values)
						formData.tags = formData.tags.map(tag => tag.value)
						if (type === 'new') {
							formData.id = newId
							if (formData.imgList.length > 0) {
								formData.img = formData.imgList[0].img
							}
						}
						onFormSubmit?.(formData, setSubmitting)
					}}
				>
					{({ values, touched, errors, isSubmitting }) => (
						<Form>
							<FormContainer>
								<div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-2">
									<div className="lg:col-span-2 ">
										<GalleryPage />
										{/* <SelectHoliday img_design={1} /> */}
										{/* <ImageGrid touched={touched} errors={errors} values={values} /> */}
									</div>
									<div className="lg:col-span-1 ">
										<SelectHoliday />
									</div>
									{/* <div className="lg:col-span-2">
									<ImageGrid touched={touched} errors={errors} values={values} />
								</div> */}

								</div>
								{/* <StickyFooter
								className="-mx-8 px-8 flex items-center justify-between py-4"
								stickyClass="border-t bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
							>
								<div>
									{type === 'edit' && <DeleteProductButton onDelete={onDelete} / >}
								</div>
								<div className="md:flex items-center">
									<Button
										size="sm"
										className="ltr:mr-3 rtl:ml-3"
										onClick={() => onDiscard?.()}
										type="button"
									>
									Discard
									</Button>
									<Button
										size="sm"
										variant="solid"
										loading={isSubmitting}
										icon={<AiOutlineSave />}
										type="submit"
									>
									Save
									</Button>
								</div>
							</StickyFooter> */}
							</FormContainer>
						</Form>
					)}
				</Formik>
			</div>
		</>
	)
})

Event_Form.defaultProps = {
	type: 'edit',
	initialData: {
		id: '',
		name: '',
		productCode: '',
		img: '',
		imgList: [],
		category: '',
		price: 0,
		stock: 0,
		status: 0,
		costPerItem: 0,
		bulkDiscountPrice: 0,
		taxRate: 6,
		tags: [],
		brand: '',
		vendor: '',
		description: '',
	}
}

export default Event_Form