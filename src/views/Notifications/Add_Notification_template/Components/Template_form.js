import { Button, FormContainer, FormItem, Input, Select } from 'components/ui'
import React from 'react'
import { create_notification_template_api, update_notification_template_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';

const Template_form = ({ prop_data }) => {

    const { state_data, upd_state_data } = prop_data;
    const { title, to_whom, id, template_arr } = state_data;

    const user_type_options = [
        {
            label: 'Student',
            value: 1
        },
        {
            label: 'Staff',
            value: 2
        }
    ];

    const create_template = () => {
        create_notification_template_api({ title, to_whom }).then((res) => {
            if (res.data.status == 1) {
                OpenNotification('success', 'Template created successfully!');
                const new_arr = [res.data.result, ...template_arr];
                upd_state_data({ template_arr: new_arr, title: '', to_whom: '' });
            }
        }).catch((err) => {
            console.log(err);
            OpenNotification('success', 'Template created successfully!')
        })
    }

    const update_template = () => {
        update_notification_template_api({ title, to_whom, id }).then((res) => {
            if (res.data.status == 1) {
                OpenNotification('success', 'Template updated successfully!');
                const new_arr = template_arr.map((el) => {
                    if (el.id == id) {
                        return {
                            ...el,
                            title,
                            to_whom
                        }
                    }
                    else {
                        return el
                    }
                });
                upd_state_data({ template_arr: new_arr, title: '', to_whom: '', id: '' });
            }
        }).catch((err) => {
            console.log(err);
            OpenNotification('success', 'Template updated successfully!')
        })
    }

    const submit_values = () => {
        if (title) {
            if (id > 0) {
                update_template();
            }
            else {
                create_template();
            }
        }
        else {
            OpenNotification('danger', 'Enter title!');
        }
    };

    const reset_values = () => {
        upd_state_data({
            title: '',
            to_whom: 1,
            id: 0
        })
    };

    return (
        <div className='w-full px-3 py-3 bg-white border rounded'>
            <FormContainer>
                <FormItem label="Title">
                    <Input size="sm" placeholder="title.." value={title} onChange={(e) => {
                        upd_state_data({
                            title: e.target.value
                        });
                    }} />
                </FormItem>
                <FormItem label="User type">
                    <Select size="sm" placeholder="select user.."
                        options={user_type_options}
                        value={to_whom ? user_type_options[to_whom - 1] : ""}
                        onChange={(e) => {
                            upd_state_data({ to_whom: e.value });
                        }}
                    />
                </FormItem>
            </FormContainer>
            <div className='flex w-full justify-end gap-3'>
                {id > 0 && <Button size="sm" variant={'solid'} onClick={reset_values} color="red-600" >{'Reset'}</Button>}
                <Button size="sm" variant={'solid'} onClick={submit_values}>{id > 0 ? 'Update' : 'Save'}</Button>
            </div>
        </div>
    )
}

export default Template_form