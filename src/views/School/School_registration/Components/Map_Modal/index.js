
import React, { useEffect, useState } from 'react'
import { Avatar, Button, Dialog } from 'components/ui'
import mapImg from '../../../assets/map.png'
import Map_Body from './Map'

const Map_Modal = (props) => {
    const { values, field, form } = props;
    const [address, setaddress] = useState('')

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

    const get_location_name = (lat, long) => {
        fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${long}&key=AIzaSyAbwv5P-iff_vVB7TpstiQ1RI1kvktza48`)
            .then(response => response.json())
            .then(data => {
                console.log(data);
                if (data.results && data.results.length > 0) {
                    const locationName = data.results[0].formatted_address;
                    setaddress(locationName);
                    // console.log(locationName);
                } else {
                    console.log('Unable to retrieve location information.');
                }
            })
            .catch(error => {
                console.log('Error occurred while fetching location information:', error);
            });
    }

    useEffect(() => {
        if ((values?.lat > 0) && (values?.step == 0)) {
            get_location_name(values?.lat, values?.long);
        }
    }, [values?.lat, values?.step])

    return (
        <div>
            {/* <Button type='button' variant="solid" onClick={() => {openDialog()}}>
                Open Dialog
            </Button>
           */}
            <div className='flex items-center relative'>
                <Avatar
                    className="cursor-pointer"
                    size={30}
                    src={mapImg}
                    onClick={() => {
                        openDialog()
                    }}>
                </Avatar>
                {values.lat ?
                    <span style={{ marginLeft: "6px", fontSize: "13px" }}>
                        {address}
                    </span> : ''
                }
            </div>
            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
                width={1100}
            >
                <div className="grid grid-cols-2 ">
                    <div className='col-start-1 col-span-8 '>
                        <h5 className="mb-4">Google Map</h5>

                        {/* <Map_1/> */}
                        <Map_Body values={values} field={field} form={form} get_location_name={get_location_name} />

                        <div className="text-right mt-6">
                            <Button
                                className="ltr:mr-2 rtl:ml-2"
                                variant="plain"
                                onClick={onDialogClose}
                            >
                                Cancel
                            </Button>
                            <Button variant="solid" onClick={onDialogOk}>
                                Okay
                            </Button>
                        </div>
                    </div>
                </div>
            </Dialog>


        </div>
    )
}

export default Map_Modal

