import React from 'react'

const Form_label = ({ label }) => {
    return (
        <div
            style={{ width: "150px", alignItems: "center" }}>
            <span>{label}</span>
            <span style={{ float: "right", right: 0 }}>:</span>
        </div>
    )
}

export default Form_label