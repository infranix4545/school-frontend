import { Button, Dialog } from 'components/ui';
import React, { useState } from 'react'
import { Trans } from 'react-i18next';

const PDF_filter = (props) => {
    const { func, subNav } = props;

    const [dialogIsOpen, setdialogIsOpen] = useState(false);
    const onDialogClose = () => {
        setdialogIsOpen(false);
    }

    const openDialog = () => {
        setdialogIsOpen(true);
    }

    return (
        <>
            <span
                onClick={subNav?.filter_modal == 'yes' ? openDialog : func}
                className="h-full w-full flex items-center"
                style={{ borderRadius: "5px", fontSize: "13px", fontWeight: "500", paddingLeft: "11px" }}
            >
                <span>
                    <Trans i18nKey={subNav.translateKey} defaults={subNav.title} />
                </span>
            </span>
            {
                dialogIsOpen &&
                <Dialog
                    isOpen={dialogIsOpen}
                    onClose={onDialogClose}
                    onRequestClose={onDialogClose}
                    onToggle={()=>{
                        openDialog();
                    }}
                >
                    {props.children}
                    <div className="text-right mt-6">
                        <Button
                            className="ltr:mr-2 rtl:ml-2"
                            variant="plain"
                            onClick={onDialogClose}
                        >
                            Cancel
                        </Button>
                        <Button variant="solid" onClick={() => {
                            func(onDialogClose);
                        }}>
                            Okay
                        </Button>
                    </div>
                </Dialog>
            }
        </>
    )
}

export default PDF_filter