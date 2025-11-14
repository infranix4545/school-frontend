import { Button, Dialog, Input, Table } from 'components/ui'
import TBody from 'components/ui/Table/TBody'
import THead from 'components/ui/Table/THead'
import Td from 'components/ui/Table/Td'
import Th from 'components/ui/Table/Th'
import Tr from 'components/ui/Table/Tr'
import { getKeyData, updateKeyData } from 'constants/app.constant'
import React, { useEffect, useState } from 'react'
import { HiOutlineCheck, HiOutlinePencil, HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi'
import { create_houses_api, delete_houses_api, get_houses_api, update_houses_api } from 'services/SchoolService'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import OpenNotification from 'utilities/ToastNotification'

const House_table = () => {

    const [isOpen, setisOpen] = useState(false);

    const openDialog = () => {
        setisOpen(true);
    }

    const closeDialog = () => {
        setisOpen(false);
    };



    const [house_arr, sethouse_arr] = useState([]);
    const [stored_data, setstored_data] = useState([]);
    const hd_data = getKeyData("hd");

    const get_houses = () => {
        if (hd_data && hd_data.length > 0) {
            // ✅ Use cached data
            sethouse_arr([
                ...hd_data,
                { house_name: "" } // append empty item like API version
            ]);
            setstored_data(hd_data);
        } else {
            // ✅ Fetch from API if no cache
            get_houses_api()
                .then((res) => {
                    sethouse_arr([
                        ...res.data,
                        { house_name: "" }
                    ]);
                    setstored_data(res.data);
                    updateKeyData({ hd: res.data }); // cache it
                })
                .catch((err) => {
                    console.log(err);
                    OpenNotification("danger", "Some error occured!");
                });
        }
    };


    useEffect(get_houses, []);

    const create_houses = (house_name) => {
        create_houses_api({
            house_name
        }).then((res) => {
            OpenNotification('success', 'House created successfully!');
            const new_arr = [
                ...stored_data,
                res.data.result
            ]
            sethouse_arr(
                [...new_arr,
                {
                    house_name: ''
                }
                ]);
            setstored_data(new_arr);
        }).catch((err) => {
            OpenNotification('danger', 'Some error occured!')
        })
    };

    const update_houses = (house_name, id) => {
        update_houses_api({
            house_name,
            id
        }).then((res) => {
            OpenNotification('success', 'House updated successfully!');
            const new_arr = house_arr.map((el) => {
                if (el.id == id) {
                    return {
                        house_name,
                        id
                    }
                }
                else {
                    return el
                }
            });
            sethouse_arr(new_arr);
            setstored_data(new_arr);
        }).catch((err) => {
            OpenNotification('danger', 'Some error occured!')
        })
    };

    const delete_houses = (h_id) => {
        delete_houses_api({
            id: h_id
        }).then((res) => {
            OpenNotification('success', 'House deleted successfully!');
            const new_arr = house_arr.filter((el) => {
                return (el.id != h_id);
            });
            sethouse_arr(new_arr);
            setstored_data(new_arr);
        }).catch((err) => {
            OpenNotification('danger', 'Some error occured!')
        })
    };

    return (
        <div className='w-full'>
            <Table>
                <THead>
                    <Tr>
                        <Th>#</Th>
                        <Th>HOUSE NAME</Th>
                        <Th></Th>
                    </Tr>
                </THead>
                <TBody style={{ backgroundColor: "#fff" }}>
                    {
                        house_arr.length > 0 &&
                        house_arr.map((el, index) => {
                            return (
                                <Tr>
                                    <Td>{index + 1}</Td>
                                    <Td>
                                        <Input
                                            value={el.house_name}
                                            onKeyPress={(event) => {
                                                if (event.charCode == 13) {
                                                    if (el.house_name) {
                                                        if (el.id && el.active_change) {
                                                            update_houses(el.house_name, el.id);
                                                        }
                                                        else {
                                                            create_houses(el.house_name);
                                                        }
                                                    }
                                                    else {
                                                        OpenNotification('danger', 'Enter house name!')
                                                    }
                                                }
                                            }}
                                            onChange={(e) => {
                                                const data = house_arr.map((li, ind) => {
                                                    if (ind == index) {
                                                        return {
                                                            ...li,
                                                            house_name: e.target.value,
                                                            active_change: true
                                                        }
                                                    }
                                                    else {
                                                        return {
                                                            ...li,
                                                            active_change: false
                                                        }
                                                    }
                                                });
                                                sethouse_arr(data)
                                            }}
                                        />
                                    </Td>
                                    <Td>
                                        <div className='w-full flex items-center justify-content w-[100px]'>
                                            {
                                                !el.id &&
                                                <HiOutlinePlus
                                                    onClick={() => {
                                                        if (el.house_name) {
                                                            create_houses(el.house_name);
                                                        }
                                                        else {
                                                            OpenNotification('danger', 'Enter house name!')
                                                        }
                                                    }}
                                                    style={{ cursor: "pointer" }}
                                                    size={20} />
                                            }
                                            {
                                                el.id &&
                                                <HiOutlineTrash
                                                    onClick={() => {
                                                        Openconfirm_dialog('Delete!', 'Do you want to delete this house?', () => {
                                                            delete_houses(el.id);
                                                        });
                                                    }}
                                                    style={{ cursor: "pointer" }}
                                                    size={20} />
                                            }
                                            {
                                                el.id && el.active_change &&
                                                <HiOutlineCheck
                                                    onClick={() => {
                                                        if (el.house_name) {
                                                            update_houses(el.house_name, el.id);
                                                        }
                                                        else {
                                                            OpenNotification('danger', 'Enter house name!')
                                                        }
                                                    }}
                                                    style={{ cursor: "pointer" }}
                                                    size={22} />
                                            }
                                        </div>
                                    </Td>
                                </Tr>
                            )
                        })
                    }
                </TBody>
            </Table>
        </div>
    )
}

export default House_table