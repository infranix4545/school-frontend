import React from "react";
import Footer from "views/PDF/Footer";
import Header from "views/PDF/Header"
import "../../PDF/pdf_print.css";
import { ReportCard } from ".";

const ProgressReportPrint = ({ reportData = [], ref_p }) => {
    // 1 student report per page
    const paginatedData = reportData.map((item) => [item]);

    return (
        <div className="w-full hidden">
            <div
                ref={ref_p}
                className="w-full"
                style={{
                    width: "100%",
                    backgroundColor: "#fff",
                    minHeight: "100%",
                    position: "relative",
                }}
            >
                <div className="print-component-container">
                    {paginatedData.map((pageData, pageIndex) => {
                        const isLastPage = pageIndex === paginatedData.length - 1;

                        return (
                            <div
                                key={pageIndex}
                                className="print-page"
                                style={{
                                    minHeight: "100%",
                                    backgroundColor: "#fff",
                                    padding: "12px",
                                }}
                            >
                                {/* Header */}
                                <Header />

                                {/* Report */}
                                {pageData.map((item, i) => (
                                    <ReportCard
                                        key={i}
                                        reportData={item?.exams}
                                    />
                                ))}

                                {/* Footer (only on last page) */}
                                {isLastPage && <Footer top={true} />}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ProgressReportPrint;
