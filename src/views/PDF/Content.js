import React from 'react'

const Content = (props) => {

    const { orientation } = props;
    const value = orientation || 'portrait';

    return (
        <div className="w-full " style={{ marginBottom: "0px", paddingBottom: "0px" }}>
            <style type="text/css" media="print">
                {` @page { size: ${value}; } `}
            </style>
            {
                props.children
            }
        </div>
    )
}

export default Content