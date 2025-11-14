import Chart from 'react-apexcharts'
import { COLORS } from 'constants/chart.constant'


const FeeCollection = ({activeButton, setActiveButton, selectedDate, setSelectedDate}) => {
    const data = [
        {
            name: 'Net Profit',
            data: [44, 55, 57, 56, 61, 58, 63, 60, 66],
        },
        // {
        //     name: 'Revenue',
        //     data: [76, 85, 101, 98, 87, 105, 91, 114, 94],
        // },
        // {
        //     name: 'Free Cash Flow',
        //     data: [35, 41, 36, 26, 45, 48, 52, 53, 41],
        // },
    ]


    return (

        <div className='bg-white border p-2' style={{borderRadius: "10px"}}>
            <div className="flex items-center justify-between ">
                <div className="flex gap-5 items-center">
                    <div>
                        <h4 className="font-600 text-[20px] inter text-[#000000]">Fee Collection</h4>
                    </div>
                    <div>
                        {(activeButton === 'Daily'  || activeButton === 'Monthly') && (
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
                    {['Daily',  'Monthly'].map((button) => (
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
                    plotOptions: {
                        bar: {
                            horizontal: false,
                            columnWidth: '55%',
                            borderRadius: 4,
                        },
                    },
                    chart: { toolbar: { show: false } },
                    colors: COLORS,
                    dataLabels: {
                        enabled: false,
                    },
                    stroke: {
                        show: true,
                        width: 2,
                        colors: ['transparent'],
                    },
                    xaxis: {
                        categories: [
                            'Feb',
                            'Mar',
                            'Apr',
                            'May',
                            'Jun',
                            'Jul',
                            'Aug',
                            'Sep',
                            'Oct',
                        ],
                    },
                    fill: {
                        opacity: 1,
                    },
                    tooltip: {
                        y: {
                            formatter: (val) => `$${val} thousands`,
                        },
                    },
                }}
                series={data}
                height={300}
                type="bar"
            />
        </div>
    )
}

export default FeeCollection










// import Chart from 'react-apexcharts';
// import { useNavigate } from 'react-router-dom';

// const FeeCollection = () => {
//     const navigate = useNavigate();

//     const rawData = [
//         {
//             name: 'Present',
//             data: [44, 55, 41, 67, 22, 43],
//         },
//         {
//             name: 'Absent',
//             data: [13, 23, 20, 8, 13, 27],
//         },
//     ];

//     const categories = ['Class A', 'Class B', 'Class C', 'Class D', 'Class E', 'Class F'];

//     // Convert to percentage
//     const totalPerClass = rawData[0].data.map((present, i) => present + rawData[1].data[i]);

//     const percentageData = [
//         {
//             name: 'Present',
//             data: rawData[0].data.map((val, i) => Math.round((val / totalPerClass[i]) * 100)),
//         },
//         {
//             name: 'Absent',
//             data: rawData[1].data.map((val, i) => Math.round((val / totalPerClass[i]) * 100)),
//         },
//     ];

//     return (
//         <div className='bg-white border p-2' style={{ borderRadius: '10px' }}>
//             <Chart
//                 options={{
//                     chart: {
//                         stacked: true,
//                         stackType: '100%', // ✅ Important for full bar height
//                         toolbar: { show: false },
//                         zoom: { enabled: false },
//                         events: {
//                             dataPointSelection: (event, chartContext, config) => {
//                                 const classIndex = config.dataPointIndex;
//                                 const selectedClass = categories[classIndex];
//                                 console.log("Selected class:", selectedClass);
//                                 navigate(`/classes/${selectedClass}`);
//                             },
//                         },
//                     },
//                     colors: ['#0f00fc', '#FF4560'],
//                     plotOptions: {
//                         bar: {
//                             horizontal: true,
//                             barHeight: '70%',
//                         },
//                     },
//                     xaxis: {
//                         categories: categories,
//                         max: 100, // Max value to indicate percentage
//                         title: {
//                             text: 'Percentage',
//                         },
//                     },
//                     tooltip: {
//                         y: {
//                             formatter: (val) => `${val}%`,
//                         },
//                     },
//                     fill: {
//                         opacity: 1,
//                     },
//                     dataLabels: {
//                         enabled: true,
//                         formatter: (val) => `${val}%`,
//                     },
//                 }}
//                 series={percentageData}
//                 type="bar"
//                 height={300}
//             />
//         </div>
//     );
// };

// export default FeeCollection;
