import { useMediaQuery } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import useResponsive from 'utils/hooks/useResponsive';

const NavHeading = (props) => {
    const { heading } = props;
    const matches_545 = useMediaQuery('(min-width:545px)');
    const matches_850 = useMediaQuery('(min-width:850px)');

    const sideNavCollapse = useSelector((state) => state.theme.layout.sideNavCollapse);

    // console.log(sideNavCollapse);

    const { larger } = useResponsive()
    const side_nav_left_pos = sideNavCollapse ? '1%' : '5%';
    const matches_850_left_pos = sideNavCollapse ? '1%' : '5%';
    const matches_left_pos = matches_850 ? side_nav_left_pos : '-10%';
    const left_pos = larger.lg ? matches_left_pos : '70px'
    const uiMatches = useMediaQuery("(min-width:1152px)");




    return (
        <p style={{
            marginTop: "",
            marginBottom: "",
            // fontSize: '23px',

            fontSize: uiMatches ? '23px' : '22px',
            fontSize: uiMatches ? '23px' : '22px',
            fontWeight: 'bold',
            position: 'fixed',
            left: left_pos,
            top: '16px',
            transform: larger.lg ? 'translate(calc(50vw - 50%))' : '',
            zIndex: "20"
        }}>
            {matches_545 ? heading : ""}
        </p>
    )
    {/*<p style={{ marginTop: matches ? "" : "-15px", marginBottom: matches ? "" : "5px", fontSize: matches ? '23px' : "22px", fontWeight: 'bold', position: matches ? 'fixed' : "", left: matches ? '5%' : "", top: matches ? '16px' : "", transform: matches ? 'translate(calc(50vw - 50%))' : "", zIndex: matches ? "20" : "" }}>
        {heading}
</p>*/}
}

export default NavHeading