import { Button, Table } from 'components/ui';
import { check_permission, DELETE, EDIT, getPermissionsByPath } from 'constants/app.constant';
import React from 'react'
import { HiPencilAlt, HiTrash } from 'react-icons/hi';
import { useLocation } from 'react-router-dom';
import { delete_notification_template_api } from 'services/SchoolService';
import Openconfirm_dialog from 'utilities/Confirm_Dialog';
const { Tr, Th, Td, THead, TBody } = Table

const Template_list = ({ prop_data }) => {

    const { state_data, upd_state_data } = prop_data;
    const { template_arr } = state_data;

    const delete_item = (item) => {
        delete_notification_template_api({ id: item.id }).then((res) => {
            const new_arr = template_arr.filter((el) => {
                return el.id != item.id
            });
            upd_state_data({ template_arr: new_arr });
        }).catch((err) => {
            console.log(err);
        });
    };
    const { pathname } = useLocation();
    const permissions = getPermissionsByPath(pathname);
    return (
        <div>
            <Table compact>
                <THead>
                    <Tr>
                        <Th>id</Th>
                        <Th>Title</Th>
                        <Th>User Type</Th>
                        {(check_permission(permissions, EDIT) || check_permission(permissions, DELETE)) && <Th>Action</Th>}

                    </Tr>
                </THead>
                <TBody>
                    {
                        template_arr.length > 0 &&
                        template_arr.map((item, index) => {
                            return (
                                <Tr className="border bg-white">
                                    <Td>{index + 1}</Td>
                                    <Td>{item.title}</Td>
                                    <Td>{item.to_whom == 1 ? 'Student' : 'Staff'}</Td>
                                    <Td style={{ margin: '0px', padding: '0px' }}>
                                        {check_permission(permissions, EDIT) && <Button
                                            className="mb-1 border-0 mx-1 "
                                            style={{ width: '25px', height: '25px', color: '#a2a2a2' }}
                                            icon={<HiPencilAlt
                                                onClick={() => {
                                                    console.log(item);
                                                    // setupdate_data(item)
                                                    upd_state_data({
                                                        id: item.id,
                                                        to_whom: item.to_whom,
                                                        title: item.title
                                                    });
                                                }
                                                }
                                            />}
                                        />}
                                        {check_permission(permissions, DELETE) && <Button
                                            className="mb-1 border-0 mx-1"
                                            style={{ width: '25px', height: '25px', color: '#a2a2a2' }}
                                            onClick={() => {
                                                Openconfirm_dialog('Delete', 'Do you want to delete this template?', () => {
                                                    delete_item(item);
                                                })
                                            }}
                                            icon={<HiTrash />}
                                        />}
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

export default Template_list