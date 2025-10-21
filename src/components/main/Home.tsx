import styled from "styled-components";
import profileImage from "../../assets/profile.jpeg";

export default function Home(){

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
    const StyledH2 = styled.h2`
        font-family: Arial, Inter, Serif, sans-serif;
        margin: 25px auto;
        @media screen and (max-width: 800px) {
            text-align: center;
        }
    `
    const StyledMain = styled.main`
        width: 100%;
        background-color: #efefef;
        height: 100%;

        @media screen and (max-width: 800px) {
            width: 100%;
            padding-left: 0;
        }
    `

    return(
                <StyledMain>
                    <title>Home | Resume</title>
                    <ImageContent>
                        <StyledH2>Home</StyledH2>
                        <ImageParagraph>
                            <img src={profileImage} alt="Mike's Profile Picture"/>
                            <ImageContentP>My name is Mike Greene, and I am a Senior at Boston University Studying Computer Science.
                                I am currently learning mobile and web app development and am excited to learn more about the web in CS391</ImageContentP>
                        </ImageParagraph>
                        <ImageParagraphP>Welcome to my resume website. Take a look around and explore! I have experience education, achievements, certifications, and projects on the website</ImageParagraphP>
                    </ImageContent>
                </StyledMain>
    )
}