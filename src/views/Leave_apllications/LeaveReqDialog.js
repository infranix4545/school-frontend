
import { Button, Dialog, Input, Tooltip } from 'components/ui'
import { useEffect, useRef, useState } from 'react'
import { ImCheckmark } from 'react-icons/im'
import { MdCancel } from 'react-icons/md'
// import { MouseEvent } from 'react'

const LeaveReqDialog = ({ title }) => {
    const [dialogIsOpen, setIsOpen] = useState(false)
    const ref = useRef(null)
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
    useEffect(() => {
        if (dialogIsOpen) {
            ref?.current?.focus()
        }
    }, [dialogIsOpen])

    return (
        <div>
            <div className='flex ' onClick={() => { openDialog() }}> {!title ? <Tooltip title={"Reject"}>
                <span
                    className={` cursor-pointer hover:text-red-500`}

                >
                    <MdCancel className='text-lg' />
                </span>


            </Tooltip> : <Tooltip title={"Approve"}>
                <span
                    className={`mr-1 cursor-pointer hover:text-green-500 border p-[1px]`}

                >

                    <ImCheckmark className='text-lg' />
                </span>
            </Tooltip>}</div>
            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
            >
                {title ? <div>
                    <div className='flex'>
                        <h5 className="mb-4">Atul Yadav</h5> <span></span>
                        <span className='text-[#FF9900]'> (Approve)</span>
                    </div>

                    <div className='mb-2'>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis laborum harum aspernatur optio. Molestiae vitae esse corporis quod, ipsa iusto, ducimus maxime, quisquam adipisci quos at distinctio nisi recusandae? Odit!</p>
                    </div>
                    <div className='flex flex-col '>
                        <div className='inline-block'>
                            <span className='text-[#2e2b2b] font-semibold'>Request:</span>
                            <span> {"stomach pain"}</span>
                        </div>
                        <div className='inline-block'>
                            <span className='text-[#2e2b2b] font-semibold'>Duration:</span>
                            <span> {"2days"}</span>
                        </div>
                        <div className='inline-block'>
                            <span className='text-[#2e2b2b] font-semibold'>Date:</span>
                            <span> {"12-SEP-23"}</span>
                        </div>
                        <div className='inline-block'>
                            <span className='text-[#2e2b2b] font-semibold'>Status:</span>
                            <span> {"Approve"}</span>
                        </div>
                    </div>
                </div> : <div>
                    <div className='flex'>
                        <h5 className="mb-4">Harsh Kumar</h5> <span></span>
                        <span className='text-[#d80707]'> (Reject)</span>
                    </div>
                    <div >
                        <Input
                            className="rounded-none"
                            ref={ref}
                            autoFocus
                            type="text"
                            placeholder='type your remarks ...' />
                    </div>
                </div>
                }
                <div className="text-right mt-6">
                    <Button
                        size={"sm"}
                        className="ltr:mr-2 rtl:ml-2"
                        variant="plain"
                        onClick={onDialogClose}
                    >
                        Cancel
                    </Button>
                    <Button variant="solid" onClick={onDialogOk} size={"sm"}>
                        Save
                    </Button>
                </div>
            </Dialog>
        </div>
    )
}

export default LeaveReqDialog

