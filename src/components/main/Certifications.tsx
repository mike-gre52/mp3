import styled from "styled-components";

import certificateImage from "../../assets/security+.png";

export default function Certifications(){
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
            <title>Certifications | Resume</title>
            <StyledH2>Certifications</StyledH2>
            <ImageContent>
                <ImageParagraph>
                    <img src={certificateImage} alt="Picture of Security + certificate"/>
                    <ImageContentP>Currently, I do not have any computer science related certificates. However, I am currently
                        looking to get the Comptia Security+ certificate. This is a cyber-security related certificate
                        that can help individuals break into the security industry.</ImageContentP>
                </ImageParagraph>
                <ImageParagraphP>Certificates are a great way to add knowledge and show to recruiters you have a wide set of skills.
                    There all kinds and many can be done entirely online.</ImageParagraphP>
            </ImageContent>
        </StyledMain>
    )
}

