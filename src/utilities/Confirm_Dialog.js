const { Notification, toast, Button } = require("components/ui")

export const close_confirm_dialog = (key) => {
    toast.removeAll()
}

function Openconfirm_dialog(title, message, func) {
    const notificationKey = toast.push(
        <Notification title={title} duration={0}>
            <div>
                {message}
            </div>
            <div className="text-right mt-3">
                <Button
                    onClick={() => {
                        if (func) {
                            // alert('df')
                            func();
                        }
                        close_confirm_dialog(notificationKey)
                    }}
                    size="xs"
                    variant="solid"
                    className="mr-2"
                >
                    Confirm
                </Button>
                <Button
                    onClick={() => close_confirm_dialog(notificationKey)}
                    size="xs"
                >
                    Close
                </Button>
            </div>
        </Notification>,
        {
            placement: 'top-center'
        }
    )
}


export default Openconfirm_dialog;