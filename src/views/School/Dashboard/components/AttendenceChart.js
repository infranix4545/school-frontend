import Chart from 'react-apexcharts'
import { COLOR_1 } from 'constants/chart.constant'
import { Select } from 'components/ui'

const AttendenceChart = ({ activeButton, setActiveButton, selectedDate, setSelectedDate }) => {
	const data = [
		{
			name: 'STOCK ABC',
			data: [
				8107.85, 8128.0, 8122.9, 8165.5, 8340.7, 8423.7, 8423.5, 8514.3,
				8481.85, 8487.7, 8506.9, 8626.2, 8668.95, 8602.3, 8607.55,
				8512.9, 8496.25, 8600.65, 8881.1, 9340.85,
			],
		},
	]



	return (
		<div className='bg-white border p-2' style={{borderRadius: "10px"}}>

			<div className="flex items-center justify-between ">
				<div className="flex gap-5 items-center">
					<div>
						<h4 className="font-600 text-[20px] inter text-[#000000]">Attendence Chart</h4>
					</div>
					<div>
						{(activeButton === 'Daily' || activeButton === 'Monthly') && (
							<input
								type="date"
								value={selectedDate}
								onChange={(e) => setSelectedDate(e.target.value)}
								className="px-2 py-0.5 border rounded-md"
							/>
						)}
					</div>
				</div>
				<div className="font-500 text-[16px] inter">
					{['Daily', 'Monthly'].map((button) => (
						<button
							key={button}
							onClick={() => setActiveButton(button)}
							style={{
								color: activeButton === button ? '#000000' : '#D1D1D1',
								border: 'none',
								margin: '0 5px',
								cursor: 'pointer',
								fontSize: '14px',
							}}
						>
							{button}
						</button>
					))}
				</div>
			</div>



			<Chart
				options={{
					chart: {
						zoom: {
							enabled: false,
						},
					},
					colors: [COLOR_1],
					chart: { toolbar: { show: false } },
					fill: {
						type: 'gradient',
						gradient: {
							shadeIntensity: 1,
							opacityFrom: 0.7,
							opacityTo: 0.9,
							stops: [0, 80, 100],
						},
					},
					dataLabels: {
						enabled: false,
					},
					stroke: {
						curve: 'smooth',
						width: 3,
					},
					labels: [
						'13 Nov 2017',
						'14 Nov 2017',
						'15 Nov 2017',
						'16 Nov 2017',
						'17 Nov 2017',
						'20 Nov 2017',
						'21 Nov 2017',
						'22 Nov 2017',
						'23 Nov 2017',
						'24 Nov 2017',
						'27 Nov 2017',
						'28 Nov 2017',
						'29 Nov 2017',
						'30 Nov 2017',
						'01 Dec 2017',
						'04 Dec 2017',
						'05 Dec 2017',
						'06 Dec 2017',
						'07 Dec 2017',
						'08 Dec 2017',
					],
					xaxis: {
						type: 'datetime',
					},
					
					legend: {
						horizontalAlign: 'left',
					},
				}}
				type="area"
				series={data}
				height={300}
			/>
		</div>
	)
}

export default AttendenceChart

