import styled from "styled-components";
import {Link} from "react-router";
import {useState} from "react";

export default function Projects(){

    const StyledH2 = styled.h2`
        font-family: Arial, Inter, Serif, sans-serif;
        width: 90%;
        margin: 25px auto;
        @media screen and (max-width: 800px) {
            text-align: center;
        }
    `;
    const StyledMain = styled.main`
        width: 100%;
        background-color: #efefef;
        height: 100%;
    `;
    const StyledMainSection = styled.div`
        width: 90%;
        margin: 25px auto;
    `;
    const StyledH3 = styled.h3`
        border-bottom: 5px solid #16697A;
        padding-bottom: 5px;
        margin-bottom: 10px;
        text-align: left;
        margin-top:2%;
        font-family: Arial, Inter, Serif, sans-serif;
    `;
    const StyledP = styled.p`
            padding: 1% 2%;
        font-family: Arial, Inter, Serif, sans-serif;
    `;

    const StyledLink = styled(Link)`
        text-decoration: none;
        color: #16697A;
    `;

    const StyledLabel = styled.label`
        font-weight: bold;
        color: #16697A;
        display: block;
        padding: 3%;
        border: 2px solid #16697A;
        margin-bottom: 1%;
        border-radius: 10px;
    `;

    const StyledInput = styled.input`
        padding: 1%;
        border-radius: 5px;
        border: none;
    `;

    const StyledButtonsRow = styled.div`
            display: flex;
            flex-direction: row;
    `;

    const StyledButton = styled.button`
        font-weight: bold;
        background-color: #16697A;
        border: none;
        border-radius: 5px;
        color: white;
        padding: 2%;
        margin: 1%;
        font-size: calc(2px + 1.5vw);
    `;

    const PositiveOutput = styled.h2`
        font-family: Arial, Inter, Serif, sans-serif;
        color: #16697A;
    `;

    const NegativeOutput = styled.h2`
        font-family: Arial, Inter, Serif, sans-serif;
        color: red;
    `;

    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [res, setRes] = useState("");

    function computeAdd(){
        setRes(String(Number(num1) + Number(num2)));
    }
    function computeSub(){
        setRes(String(Number(num1) - Number(num2)));
    }
    function computeMul(){
        setRes(String(Number(num1) * Number(num2)));
    }
    function computeDiv(){
        setRes(String(Number(num1) / Number(num2)));
    }
    function computePow(){
        let result = Number(num1);
        for (let i =0; i < Number(num2) - 1; i++) {
            result *= Number(num1)
        }
        setRes(String(result));
    }


    function clearAll(){
        setNum1("");
        setNum2("");
        setRes("");
    }

    return (
        <StyledMain>
            <title>Projects | Resume</title>
            <StyledH2>Projects</StyledH2>
            <StyledMainSection>
                <StyledH3>Github</StyledH3>
                <StyledP><StyledLink to="https://github.com/mike-gre52/">Mike-gre52's Github Profile</StyledLink></StyledP>
            </StyledMainSection>
            <StyledMainSection>
                <StyledH3>Calculator</StyledH3>
                <div className="calculator-content">
                    <StyledLabel htmlFor="one">Number 1: <StyledInput value={num1} onChange={(e) => setNum1(e.target.value)}/></StyledLabel>
                    <StyledLabel htmlFor="two">Number 2: <StyledInput value={num2} onChange={(e) => setNum2(e.target.value)}/></StyledLabel>
                    <StyledButtonsRow>
                        <StyledButton onClick={computeAdd}>+</StyledButton>
                        <StyledButton onClick={computeSub}>-</StyledButton>
                        <StyledButton onClick={computeMul}>*</StyledButton>
                        <StyledButton onClick={computeDiv}>/</StyledButton>
                        <StyledButton onClick={computePow}>^</StyledButton>
                        <StyledButton onClick={clearAll}>AC</StyledButton>
                   </StyledButtonsRow>
                    {Number(res) >= 0 ?<PositiveOutput>{res}</PositiveOutput> :<NegativeOutput>{res}</NegativeOutput>}
                </div>

            </StyledMainSection>
        </StyledMain>
    )
}