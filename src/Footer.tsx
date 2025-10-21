import styled from "styled-components";

export default function Footer(){

    const StyledFooter = styled.footer`
        background-color: #16697a;
        padding: 1% 0;
        text-align: center;
    `
    const StyledP = styled.p`
        color: #ede7e3;
        font-family: Arial, Inter, Serif, sans-serif;
    `
    const StyledAnchor = styled.a`
        color: #82C0CC;
        text-decoration: none;
    `

    return(
        <StyledFooter>
            <StyledP>All Rights Reserved by Michael Greene 2025 <StyledAnchor href="">Credits</StyledAnchor> &#169;</StyledP>
        </StyledFooter>
    )
}

