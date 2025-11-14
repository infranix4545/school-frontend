import React, { useEffect, useState } from 'react'
import { Button, Checkbox, Input, Select, Tabs, } from 'components/ui'
import FeeHead from './FeeHead'
import Fee_Profile from './Fee_Profile'
import Fee_Installments from './Fee_Installments'
import NavHeading from 'utilities/NavHeading'
import SelectDDL from './SelectDDL'
import Add_fine from './Add_fine'
import calc_pic from "assets/ui/fee_exemption.png"
import { copy_fee_data_api, create_fee_header_api, get_all_fines_api, get_fee_headers_api, get_fee_installments_api, get_fee_installments_count_api, get_fee_profile_api, get_fee_settings, get_multiple_classes_fee_profile_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import { useDispatch, useSelector } from 'react-redux'
import CryptoJS from 'crypto-js';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import { setloader } from 'store/base/commonSlice'
import FeeSettings from './FeeSettings'

const { TabNav, TabList, TabContent } = Tabs

const Fee_Settings = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const current_session = parsed_user_data.session_year;
    const { db_name } = parsed_user_data;
    const class_data = useSelector((state) => state.base.class_data.classes);
    const session_options = useSelector((state) => state.base.session_list.session_options)

    // console.log("session_options", session_options);

    const [currentTab, setCurrentTab] = useState('tab1');
    const [header_arr, setheader_arr] = useState([]);
    const get_headers = (p_params) => {
        const param = p_params || null;
        if (header_arr?.length == 0)
            get_fee_headers_api(param).then((res) => {
                setheader_arr(res.data)
            }).catch((err) => {
                console.log(err);
            })

    };



    const [profile_arr, setprofile_arr] = useState([]);
    const [profile_clone_arr, setprofile_clone_arr] = useState([]);


    const get_fee_profile = (id, func) => {
        // get_fee_profile
        // console.log({id});



        if (id?.length > 0) {
            if (id?.length > 1) {
                const fee_p_flag = class_data.filter((el) => {
                    return el.id == id[id.length - 1]
                })[0]?.fee_profile;
                if (fee_p_flag == 1) {
                    OpenNotification('danger', 'One of these classes already has fees assigned to it!');
                }
                else {
                    get_multiple_classes_fee_profile_api({
                        // class_id: id ? id : null,
                        classes: id || []
                    }).then((res) => {
                        const res_data = res.data.map((item) => {
                            return {
                                ...item,
                                m_fees: [],
                                activated_change: false,
                                new_item: true,
                                is_edit: false
                            }
                        })
                        // console.log(res_data);
                        const p_arr = [...profile_arr, ...res.data].filter((el) => {
                            return ((el.m_fees?.length) > 0)
                        });
                        if (p_arr.length > 0) {
                            OpenNotification('danger', 'One of these classes already has fees assigned to it!');
                        }
                        else {
                            setprofile_arr(res_data);
                            setprofile_clone_arr(res_data)
                            if (func) {
                                func();
                            }
                        }
                    }).catch((err) => {
                        OpenNotification('danger', 'Some error occured!')
                        console.log(err);
                    });
                }
            }
            else {
                const p_arr = profile_arr.filter((el) => {
                    return ((el.m_fees?.m_fee_months?.length) > 0)
                });
                if (p_arr.length > 0) {
                    OpenNotification('danger', 'Previous class already has fees assigned to it!');
                }
                else {
                    get_fee_profile_api({
                        // class_id: id ? id : null,
                        class_id: id[0] || []
                    }).then((res) => {
                        const res_data = res.data.map((item) => {
                            const new_item_flag = item.m_fees.length > 0 ? false : true;
                            const m_fees = item.m_fees.length > 0 ? item.m_fees : []
                            return {
                                ...item,
                                m_fees: m_fees,
                                activated_change: false,
                                new_item: new_item_flag,
                                is_edit: false
                            }
                        })
                        // console.log(res_data);
                        // if()
                        setprofile_arr(res_data);
                        setprofile_clone_arr(res_data)

                        if (func) {
                            func();
                        }
                    }).catch((err) => {
                        OpenNotification('danger', 'Some error occured!')
                        console.log(err);
                    })
                }
            }

        }
        else {
            setprofile_arr([]);
            setprofile_clone_arr([])

        }
    };

    const [installment_arr, setinstallment_arr] = useState([]);
    const [stored_arr, setstored_arr] = useState([]);

    const get_fee_installments = (classes, status, func) => {
        if (installment_arr?.length == 0)
            get_fee_installments_api({ classes }).then((res) => {
                setinstallment_arr(res.data);
                // console.log(res.data);
                if (status == 'add') {
                    func();
                    setstored_arr(res.data);
                    // get_fee_installments_count_api(classes);
                }
                else if (status == 'upd') {
                    setstored_arr(res.data);
                }
                else if (stored_arr.length == 0) {
                    setstored_arr(res.data);
                }
                // setprofile_arr(res.data)
            }).catch((err) => {
                OpenNotification('danger', 'Some error occured!')
                console.log(err);
            })
    }

    // useEffect(get_fee_installments, []);
    const [other_fee_data, setotherfee_data] = useState([])
    const [lateFine, setLateFine] = useState(null);
    const [otherFines, setOtherFines] = useState([]);
    const get_all_fines = () => {
        if (lateFine?.length > 0 || otherFines.length > 0) {
            console.log("Fines already loaded — skipping API call");
            return;
        }
        get_all_fines_api()
            .then((result) => {
                if (result.data.status === 1) {
                    setLateFine(result.data.late_fines?.[0] || null);
                    setOtherFines(result.data.other_fines || []);
                }
            })
            .catch((err) => {
                console.error(err);
                OpenNotification("danger", "Some error occurred!");
            });
    };








    useEffect(() => {
        if (currentTab == 'tab1') {
            get_headers();
        }
        else if (currentTab == 'tab2') {
            // get_fee_profile();
        }
        else if (currentTab == 'tab3') {
            get_fee_installments();
        } else if (currentTab == 'tab4') {
            get_all_fines()
        } else if (currentTab == 'tab5') {
            if (other_fee_data?.length == 0)
                get_fee_settings()
                    .then((res) => {
                        setotherfee_data(res?.data);
                    })
                    .catch((err) => {
                        console.error(err);
                    });
        }

    }, [currentTab]);

    const p_session_import = () => {
        Openconfirm_dialog('Import data', 'Import fee data from previous session?', () => {
            dispatch(setloader(true));
            const p_year = current_session.split('-')[0] - 1;
            const c_year = current_session.split('-')[1] - 1;
            const p_session_year = p_year + '-' + c_year;
            const class_options = class_data.map((li) => {
                return {
                    class_name: li.class_name,
                    id: li.id,
                    fee_profile: li?.fee_profile,
                    fee_installment: li?.fee_installment,
                    m_class_id: li?.m_class_id
                }
            });

            copy_fee_data_api({ p_session_year, class_options }).then((res) => {

                OpenNotification('success', 'Successfully imported fee data!');
                dispatch(setloader(false));
                get_headers();
            }).catch((err) => {
                OpenNotification('danger', 'Some error occured')
                console.log(err);
            })
        })
    };

    return (
        <div style={{ position: "relative", width: "100%" }}>
            <NavHeading heading="FEE SETTINGS" />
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
            {/*<SelectDDL/>*/}
            <div style={{ position: "absolute", zIndex: 2, width: "100%" }}>
                <Tabs style={{ position: "relative" }} value={currentTab} onChange={(val) => setCurrentTab(val)}>
                    {
                        (currentTab == 'tab1' || currentTab == 'tab2') &&
                        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "absolute", right: "18px", top: "12px" }}>
                            {
                                ((currentTab == 'tab1' && header_arr.length == 0 && session_options?.length > 1)) &&
                                <span onClick={p_session_import} className="hover:underline" style={{ fontWeight: "600", cursor: "pointer", marginRight: "30px", color: "rgb(99 102 241/var(--tw-bg-opacity))" }}>
                                    Import data from previous session
                                </span>
                            }
                            <div style={{
                                backgroundColor: "rgb(99 102 241/var(--tw-bg-opacity))",
                                height: "12px", width: "12px", borderRadius: "50%"
                            }}></div>
                            &nbsp;
                            <span style={{ fontWeight: "600" }}>Extra Fee</span>
                        </div>
                    }
                    <TabList>
                        <TabNav value="tab1">Fee Head</TabNav>
                        <TabNav value="tab2">Fee Profile</TabNav>
                        <TabNav value="tab3">Fee Installment</TabNav>
                        <TabNav value="tab4">Add Fine</TabNav>
                        <TabNav value="tab5">Others</TabNav>

                    </TabList>
                    <div className="p-0" >
                        <TabContent value="tab1">
                            <FeeHead header_arr={header_arr} setheader_arr={setheader_arr} get_headers={get_headers} />
                        </TabContent>
                        <TabContent value="tab2">
                            <Fee_Profile stored_arr={stored_arr} profile_arr={profile_arr} profile_clone_arr={profile_clone_arr} setprofile_clone_arr={setprofile_clone_arr} setprofile_arr={setprofile_arr} get_fee_profile={get_fee_profile} />
                        </TabContent>
                        <TabContent value="tab3">
                            <Fee_Installments stored_arr={stored_arr} installment_arr={installment_arr} setinstallment_arr={setinstallment_arr} get_fee_installments={get_fee_installments} />
                        </TabContent>
                        <TabContent value="tab4">
                            <Add_fine
                                lateFine={lateFine}
                                setLateFine={setLateFine}
                                otherFines={otherFines}
                                setOtherFines={setOtherFines}
                            />
                        </TabContent>
                        <TabContent value="tab5">
                            <FeeSettings data={other_fee_data} />
                        </TabContent>
                    </div>
                </Tabs>
            </div>
        </div >
    )
}

export default Fee_Settings;

