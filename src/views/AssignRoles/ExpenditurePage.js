import React from "react";
import useMediaQuery from "@mui/material/useMediaQuery";

const IncomeExpenditureAccount = () => {
  const matches = useMediaQuery("(min-width:1120px)");

  return (
    <div className="max-w-4xl mx-auto mt-10  p-6 rounded-md  bg-white">
      <h2 className="text-center text-lg font-semibold mb-2">
        Name of the club / Institution
      </h2>
      <h3 className="text-center text-lg font-medium mb-2">
        Income and Expenditure Account for the year ended ....
      </h3>
      <div
        className={`max-w-3xl ${
          matches ? "w-[60%]" : "w-[80%]"
        } mx-auto border`}
      >
        <div className="grid grid-cols-5 border-t border-b">
          <div className="col-span-2 text-center border-r p-2 font-semibold">
            Expenditure
          </div>
          <div className="border-r p-2 font-semibold text-center">₹</div>
          <div className="col-span-1 border-r p-2 font-semibold text-center">
            Income
          </div>
          <div className="p-2 font-semibold text-center">₹</div>
        </div>

        {[
          ["To Salaries", "xxx", "By Subscription", "xxx"],
          ["To Charities", "xxx", "By Donation received", "xxx"],
          ["To Rent", "xxx", "By Admission fee received", "xxx"],
          ["To Donation paid", "xxx", "By Grant received", "xxx"],
          ["To Stationery", "xxx", "By Rent received", "xxx"],
          ["To Loss on sale of asset", "xxx", "By Interest received", "xxx"],
          ["To Depreciation", "xxx", "By Profit on sale of asset", "xxx"],
          ["To Surplus*", "xxx", "By Deficit*", "xxx"],
          [
            "(Excess of income over expenditure)",
            "",
            "(Excess of expenditure over income)",
            "",
          ],
          ["", "xxx", "", "xxx"], // <-- total row
        ].map(([exp, expVal, inc, incVal], idx, arr) => {
          const isLastRow = idx === arr.length - 1;
          return (
            <div
              key={idx}
              className={`grid grid-cols-5 ${isLastRow ? "border-t" : ""}`}
            >
              <div className="col-span-2 border-r p-2">{exp}</div>
              <div className="border-r p-2 text-center">{expVal}</div>
              <div className="border-r p-2">{inc}</div>
              <div className="p-2 text-center">{incVal}</div>
            </div>
          );
        })}
      </div>
      <p
        className={`max-w-3xl ${
          matches ? "w-[60%]" : "w-[80%]"
        } mt-4 text-sm italic mx-auto`}
      >
        * Note: The balancing figure may be either surplus or deficit.
      </p>
    </div>
  );
};

export default IncomeExpenditureAccount;
