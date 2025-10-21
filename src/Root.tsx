import Header from "./Header";
import Nav from "./Nav";
import Footer from "./Footer.tsx";
import {Route, Routes} from "react-router";
import Home from "./components/main/Home.tsx"
import Education from "./components/main/Education.tsx";
import References from "./components/main/References.tsx";
import Achievements from "./components/main/Achievements.tsx";
import Certifications from "./components/main/Certifications.tsx";
import Experiences from "./components/main/Experiences.tsx";
import styled from "styled-components";
import Projects from "./components/main/Projects.tsx";

const StyledContainer = styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;
    height: 90vh;

    @media screen and (max-width: 800px) {
        flex-direction: column;
    }
`
export default function Root(){
    return(
        <>
            <Header/>
            <StyledContainer>
                <Nav/>
                <Routes>
                    <Route path ={`/`} element={<Home/>}/>
                    <Route path ={`/education`} element={<Education/>}/>
                    <Route path ={`/experiences`} element={<Experiences/>}/>
                    <Route path ={`/certifications`} element={<Certifications/>}/>
                    <Route path ={`/references`} element={<References/>}/>
                    <Route path ={`/achievements`} element={<Achievements/>}/>
                    <Route path ={`/projects`} element={<Projects/>}/>
                </Routes>
            </StyledContainer>
            <Footer/>
        </>

)
}
