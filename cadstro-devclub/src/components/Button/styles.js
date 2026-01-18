import styled from "styled-components";

export const Button = styled.button`
padding: 16px 32px;
width: fit-content;
border: ${(props) => props.theme === 'primary' ? 'none' : '1px solid #fff;'};
border-radius: 50px;
margin: 15px;
color: #fff;
background: ${(props) => props.theme === 'primary' ? 'linear-gradient(180deg, #FE7E5D 0%, #FF6378 100%);' : 'transparent'};
cursor: pointer;
transition: 0.3s all ease;

&:hover{
    opacity: ${(props) => props.theme === 'primary' ? '0.8' : 'none'};
    background-color: ${(props) => props.theme === 'primary' ? 'none' : '#fff'};
    color: ${(props) => props.theme === 'primary' ? '#fff' : '#171e36'};
}

&:active {
    opacity: 0.5;
    color: ${(props) => props.theme === 'primary' ? '#fff' : '#006effff'};
  }
`