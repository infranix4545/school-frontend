


import React from 'react'
import { Table } from 'components/ui'

const { Tr, Th, Td, THead, TBody } = Table

const TransportTable = () => {
    return (
        <div>
            <Table compact>
                <THead>
                    <Tr>
                        <Th>Type</Th>
                        <Th>Distance</Th>
                        <Th>Charge</Th>
                    </Tr>
                </THead>
                <TBody>
                    <Tr>
                        <Td>Bus</Td>
                        <Td>Indira Nagar, Lucknow, Uttar Pradesh 226026</Td>
                        <Td>500</Td>
                    </Tr>
                    <Tr>
                        <Td>Rickshaw</Td>
                        <Td>Kurram Nagar, Lucknow, Uttar Pradesh 226010</Td>
                        <Td>300</Td>
                    </Tr>
                    <Tr>
                        <Td>Bus</Td>
                        <Td>Vikas Nagar, Lucknow, Uttar Pradesh 226010</Td>
                        <Td>800</Td>
                    </Tr>
                    <Tr>
                        <Td>Rickshaw</Td>
                        <Td>Tedi puliya, Lucknow, Uttar Pradesh 226015</Td>
                        <Td>100</Td>
                    </Tr>
                </TBody>
            </Table>
        </div>
    )
}

export default TransportTable