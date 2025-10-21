import styled from "styled-components";

export default function Education(){
    const StyledMain = styled.main`
        width: 100%;
        background-color: #efefef;
        height: 100%;
    `
    const StyledH2 = styled.h2`
        font-family: Arial, Inter, Serif, sans-serif;
        width: 90%;
        margin: 25px auto;
        @media screen and (max-width: 800px) {
            text-align: center;
        }
    `
    const StyledMainSection = styled.div`
        width: 90%;
        margin: 25px auto;
    `

    const StyledH3 = styled.h3`
        border-bottom: 5px solid #16697A;
        padding-bottom: 5px;
        margin-bottom: 10px;
        text-align: left;
        margin-top:2%;
        font-family: Arial, Inter, Serif, sans-serif;
    `
    const StyledP = styled.p`
        padding: 1% 2%;
        font-family: Arial, Inter, Serif, sans-serif;
    `
    return (
        <StyledMain>
            <title>Education | Resume</title>
            <StyledH2>Education</StyledH2>

            <StyledMainSection>
                <StyledH3>Pursuing M.S. in Computer Science at Boston University MA</StyledH3>
                <StyledP>May 2026</StyledP>
            </StyledMainSection>
            <StyledMainSection>
                <StyledH3>High School Diploma from Northfield Mount Hermon School </StyledH3>
                <StyledP>May 2021</StyledP>
            </StyledMainSection>
            <StyledMainSection>
                <StyledH3>Middle School at North Bethesda Middle School</StyledH3>
                <StyledP>2013-2016</StyledP>
            </StyledMainSection>
            <StyledMainSection>
                <StyledH3>Elementary School at Kensington Parkwood Elementary School</StyledH3>
                <StyledP>2008-2013</StyledP>
            </StyledMainSection>
        </StyledMain>
    )
}