import React from "react";

const StickyTableFooter = ({ columns }) => {
  return (
    <tfoot
      style={{
        position: "sticky",
        bottom: 0,
        backgroundColor: "#F9FAFC",
        zIndex: 2,
        borderTop: "1px solid #e5e7eb",
      }}
    >
      <tr style={{ fontWeight: "bold" }}>
        {columns.map((col, index) => (
          <td
            key={index}
            colSpan={col.colSpan || 1}
            style={{
              textAlign: col.align || "right",
              padding: "10px 4px 8px 10px",
            }}
          >
            {col.value}
          </td>
        ))}
      </tr>
    </tfoot>
  );
};

export default StickyTableFooter;