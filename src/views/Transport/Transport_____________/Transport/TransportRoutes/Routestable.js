import { Card, Table } from 'components/ui'
import React from 'react'
const { Tr, Th, Td, THead, TBody } = Table
const Routestable = () => {
    return (
        <Card bodyClass="p-0 m-0 " className="  w-full rounded-none border-1  mt-8">

            <Table compact>
                <THead>
                    <Tr>
                        <Th>vehicle No</Th>
                        <Th>PickUp</Th>
                        <Th>OneWay Charge</Th>
                        <Th>RoundTrip Charge</Th>
                    </Tr>
                </THead>
                <TBody>
                    <Tr>
                        <Td>up32 fh 2351</Td>
                        <Td>khurram nagar</Td>
                        <Td>200</Td>
                        <Td>100</Td>
                    </Tr>
                    <Tr>
                        <Td>up32 fh 2351</Td>
                        <Td>khurram nagar</Td>
                        <Td>200</Td>
                        <Td>100</Td>
                    </Tr>
                    <Tr>
                        <Td>up32 fh 2351</Td>
                        <Td>khurram nagar</Td>
                        <Td>200</Td>
                        <Td>100</Td>
                    </Tr>
                </TBody>
            </Table>

        </Card >
    )
}

export default Routestable