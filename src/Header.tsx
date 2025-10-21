import styled from "styled-components";

export default function Header() {

    const StyledHeader = styled.header`
        background-color: #16697a;
        color: #ede7e3;
        padding: 1% 0;
        text-align: center;
    `
    const StyledHeaderTitle = styled.h1`
        font-family: Arial, Inter, Serif, sans-serif;
    `
    const StyledHeaderSubtitle = styled.p`
        font-family: Arial, Inter, Serif, sans-serif;
    `



    return (
        <StyledHeader>
            <StyledHeaderTitle>Mike's Resume</StyledHeaderTitle>
            <StyledHeaderSubtitle>A website showcasing Mike's work and accomplishments</StyledHeaderSubtitle>
        </StyledHeader>
)
}