import React, { useEffect, useState } from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import { profit_loss_api } from "services/SchoolService";
import { useSelector } from "react-redux";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import calc_pic from "assets/ui/fee_exemption.png"
import NavHeading from "utilities/NavHeading";

const IncomeExpenditureAccount = () => {
  const matches = useMediaQuery("(min-width:1120px)");
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const current_session = parsed_user_data.session_year;


  const [data, setData] = useState({ results: [] });

  useEffect(() => {
    profit_loss_api()
      .then((res) => {
        setData(res?.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const results = data?.results || [];

  const expenses = results.filter(d => d.head_type === "Expense");
  const incomes = results.filter(d => d.head_type === "Income");

  const totalExpense = expenses.reduce((sum, item) => sum + parseFloat(item.total_amount || 0), 0);
  const totalIncome = incomes.reduce((sum, item) => sum + parseFloat(item.total_amount || 0), 0);

  const maxLen = Math.max(expenses.length, incomes.length);
  const rows = [];

  for (let i = 0; i < maxLen; i++) {
    const expense = expenses[i];
    const income = incomes[i];
    rows.push([
      expense?.head_name ? `To ${expense.head_name}` : "",
      expense?.total_amount || "",
      income?.head_name ? `By ${income.head_name}` : "",
      income?.total_amount || ""
    ]);
  }

  // Surplus / Deficit logic
  let surplusOrDeficitRow = ["", "", "", ""];
  if (totalIncome > totalExpense) {
    surplusOrDeficitRow = [
      "To Surplus (Excess of income over expenditure)",
      (totalIncome - totalExpense).toLocaleString(),
      "",
      ""
    ];
  } else if (totalExpense > totalIncome) {
    surplusOrDeficitRow = [
      "",
      "",
      "By Deficit (Excess of expenditure over income)",
      (totalExpense - totalIncome).toLocaleString()
    ];
  }
  rows.push(surplusOrDeficitRow);

  // Final total row (balanced)
  const finalTotal = Math.max(totalExpense, totalIncome).toLocaleString();
  rows.push(["", finalTotal, "", finalTotal]);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <NavHeading heading="Income and Expenditure" />

      <img
        src={calc_pic}
        className="hidden lg:block"
        style={{
          height: '270px',
          position: "fixed",
          bottom: 17,
          right: 17,
          zIndex: 1
        }}
      />
      <div className=" p-6 rounded-md bg-white">
        {/* <h3 className="text-center text-lg font-medium mb-2">
          Income and Expenditure Account for the {current_session}
        </h3> */}
        <div className={` ${matches ? "w-[60%]" : "w-[80%]"}  border`}>
          <div className="grid grid-cols-6 border-t border-b bg-gray-100">
            <div className="col-span-2 text-center border-r p-2 font-semibold">
              Expenditure
            </div>
            <div className="border-r p-2 font-semibold text-center">₹</div>
            <div className="col-span-2 border-r p-2 font-semibold text-center">
              Income
            </div>
            <div className="p-2 font-semibold text-center">₹</div>
          </div>

          <div className="border rounded overflow-hidden">
            {rows.map(([exp, expVal, inc, incVal], idx) => {
              const isLastRow = idx === rows.length - 1; // Final total row
              const isSurplusOrDeficitRow = idx === rows.length - 2;

              return (
                <div
                  key={idx}
                  className={`grid grid-cols-6 ${isLastRow || isSurplusOrDeficitRow ? "font-bold border-t" : ""
                    }`}
                >
                  <div className="col-span-2 border-r p-2 text-black">{exp}</div>
                  <div className="border-r p-2 text-center text-black">{expVal}</div>
                  <div className="col-span-2 border-r p-2 text-black">{inc}</div>
                  <div className="p-2 text-center text-black">{incVal}</div>
                </div>
              );
            })}

          </div>
        </div>

      </div>
    </div>
  );
};


export default IncomeExpenditureAccount;
