import React, { useEffect, useState } from "react";
import NavHeading from "utilities/NavHeading";
import DesiginationForm from "./DesiginationForm";
import { useDispatch } from "react-redux";
import { get_desg_api, get_pickups_api } from "services/SchoolService";
import { useMediaQuery } from "@mui/material";
import DesiginationTable from "./DesiginationTable";
import { getKeyData, updateKeyData } from "constants/app.constant";
const Master_designation = () => {
    const matches = useMediaQuery("(max-width:1023px)");
    const [pickup_list, setpickup_list] = useState([]);
    const [upd_data, setupd_data] = useState("");
    const tt = getKeyData("dg");

    const get_pickups = () => {
        if (tt && tt.length > 0) {
            // Use cached data
            setpickup_list(tt);
        } else {
            // Call API if no cached data
            get_desg_api()
                .then((res) => {
                    setpickup_list(res.data);
                    const prefix_update = {
                        dg: res.data,
                    };
                    updateKeyData(prefix_update);
                })
                .catch((err) => {
                    console.log(err);
                });
        }
    };

    useEffect(() => {
        get_pickups();
    }, [tt]);


    return (
        <>
            <NavHeading heading="Master Designation" />
            <div
                className="grid grid-cols-2 lg:grid-cols-5 xl:grid-cols-10 mb-5  !m-4"
                style={{ marginTop: "-2px" }}
            >
                {!(upd_data?.id > 0) && (
                    <div
                        className="lg:col-span-2 xl:col-span-4 col-span-2  lg:pr-5 xl:pr-14 pr-0"
                        style={!matches ? { borderRight: "2px dashed  #e5e7eb" } : {}}
                    >
                        <DesiginationForm
                            get_pickups={get_pickups}
                            upd_data={upd_data}
                            pickup_list={pickup_list}
                            setpickup_list={setpickup_list}
                            setupd_data={setupd_data}
                        />
                    </div>
                )}
                {(upd_data?.id > 0) && (
                    <div
                        className="lg:col-span-2 xl:col-span-4 col-span-2  lg:pr-5 xl:pr-14 pr-0"
                        style={!matches ? { borderRight: "2px dashed  #e5e7eb" } : {}}
                    >
                        <DesiginationForm
                            get_pickups={get_pickups}
                            upd_data={upd_data}
                            setupd_data={setupd_data}
                            pickup_list={pickup_list}
                            setpickup_list={setpickup_list}

                        />
                    </div>
                )}
                <div
                    className="xl:col-span-6 lg:col-span-3 col-span-2 lg:pl-5 xl:pl-14 pl-0  mt-4 lg:mt-0"
                    style={!matches ? {} : {}}
                >
                    <div>
                        <DesiginationTable
                            pickup_list={pickup_list}
                            setupd_data={setupd_data}
                            setpickup_list={setpickup_list}
                            get_pickups={get_pickups}
                        />
                    </div>
                </div>
            </div>
        </>
    )
}
export default Master_designation