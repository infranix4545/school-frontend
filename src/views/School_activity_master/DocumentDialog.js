
import { Button, Dialog } from 'components/ui'
import { useState } from 'react'
import { HiXCircle } from 'react-icons/hi'


const DocumentDialog = ({title}) => {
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
        <div>
            <p  onClick={() => openDialog()}>
               {title}
            </p>
            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
            >
                <h5 className="mb-4">Selected File</h5>
                <p>
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nisi soluta incidunt laborum aperiam iure neque error nesciunt expedita architecto rem repellendus consectetur quod natus, rerum dicta possimus id voluptas inventore modi ducimus quis sint! Laudantium debitis assumenda fuga nulla dolores qui alias iusto minus exercitationem. 
                     {/* <div className="selected-videos flex flex-wrap mx-auto w-[500px] ">
                       {console.log(file_list)}
                      {file_list.length > 0 &&
                        file_list.map((files_1, index) => (
                          <div key={index} className="flex  m-2 py-2">
                            <div className="flex" style={{ fontSize: "20px" }}>
                              {files_1.name}
                              <HiXCircle
                                className="text-red-700 cursor-pointer "
                                onClick={() => handleDeletedFiles(index)}
                              />
                            </div>
                          </div>
                        ))}
                    </div> */}
                </p>




                {/* <div className="text-right mt-6">
                    <Button
                        className="ltr:mr-2 rtl:ml-2"
                        variant="plain"
                        size={"sm"}
                        onClick={onDialogClose}
                    >
                        Cancel
                    </Button>
                    <Button variant="solid" size={"sm"} onClick={onDialogOk}>
                        Okay
                    </Button>
                </div> */}
            </Dialog>
        </div>
    )
}

export default DocumentDialog

