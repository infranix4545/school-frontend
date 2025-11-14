import React from 'react'
import { Card, Button } from 'components/ui'
import { Chart } from 'components/shared'

const SalesReport = ({className, data = {}}) => {

	console.log("graph data", data.series[0]);
	console.log({
		"name": "Online Sales",
		"data": [
			24,
			33,
			29,
			36,
			34,
			43,
			40,
			47,
			45,
			48,
			46,
			55
		]
	});
	
	return (
		<Card className={className}>
			<div className="flex items-center justify-between">
				<h4>Sales Report</h4>
				<Button size="sm">Export Report</Button>
			</div>
			<Chart
				series={data.series} 
				xAxis={data.categories} 
				height="380px"
				customOptions={{legend: {show: false}}}
			/>
		</Card>
	)
}

export default SalesReport