import React, { useEffect, useState } from "react";
import { Button, Dialog, Input, Select, Tooltip } from "components/ui";
import { MdEdit, MdDelete } from "react-icons/md";
import NavHeading from "utilities/NavHeading";
import { delete_ledger_api, get_all_ledger_api, get_all_pay_head_api, ledger_create_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { getFormattedDate } from "constants/app.constant";
import { HiOutlineFilter } from "react-icons/hi";

const LedgerEntry = () => {
    const [ledgerEntries, setLedgerEntries] = useState([]);
    const [payHeads, setPayHeads] = useState([]);

    const [newEntry, setNewEntry] = useState({
        head_id: "",
        txn_type: "",
        amount: "",
        payment_mode: "",
        txn_date: "",
        description: "",
        head_name: "",
        txn_num: "",
        deprecation: ""
    });

    const [editIndex, setEditIndex] = useState(null);
    const [editEntry, setEditEntry] = useState({});



    const paymentModeOptions = [
        { value: "Cash", label: "Cash" },
        { value: "Online", label: "Online" },
        { value: "Bank", label: "Bank" },
        { value: "Other", label: "Other" }
    ];
    const get_data = async () => {
        get_all_ledger_api().then((res) => {
            setLedgerEntries(res?.data?.data)
        }).catch((err) => {
            console.error(err);
        })
    }
    useEffect(() => {
        get_all_pay_head_api()
            .then((res) => {
                const heads = res?.data?.data || [];
                setPayHeads(heads);
            })
            .catch(console.error);
        get_data()
    }, []);



    const txn_type_option = payHeads.map((item) => {
        return { label: item?.head_type, value: item?.head_type }
    })
    const handleAddEntry = () => {

        const { head_id, txn_type, amount, payment_mode, head_name, description, txn_date } = newEntry;

        if (!head_id || !txn_type || !amount || !payment_mode) return window.alert("Fill all required fields!");
        // console.log("head_id", head_id);

        const payHead = payHeads.find(h => h.id == txn_type);


        const params = {
            head_id: txn_type,
            head_name: head_name,
            head_type: head_id,
            amount: amount,
            deprecation: payHead?.deprecation,
            pay_mode: payment_mode,
            txn_num: description,
            txn_date: txn_date
        }

        ledger_create_api(params).then((res) => {
            if (res) {
                setLedgerEntries([
                    {
                        ...newEntry,
                        head_name: payHead?.head_name || "",
                        head_type: head_id,
                        pay_mode: payment_mode,
                        txn_num: description,
                        id: res?.data?.data?.id
                    },
                    ...ledgerEntries
                ]);
                setNewEntry({
                    head_id: "",
                    txn_type: "",
                    amount: "",
                    payment_mode: "",
                    txn_date: "",
                    description: "",
                    head_name: "",
                    txn_num: "",
                    deprecation: ""
                })
                OpenNotification("success", "Data Created")
            }
        }).catch((err) => {
            console.error(err);

        })
    };

    const handleDeleteEntry = (index) => {
        const entry = ledgerEntries[index];

        if (!window.confirm(`Are you sure you want to delete this ledger entry?`)) {
            return; // Exit if user cancels
        }

        const param = {
            id: entry?.id
        };

        delete_ledger_api(param)
            .then((res) => {
                // Remove from local state after successful deletion
                const updated = ledgerEntries.filter((_, i) => i !== index);
                setLedgerEntries(updated);
                console.log("Entry deleted:", res);
            })
            .catch((err) => {
                console.error("Error deleting entry:", err);
            });
    };


    const handleEditEntry = (index) => {
        const entry = ledgerEntries[index];
        setEditEntry({
            head_id: entry.head_type,
            head_name: entry.head_name,
            txn_type: entry.head_id,
            amount: entry.amount,
            payment_mode: entry.pay_mode,
            description: entry.description || "",
            txn_num: entry.txn_num || "",
            deprecation: entry.deprecation || ""
        });
        setEditIndex(index);
    };


    const handleSaveEdit = () => {
        const updated = [...ledgerEntries];
        updated[editIndex] = editEntry;
        setLedgerEntries(updated);
        setEditIndex(null);
    };

    const handleCancelEdit = () => {
        setEditIndex(null);
    };

    const txnTypeOptions = payHeads.filter(item => item.head_type === newEntry.head_id).map((item) => {
        return { label: item?.head_name, value: item?.id }
    });
    const edittxnTypeOptions = payHeads.filter(item => item.head_type === editEntry.head_id).map((item) => {
        return { label: item?.head_name, value: item?.id }
    });
    // const [isOpen, setIsOpen] = useState(false)
    const [dialogIsOpen, setIsOpen] = useState(false)

    const openDialog = () => {
        setIsOpen(true)
    }

    const onDialogClose = (e) => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = (e) => {
        console.log('onDialogOk', e)
        setIsOpen(false)
    }
    return (
        <>
            <NavHeading heading="Ledger Entry" />
            <div className="pl-2 flex w-full justify-between items-center mb-2 border-b bg-white py-2">
                <span className="text-[20px]">
                    Records {"(" + ledgerEntries?.length + ")"}
                </span>
                {/* <div>
                    <tr style={{ backgroundColor: "#eef2f7" }}>
                        <td style={styles.td}></td>
                        <td style={styles.td}>
                            <Select
                                size="sm"
                                placeholder="Select Header"
                                options={[...new Map(payHeads.map(h => [h.head_type, { value: h.head_type, label: h.head_type }])).values()]}
                                value={payHeads.find(h => h.head_type === newEntry.head_id) ? {
                                    value: newEntry.head_id,
                                    label: payHeads.find(h => h.head_type === newEntry.head_id)?.head_type
                                } : null}
                                onChange={(val) => setNewEntry({ ...newEntry, head_id: val.value })}
                            />

                        </td>
                        <td style={styles.td}>
                            <Select
                                size="sm"
                                placeholder="Txn Type"
                                options={txnTypeOptions}
                                value={txnTypeOptions.find(t => t.value === newEntry.txn_type)}
                                onChange={(val) => setNewEntry({ ...newEntry, txn_type: val.value, head_name: val?.label })}
                            />
                        </td>
                        <td style={styles.td}>
                            <Input
                                size="sm"
                                type="date"
                                autoComplete="off"
                                placeholder={"TXN Date"}
                                // value={field.value}
                                onChange={(e) => {
                                    const today = new Date().setHours(0, 0, 0, 0);
                                    const selected_date = new Date(
                                        e.target.value
                                    )
                                    console.log("selected_date", selected_date);

                                    setNewEntry({ ...newEntry, txn_date: selected_date })
                                }}
                            />
                        </td>
                        <td style={styles.td}>
                            <input
                                type="number"
                                placeholder="Amount"
                                value={newEntry.amount}
                                onChange={(e) => setNewEntry({ ...newEntry, amount: e.target.value })}
                                style={styles.input}
                            />
                        </td>
                        <td style={styles.td}>
                            <Select
                                size="sm"

                                placeholder="Payment Mode"
                                options={paymentModeOptions}
                                value={paymentModeOptions.find(p => p.value === newEntry.payment_mode)}
                                onChange={(val) => setNewEntry({ ...newEntry, payment_mode: val.value })}
                            />
                        </td>
                        <td style={styles.td}>
                            <input
                                disabled={newEntry?.payment_mode == "Cash"}
                                type="text"
                                placeholder="TXN Num."
                                value={newEntry.description}
                                onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                                style={styles.input}
                            />
                        </td>
                        <td style={styles.td}>
                            <button onClick={handleAddEntry} style={styles.addBtn}>Add</button>
                        </td>
                    </tr>
                </div> */}
                <Dialog
                    isOpen={dialogIsOpen}
                    onClose={onDialogClose}
                    onRequestClose={onDialogClose}
                >
                    <h5 className="mb-4">Add Transaction Entry</h5>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col">
                            <label>Select Header</label>
                            <Select
                                size="sm"
                                placeholder="Select Header"
                                options={[...new Map(payHeads.map(h => [h.head_type, { value: h.head_type, label: h.head_type }])).values()]}
                                value={payHeads.find(h => h.head_type === newEntry.head_id) ? {
                                    value: newEntry.head_id,
                                    label: payHeads.find(h => h.head_type === newEntry.head_id)?.head_type
                                } : null}
                                onChange={(val) => setNewEntry({ ...newEntry, head_id: val.value })}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>Txn Type</label>
                            <Select
                                size="sm"
                                placeholder="Txn Type"
                                options={txnTypeOptions}
                                value={txnTypeOptions.find(t => t.value === newEntry.txn_type)}
                                onChange={(val) => setNewEntry({ ...newEntry, txn_type: val.value, head_name: val?.label })}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>Txn Date</label>
                            <Input
                                size="sm"
                                type="date"
                                autoComplete="off"
                                placeholder="TXN Date"
                                onChange={(e) => {
                                    const today = new Date().setHours(0, 0, 0, 0);
                                    const selected_date = new Date(e.target.value);
                                    console.log("selected_date", selected_date);
                                    setNewEntry({ ...newEntry, txn_date: selected_date });
                                }}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>Amount</label>
                            <input
                                type="number"
                                placeholder="Amount"
                                value={newEntry.amount}
                                onChange={(e) => setNewEntry({ ...newEntry, amount: e.target.value })}
                                style={styles.input}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>Payment Mode</label>
                            <Select
                                size="sm"
                                placeholder="Payment Mode"
                                options={paymentModeOptions}
                                value={paymentModeOptions.find(p => p.value === newEntry.payment_mode)}
                                onChange={(val) => setNewEntry({ ...newEntry, payment_mode: val.value })}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label>TXN Num.</label>
                            <input
                                disabled={newEntry?.payment_mode == "Cash"}
                                type="text"
                                placeholder="TXN Num."
                                value={newEntry.description}
                                onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                                style={styles.input}
                            />
                        </div>
                    </div>

                    <div className="text-right mt-6">
                        <Button
                            className="ltr:mr-2 rtl:ml-2"
                            variant="plain"
                            onClick={onDialogClose}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="solid"
                            onClick={handleAddEntry}
                        >
                            Add Entry
                        </Button>
                    </div>
                </Dialog>

                <span onClick={openDialog} className="cursor-pointer mx-2">
                    <Tooltip title={"Add"}>
                        <HiOutlineFilter size={24} />
                    </Tooltip>
                </span>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "sans-serif" }}>
                <thead style={{ background: "#f9fafc", position: "sticky", top: 0, zIndex: 10 }}>
                    <tr>
                        <th style={styles.th}>#</th>
                        <th style={styles.th}>Txn Type</th>
                        <th style={styles.th}>Pay Head</th>
                        <th style={styles.th}>TXN Date</th>
                        <th style={styles.th}>Amount</th>
                        <th style={styles.th}>Payment Mode</th>
                        <th style={styles.th}>Narration</th>
                        <th style={styles.th}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {/* New Row Input - moved to top */}


                    {/* List of ledger entries */}
                    {ledgerEntries?.map((item, index) => (
                        <tr key={index} className="border-b duration-300 ease-in-out hover:bg-gray-100">
                            <td style={styles.td}>{index + 1}</td>

                            {editIndex === index ? (
                                <>
                                    <td style={styles.td}>
                                        <Select
                                            size="sm"
                                            onChange={(val) =>
                                                setEditEntry({
                                                    ...editEntry,
                                                    head_id: val.value,
                                                    head_name: val.label
                                                })
                                            }
                                            options={[...new Map(payHeads.map(h => [h.head_type, { value: h.head_type, label: h.head_type }])).values()]}
                                            value={[...new Map(payHeads.map(h => [h.head_type, { value: h.head_type, label: h.head_type }])).values()]?.filter((item) => item?.value == editEntry?.head_id)}
                                        />
                                    </td>

                                    <td style={styles.td}>
                                        <Select
                                            size="sm"
                                            options={edittxnTypeOptions}
                                            value={edittxnTypeOptions.find(t => t.value === editEntry.txn_type)}
                                            onChange={(val) =>
                                                setEditEntry({
                                                    ...editEntry,
                                                    txn_type: val.value
                                                })
                                            }
                                        />
                                    </td>

                                    <td style={styles.td}>
                                        <input
                                            type="number"
                                            value={editEntry.amount}
                                            onChange={(e) =>
                                                setEditEntry({ ...editEntry, amount: e.target.value })
                                            }
                                            style={styles.input}
                                        />
                                    </td>

                                    <td style={styles.td}>
                                        <Select
                                            size="sm"
                                            options={paymentModeOptions}
                                            value={paymentModeOptions.find(p => p.value === editEntry.payment_mode)}
                                            onChange={(val) =>
                                                setEditEntry({ ...editEntry, payment_mode: val.value })
                                            }
                                        />
                                    </td>

                                    <td style={styles.td}>
                                        <input
                                            type="text"
                                            value={editEntry.txn_num}
                                            onChange={(e) =>
                                                setEditEntry({ ...editEntry, txn_num: e.target.value })
                                            }
                                            placeholder="Txn Num."
                                            style={styles.input}
                                        />
                                    </td>

                                    {/* Optionally render 'deprecation' if needed */}
                                    {/* <td style={styles.td}>
    <input
      type="text"
      value={editEntry.deprecation}
      onChange={(e) =>
        setEditEntry({ ...editEntry, deprecation: e.target.value })
      }
      placeholder="Depreciation"
      style={styles.input}
    />
  </td> */}

                                    <td style={styles.td}>
                                        <button onClick={handleSaveEdit} style={styles.saveBtn}>Save</button>
                                        <button onClick={handleCancelEdit} style={styles.cancelBtn}>Cancel</button>
                                    </td>
                                </>

                            ) : (
                                <>
                                    <td style={styles.td} className="pl-2 ml-2">{item.head_type}</td>
                                    <td style={styles.td} className="text-center">{item.head_name}</td>
                                    {/* <td style={styles.td}>{getFormattedDate(new Date(item.txn_date))}</td> */}
                                    <td style={styles.td} className="text-center">
                                        {getFormattedDate(new Date(item?.txn_date || new Date()))}
                                    </td>

                                    <td style={styles.td} className="text-center" >{item.amount}</td>
                                    <td style={styles.td} className="text-center">{item.pay_mode}</td>
                                    <td style={styles.td} className="text-center">{item.txn_num}</td>
                                    <td style={{ display: "flex", padding: "10px", verticalAlign: "middle" }}>
                                        {/* <MdEdit size={20} onClick={() => handleEditEntry(index)} className="cursor-pointer" /> */}
                                        <MdDelete size={20} onClick={() => handleDeleteEntry(index)} className="cursor-pointer" />
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>

            </table>
        </>
    );
};

export default LedgerEntry;

const styles = {
    th: {
        padding: "10px",
        borderBottom: "1px solid #e2e8f0",
        // backgroundColor: "#f1f5f9"
    },
    td: {
        padding: "10px",
        verticalAlign: "middle"
    },
    input: {
        width: "100%",
        padding: "6px",
        borderRadius: "6px",
        border: "1px solid #cbd5e0"
    },
    addBtn: {
        padding: "6px 12px",
        backgroundColor: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        fontWeight: "bold"
    },
    saveBtn: {
        padding: "6px 10px",
        backgroundColor: "#10b981",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        marginRight: "6px"
    },
    cancelBtn: {
        padding: "6px 10px",
        backgroundColor: "#f97316",
        color: "#fff",
        border: "none",
        borderRadius: "4px"
    }
};
