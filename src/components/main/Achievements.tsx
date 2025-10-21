import styled from "styled-components";
import achievements from "../../assets/gold-medal.jpg";


export default function Achievements(){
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
    const ImageContent = styled.div`
        width: 90%;
        padding: 1% 2%;
        text-align: left;
        margin: 0 auto;
    `
    const ImageParagraph = styled.div`
        display: flex;
        flex-direction: row;
    `
    const ImageContentP = styled.p`
        padding-left: 2%;
        font-family: Arial, Inter, Serif, sans-serif;
    `
    const ImageParagraphP = styled.p`
        text-align: left;
        margin-top: 5%;
        font-family: Arial, Inter, Serif, sans-serif;
    `

    return (
        <StyledMain>
            <title>Achievements | Resume</title>
            <StyledH2>Achievements</StyledH2>
            <ImageContent>
                <ImageParagraph>
                    <img src={achievements} alt="Picture of a Gold Medal"/>
                    <ImageContentP>Currently, I do not have any computer science related certificates. However, I am currently
                        looking to get the Comptia Security+ certificate. This is a cyber-security related certificate
                        that can help individuals break into the security industry.</ImageContentP>
                </ImageParagraph>
                <ImageParagraphP>Building a resume website like this can be a great way to practice web development skills and a good
                    way to show them off too!</ImageParagraphP>
            </ImageContent>
        </StyledMain>
    )
}