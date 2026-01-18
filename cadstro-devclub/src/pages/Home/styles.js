import styled from "styled-components";


export const Container = styled.div`
width: 100vw;
height: 100vh;
background-color: #171e36;
display: flex;
justify-content: center;
align-items: center;
flex-direction: column  ;
`

export const Wrapping = styled.form`
margin-top: 50px;
max-width: 500px;
height: auto;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;


div{
    display: flex;
    flex-direction: row;
    gap: 15px;
    margin-top: 40px;
}

label{
    color: #fff;
    font-size: 12px;

}

input{
    border: none;
    border-radius: 8px;
    outline: none;
    padding: 12px 20px ;
    height: 34px;
}
`
export const ThirdInput = styled.input`
width: 390px;
border: none;
border-radius: 4px;
outline: none;
padding: 12px 20px ;
height: 28px;
`