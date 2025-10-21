import {Link} from "react-router";
import styled from "styled-components";

// Source for Media within styled component: "https://stackoverflow.com/questions/57564758/how-to-use-media-queries-inside-a-react-styled-components-keyframe"
const StyledNav = styled.nav`
    background-color: #489fb5;
    width: 30%;
    display: flex;
    justify-content: center;

    @media screen and (max-width: 800px) {
        width: 100%;
    }
`
const StyledUl = styled.ul`
    padding-left: 0;
    list-style: none;
    width: 75%;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-content: center;
    margin-top: 3%;

    @media screen and (max-width: 800px) {
        flex-direction: row;
    }
`

const StyledLi = styled.li`
    display: block;
    padding: 4%;
    width: 100%;
    background-color: #16697A;
    margin-bottom: 3%;
    border-radius: 10px;

    @media screen and (max-width: 800px) {
        padding: 1%;
        margin: 0 1% 3%;
        width: 100%;
        background-color: #16697A;
        border-radius: 10px;
    }
`

// Source to use styled component like this: https://stackoverflow.com/questions/59288849/styling-a-router-link-with-styled-components
const StyledLink = styled(Link)`
    text-decoration: none;
    font-size: calc(2px + 1.25vw);
    font-family: Arial, Inter, Serif, sans-serif;
    font-weight: bold;
    color: #EDE7E3;
`

export default function Nav(){
    return(
        <StyledNav>
            <StyledUl>
                <StyledLi><StyledLink to={`/`}>Home</StyledLink></StyledLi>
                <StyledLi><StyledLink to={`/education`}>Education</StyledLink></StyledLi>
                <StyledLi><StyledLink to={`/experiences`}>Experiences</StyledLink></StyledLi>
                <StyledLi><StyledLink to={`/certifications`}>Certifications</StyledLink></StyledLi>
                <StyledLi><StyledLink to={`/references`}>References</StyledLink></StyledLi>
                <StyledLi><StyledLink to={`/achievements`}>Achievements</StyledLink></StyledLi>
                <StyledLi><StyledLink to={`/projects`}>Projects</StyledLink></StyledLi>
            </StyledUl>
        </StyledNav>
    )

}

