import styled from "styled-components";

export default function Experiences(){
    const StyledMain = styled.main`
        width: 100%;
        background-color: #efefef;
        height: 100%;
    `
    const StyledH2 = styled.h2`
        font-family: Arial, Inter, Serif, sans-serif;
        width: 75%;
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
    const StyledTextDate = styled.span`
        padding-left: 1%;
        color: #16697A;
        font-weight: normal;
        font-size: calc(2px + 1vw);
        justify-content: left;
    `

    return(
        <StyledMain>
            <title>Experiences | Resume</title>
            <StyledH2>Experience</StyledH2>
            <StyledMainSection>
                <StyledH3>Software Engineer Intern at Inflectra Corporation <StyledTextDate>May 2025 - August 2025</StyledTextDate></StyledH3>
                <StyledP>Worked on Agile development team attending daily scrums and other weekly meetings</StyledP>
                <StyledP>Developed an extension to a company product using their software development kit</StyledP>
                <StyledP>Developed a cross-platform backup and migration desktop application using the Electron JavaScript
                    framework</StyledP>
            </StyledMainSection>

            <StyledMainSection>
                <StyledP>Worked with Harvard University, Boston University, and NASA’s Goddard Earth Sciences Division,
                    creating data aggregation code tutorials</StyledP>
                <StyledP>Created a tool in the programming language R that aggregates NASA geospatial data, computing daily
                    summary maximum, minimum, and mean temperature values</StyledP>
            </StyledMainSection>

            <StyledMainSection>
                <StyledH3>Summer Intern at National Institutes of Health <StyledTextDate>June 2023 - August 2023</StyledTextDate></StyledH3>
                <StyledP>Collected information on buildings leased by NIAID in preparation for a white paper report on future
                    spacing options for lab and office space</StyledP>
                <StyledP>Helped catalog and database work, records, and books of Dr. Anthony Fauci for transmittal to the
                    National Archives and other institutions</StyledP>
            </StyledMainSection>
        </StyledMain>
    )
}