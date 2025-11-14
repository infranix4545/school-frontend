import React from 'react'
import { Card } from 'components/ui'
import NumberFormat from 'react-number-format'
import { GrowShrinkTag } from 'components/shared'
import { useSelector } from 'react-redux'
import dayjs from 'dayjs'
import { PiStudent } from 'react-icons/pi'

const StatisticCard = ({ data = {}, label, valuePrefix, date }) => {
	const formattedData =
		typeof data === 'number' || !isNaN(Number(data))
			? Number(data) < 10
				? `0${Number(data)}`
				: Number(data)
			: "00";
	return (
		// <Card>
		// 	<div className='flex justify-between'>
		// 		<h6 className="font-semibold mb-4 text-[16.44px]">{label}</h6>
		// 		<PiStudent size={40} className='bg-gray-200 p-2 rounded-full'/>
		// 	</div>
		// 	<div className="flex justify-between items-center">
		// 		<div>
		// 			<h3 className="font-bold">
		// 				<NumberFormat
		// 					displayType="text"
		// 					value={data.value}
		// 					thousandSeparator
		// 					prefix={valuePrefix}
		// 				/>
		// 			</h3>
		// 			<p>vs. 3 months prior to <span className="font-semibold">{dayjs(date).format('DD MMM')}</span></p>
		// 		</div>
		// 		<GrowShrinkTag value={data.growShrink} suffix="%" />
		// 	</div>
		// </Card>
		<Card className="min-h-[180px] flex flex-col justify-between cursor-pointer">
			{/* Top Section */}
			<div className="flex justify-between items-start">
				<div>
					<h3 className="font-bold text-[28.76px]">
						<NumberFormat
							displayType="text"
							value={formattedData}
							thousandSeparator
							prefix={valuePrefix}
						/>
					</h3>
					<label className='font-normal text-[#121212] text-[16.44px]'>{label}</label>

					{/* Optional Info Block (max 2 lines) */}
				</div>

				{/* Image */}
				{/* <img src={image} alt={label} className="w-10 h-10" /> */}
				<PiStudent size={40} className='bg-gray-200 p-2 rounded-full' />
			</div>

			{/* Bottom Section */}
			{/* <p className="mt-4 flex items-center gap-2 text-xs">
				{(() => {
					let status = growth || "2";
					let icon = null, text = "";

					if (status === "1") {
						icon = <FaArrowUp className="text-green-500" />;
						text = "more than last month";
					} else if (status === "0") {
						icon = <FaArrowDown className="text-red-500" />;
						text = "less than last month";
					}

					return (
						<>
							{icon} {change} {text}
						</>
					);
				})()}
			</p> */}
			<p>248.85% more than last month</p>
		</Card>
	)
}

const Statistic = ({ data = {} }) => {

	const startDate = useSelector((state) => state.salesDashboard.state.startDate)

	return (
		<div className="grid grid-cols-1 lg:grid-cols-4 gap-2">
			<StatisticCard
				data={data.revenue}
				// valuePrefix="$"
				label="Student"
				tagSuffix="%"
				date={startDate}
			/>
			<StatisticCard
				data={data.orders}
				label="Staff"
				tagSuffix="%"
				date={startDate}
			/>
			<StatisticCard
				data={data.purchases}
				// valuePrefix="$"
				label="Total Collection"
				tagSuffix="%"
				date={startDate}
			/>
			<StatisticCard
				data={data.attendence}
				// valuePrefix="$"
				label="Total Attendence"
				tagSuffix="%"
				date={startDate}
			/>
		</div>
	)
}

export default Statistic