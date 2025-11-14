import React from 'react'
import Chaptermaster from './chaptermaster'
import NavHeading from 'utilities/NavHeading'
import AddSubjectTable from './AddSubjectTable'

const Index = () => {
    return (
        <>
            <NavHeading heading="Manage Subjects" />
            {/* <Chaptermaster /> */}
            <AddSubjectTable/>
        </>
    )
}

export default Index
