import React, { useEffect, useState } from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import { profit_loss_api } from "services/SchoolService";
import { useSelector } from "react-redux";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import NavHeading from "utilities/NavHeading";
// import calc_pic from "assets/ui/fee_exemption.png";
import { getKeyData } from "constants/app.constant";

const IncomeExpenditureAccount = () => {
  const schoolData = getKeyData("sd");
  const [school] = useState(schoolData || {});

  const matches = useMediaQuery("(min-width:1120px)");
  const { user } = useSelector((state) => state?.auth);

  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};

  // const current_session = parsed_user_data.session_year;
  // const school_name = parsed_user_data.school_name || "Your School Name";

  const [data, setData] = useState({ results: [] });
  const [tableLoading, setTableLoading] = useState(false);

  useEffect(() => {
    setTableLoading(true);
    profit_loss_api()
      .then((res) => {
        setData(res?.data);
        setTableLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setTableLoading(false);
      });
  }, []);

  const results = data?.results || [];
  const expenses = results.filter((d) => d.head_type === "Expense");
  const incomes = results.filter((d) => d.head_type === "Income");

  const totalExpense = expenses.reduce(
    (sum, item) => sum + parseFloat(item.total_amount || 0),
    0
  );
  const totalIncome = incomes.reduce(
    (sum, item) => sum + parseFloat(item.total_amount || 0),
    0
  );

  const maxLen = Math.max(expenses.length, incomes.length);
  const rows = [];

  for (let i = 0; i < maxLen; i++) {
    const expense = expenses[i];
    const income = incomes[i];
    rows.push([
      expense?.head_name ? `To ${expense.head_name}` : "",
      expense?.total_amount || "",
      income?.head_name ? `By ${income.head_name}` : "",
      income?.total_amount || "",
    ]);
  }

  // Surplus / Deficit logic
  let surplusOrDeficitRow = ["", "", "", ""];
  if (totalIncome > totalExpense) {
    surplusOrDeficitRow = [
      "To Surplus (Excess of income over expenditure)",
      (totalIncome - totalExpense).toLocaleString(),
      "",
      "",
    ];
  } else if (totalExpense > totalIncome) {
    surplusOrDeficitRow = [
      "",
      "",
      "By Deficit (Excess of expenditure over income)",
      (totalExpense - totalIncome).toLocaleString(),
    ];
  }
  rows.push(surplusOrDeficitRow);

  // Final total row
  const finalTotal = Math.max(totalExpense, totalIncome).toLocaleString();
  rows.push(["", finalTotal, "", finalTotal]);

  // Format today's date
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <NavHeading heading="Accounts" />

      <div className="p-6 rounded-md bg-white relative">
        {/* ===== Loader (Centered on Table) ===== */}
        {tableLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-70 z-10">
            <div
              style={{
                border: "4px solid #e5e7eb",
                borderTop: "4px solid #4F46E5",
                borderRadius: "50%",
                width: "38px",
                height: "38px",
                animation: "spin 1s linear infinite",
              }}
            ></div>
          </div>
        )}

        {/* ===== HEADER ===== */}
        <div className="text-center mb-6">
          <h2 className="text-lg font-semibold text-gray-700">
            In the Books of{" "}
            <span>
              {school.name}
            </span>
          </h2>
          <h1 className="text-2xl font-bold  mt-1">
            Income & Expenditure Account
          </h1>
          <p className="italic text-gray-600 mt-1">
            {/* As of {formattedDate} (Session: {current_session}) */}
            As of {formattedDate}
          </p>
        </div>

        {/* ===== TABLE ===== */}
        <div
          className={`${matches ? "w-[80%]" : "w-[95%]"
            } border border-gray-300 rounded-lg mx-auto shadow-sm relative overflow-hidden `}
          style={{ minHeight: "350px" }}
        >
          <div
            className="grid grid-cols-6 border-b font-semibold text-gray-700 text-center"
            style={{ backgroundColor: "#F3F5FF" }}
          >
            <div className="col-span-2 border-r p-2">Expenditure</div>
            <div className="border-r p-2">₹</div>
            <div className="col-span-2 border-r p-2">Income</div>
            <div className="p-2">₹</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-200 text-sm text-gray-700">
            {rows.map(([exp, expVal, inc, incVal], idx) => {
              const isLastRow = idx === rows.length - 1;
              const isSummaryRow = idx === rows.length - 2;

              return (
                <div
                  key={idx}
                  className={`grid grid-cols-6 ${isLastRow
                    ? "font-semibold  border-t"
                    : isSummaryRow
                      ? "font-semibold border-t"
                      : ""
                    }`}
                >
                  <div className="col-span-2 border-r p-2 text-left">{exp}</div>
                  <div className="border-r p-2 pr-6 text-right">
                    {expVal ? expVal.toLocaleString?.() || expVal : ""}
                  </div>
                  <div className="col-span-2 border-r p-2 text-left">{inc}</div>
                  <div className="p-2 pr-6000 00 text-right">
                    {incVal ? incVal.toLocaleString?.() || incVal : ""}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===== Background Image (optional for desktop) ===== */}
        {/* {matches && (
          <img
            src={calc_pic}
            alt="Calculator Illustration"
            className="h-[240px] fixed bottom-6 right-6 opacity-80"
          />
        )} */}
      </div>

      {/* ===== Spinner Animation ===== */}
      {/* <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style> */}
    </div>
  );
};

export default IncomeExpenditureAccount;