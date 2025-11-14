import React from 'react'

const Notifications_table = ({ notification_arr }) => {

    function formatDate(date) {
        const day = date.getDate();
        const month = date.toLocaleString('default', { month: 'short' });
        const year = date.getFullYear();
        const hours = date.getHours();
        const minutes = date.getMinutes();

        return `${day}th ${month} ${year} ${hours}:${minutes}`;
    }


    return (
        <div className='w-full px-4 pt-2'>
            <div style={{ maxHeight: "440px", overflowY: "auto" }}>
                <table className='w-full border' >
                    <thead >
                        <tr className='bg-gray-400 text-white '>
                            <th className='py-1'>Notification</th>
                            <th>To whom</th>
                            <th>Date & time</th>
                        </tr>
                    </thead>
                    <tbody >
                        {
                            notification_arr.length > 0 &&
                            notification_arr.map((item, index) => {
                                return (
                                    <tr className='border bg-white'>
                                        <td className='py-1' style={{ textAlign: "center" }}>{item.title}</td>
                                        <td style={{ textAlign: "center" }}>{item.to_whom == 1 ? 'Students' : 'Staff'}</td>
                                        <td style={{ textAlign: "center" }}>{formatDate(new Date(item.createdAt))}</td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Notifications_table