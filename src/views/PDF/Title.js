import React from 'react'

const Title = ({ title, subtitle, border_b_null, dateRange }) => {
    return (
        <>
            <div className={'py-[1.5px] ' + (border_b_null ? "" : "border-b")} style={{ width: "100%" }}>
                <div className='flex justify-center items-center w-full'>
                    <span style={{ textDecoration: "underline", color: "#000", fontSize: "18px", fontWeight: "550", paddingBottom: dateRange ? "3px" : "3px" }}>
                        {title}</span>
                    {dateRange && (
                        <span className="text-sm text-[#000] font-semibold ml-2">{dateRange}</span>
                    )}
                </div>
                {
                    subtitle &&
                    <div className='flex justify-center items-center w-full'
                        style={{ fontSize: "13px", color: "#000" }}>
                        {subtitle}
                    </div>
                }
            </div>
        </>
    )
}

export default Title