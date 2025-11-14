import { Dialog } from "components/ui";
import { getFormattedDate } from "constants/app.constant";
import React from "react";
import Prospectus from "views/Prospectus";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";

const AmountModal = ({ data, isOpen, onDialogClose, date_range,end_date_range }) => {
  function calculateTotals(data) {
    // Initialize totals object
    const totals = {
      Cash: 0, // pay_mode 1
      Online: 0, // pay_mode 2
      DD_Cheque: 0, // pay_mode 3
      App: 0, // pay_mode 4
      Prospectus: 0,
      Total: 0,
    };

    // Map pay_mode to categories
    const payModeMap = {
      1: "Cash",
      2: "Online",
      3: "DD_Cheque",
      4: "App", // Include pay_mode 4 as Online
    };

    // Process each transaction
    data.forEach((transaction) => {
      let payMode = transaction.pay_mode;
      const paidAmt = transaction.paid_amt;

      // Check if pay_mode is an empty string and categorize it as "Prospectus"
      const category = payMode === "" ? "Prospectus" : payModeMap[payMode];

      if (category) {
        totals[category] += paidAmt;
      }

      totals.Total += paidAmt; // Always add to Total
    });

    return totals;
  }

console.log(date_range);

  return (
    <div className="flex justify-center items-center h-screen">
      <Dialog
        isOpen={isOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        className="rounded-lg shadow-lg bg-white w-11/12 sm:w-1/2"
      >
        <div className="p-1">
          <h3 className="text-xl font-semibold  mb-4">Transaction Details</h3>
          <div className="bg-gray-100 p-4 rounded-lg shadow-inner mb-4">
            <p className="text-gray-700 mb-2">
              <span className="font-bold">Date Range:</span>{" "}
              {getFormattedDate(new Date(date_range))} to{" "}
              {getFormattedDate(new Date(end_date_range))}
            </p>
            <div className="flex justify-between py-2 border-b">
              <span className="font-medium">Cash:</span>
              <span className="text-green-600 font-semibold">
                ₹{Get_rounded_num_inr(calculateTotals(data)?.Cash)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="font-medium">DD/Cheque:</span>
              <span className="text-green-600 font-semibold">
                ₹{Get_rounded_num_inr(calculateTotals(data)?.DD_Cheque)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="font-medium">Online/QR:</span>
              <span className="text-green-600 font-semibold">
                ₹{Get_rounded_num_inr(calculateTotals(data)?.Online)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="font-medium">App:</span>
              <span className="text-green-600 font-semibold">
                ₹{Get_rounded_num_inr(calculateTotals(data)?.App)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="font-medium">Prospectus:</span>
              <span className="text-green-600 font-semibold">
                ₹{Get_rounded_num_inr(calculateTotals(data)?.Prospectus)}
              </span>
            </div>
            <div className="flex justify-between py-4 text-lg">
              <span className="font-bold text-gray-800">Total:</span>
              <span className="text-blue-600 font-bold">
                ₹{Get_rounded_num_inr(calculateTotals(data)?.Total)}
              </span>
            </div>
          </div>
          {/* <div className="flex justify-end space-x-2 mt-6">                  
                    <Button variant="solid">Close</Button>
                    </div> */}
        </div>
      </Dialog>
    </div>
  );
};

export default AmountModal;
