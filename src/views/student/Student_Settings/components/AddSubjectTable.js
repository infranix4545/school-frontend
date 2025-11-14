


import React from 'react'
import { Table } from 'components/ui'
import { HiX } from 'react-icons/hi'

const { Tr, Th, Td, THead, TBody } = Table

const AddSubjectTable = () => {
    return (
        <div>
            <Table compact>
                <THead>
                    <Tr>
                        <Th>S.no</Th>
                        <Th>Subject</Th>
                        <Th>Fees</Th>
                        <Th></Th>
                    </Tr>
                </THead>
                <TBody>
                    <Tr>
                        <Td>1</Td>
                        <Td>Religion and Religious studies</Td>
                        <Td>2000</Td>
                        <Td><HiX className="cursor-pointer" /></Td>
                    </Tr>
                    <Tr>
                        <Td>2</Td>
                        <Td>Languages and linguistics</Td>
                        <Td>1000</Td>
                        <Td><HiX /></Td>
                    </Tr>
                    <Tr>
                        <Td>3</Td>
                        <Td>Cultural and Ethnic Studies</Td>
                        <Td>5000</Td>
                        <Td><HiX className="cursor-pointer" /></Td>
                    </Tr>
                    <Tr>
                        <Td>4</Td>
                        <Td>Sociology</Td>
                        <Td>2000</Td>
                        <Td><HiX className="cursor-pointer" /></Td>
                    </Tr>
                    <Tr>
                        <Td>5</Td>
                        <Td>Natural Sciences</Td>
                        <Td>1500</Td>
                        <Td><HiX className="cursor-pointer" /></Td>
                    </Tr>
                    <Tr>
                        <Td>6</Td>
                        <Td>Human Physical Performance and Recreation</Td>
                        <Td>4000</Td>
                        <Td><HiX className="cursor-pointer" /></Td>
                    </Tr>
                    <Tr>
                        <Td>7</Td>
                        <Td>Journalism, Media Studies and Communication</Td>
                        <Td>4005</Td>
                        <Td><HiX className="cursor-pointer" /></Td>
                    </Tr>
                    <Tr>
                        <Td>8</Td>
                        <Td>Public Administration</Td>
                        <Td>400</Td>
                        <Td><HiX className="cursor-pointer" /></Td>
                    </Tr>
                    <Tr>
                        <Td>9</Td>
                        <Td>Transportation</Td>
                        <Td>4000</Td>
                        <Td><HiX className="cursor-pointer" /></Td>
                    </Tr>




                </TBody>
            </Table>
        </div>
    )
}

export default AddSubjectTable