import styled from "styled-components";

export default function References(){

    const StyledTable = styled.table`
        width: 75%;
        border-collapse: collapse;
    `
    const StyledTableHeader = styled.th`
        border: 1px solid #489FB5;
        padding: 1%;
    `
    const StyledTableData = styled.td`
        border: 1px solid #489FB5;
        padding: 1%;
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
    `

    const StyledMain = styled.main`
        width: 100%;
        background-color: #efefef;
        height: 100%;
    `

    const StyledH2 = styled.h2`
        font-family: Arial, Inter, Serif, sans-serif;
        @media screen and (max-width: 800px) {
            text-align: center;
        }
    `


    return (
        <StyledMain>
            <title>References | Resume</title>
            <StyledMainSection>
            <StyledH2>References</StyledH2>
                <StyledH3>Professional</StyledH3>
                <StyledTable>
                    <tr>
                        <StyledTableHeader>Name</StyledTableHeader>
                        <StyledTableHeader>Position</StyledTableHeader>
                        <StyledTableHeader>Contact</StyledTableHeader>
                    </tr>
                    <tr>
                        <StyledTableData>John Smith</StyledTableData>
                        <StyledTableData>President</StyledTableData>
                        <StyledTableData>301-897-9014</StyledTableData>
                    </tr>
                    <tr>
                        <StyledTableData>Tammi Jo</StyledTableData>
                        <StyledTableData>Software Engineer</StyledTableData>
                        <StyledTableData>206-874-7014</StyledTableData>
                    </tr>
                </StyledTable>

                <StyledH3>Personal</StyledH3>
                <StyledTable>
                    <tr>
                        <StyledTableHeader>Name</StyledTableHeader>
                        <StyledTableHeader>Relation</StyledTableHeader>
                        <StyledTableHeader>Contact</StyledTableHeader>
                    </tr>
                    <tr>
                        <StyledTableData>Jeff Greene</StyledTableData>
                        <StyledTableData>Dad</StyledTableData>
                        <StyledTableData>301-897-7914</StyledTableData>
                    </tr>
                    <tr>
                        <StyledTableData>Aaron Greene</StyledTableData>
                        <StyledTableData>Brother</StyledTableData>
                        <StyledTableData>301-783-2013</StyledTableData>
                    </tr>
                    <tr>
                        <StyledTableData>Adam Greene</StyledTableData>
                        <StyledTableData>Brother</StyledTableData>
                        <StyledTableData>301-928-9970</StyledTableData>
                    </tr>
                </StyledTable>
            </StyledMainSection>
        </StyledMain>
    )
}