import React, { useEffect, useState } from 'react'
import { Loading } from 'components/shared'
import Statistic from './Statistic'
import FeeCollection from './FeeCollection'
import AttendenceChart from './AttendenceChart'
import LatestOrder from './LatestOrder'
import TopProduct from './TopProduct'
import { getSalesDashboardData } from '../store/dataSlice'
import { useDispatch, useSelector } from 'react-redux'

const SalesDashboardBody = () => {

	const [activeButton, setActiveButton] = useState('Monthly');
	const [selectedDate, setSelectedDate] = useState(new Date());

	const dispatch = useDispatch()

	const {
		statisticData,
		FeeCollectionData,
		topProductsData,
		latestOrderData,
		AttendenceChartData
	} = useSelector((state) => state.salesDashboard.data.dashboardData)
	const loading = useSelector((state) => state.salesDashboard.data.loading)

	useEffect(() => {
		fetchData(activeButton, selectedDate); // Pass activeButton and selectedDate as parameters
	}, [activeButton, selectedDate]); // Re-fetch when activeButton or selectedDate changes


	const fetchData = () => {
		dispatch(getSalesDashboardData())
	}

	return (
		<div className='p-2  bg-[#f6f7fa]'>
			{/* <Loading loading={loading}> */}
			<Statistic data={statisticData} />
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-2">
				<FeeCollection
					data={FeeCollectionData}
					activeButton={activeButton}
					setActiveButton={setActiveButton} />
				<AttendenceChart
					data={AttendenceChartData}
					activeButton={activeButton}
					setActiveButton={setActiveButton}
				/>
			</div>
			{/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
				<LatestOrder data={latestOrderData} className="lg:col-span-2" />
				<TopProduct data={topProductsData} />
			</div> */}
			{/* </Loading> */}
		</div>
	)
}

export default SalesDashboardBody