import styled from "styled-components";

export const Container = styled.div`
  width: 100vw;
  height: 100vh;
  background-color: #171e36;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;

@media (max-width: 670px) {
    width: 100%;
    height: 100%;
    
  }
`;
export const UsersContainer = styled.div`
  margin: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: 670px) {
    grid-template-columns: 1fr;
    
  }
`;
export const UsersCard = styled.div`
  background-color: #252D48;
  padding: 16px;
  border-radius: 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  max-width: 400px;
  cursor: pointer;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.12);
  transition: 0.5s;

  &:hover{
    transform: translateY(-10px);
    box-shadow: 0px 13px 15px -7px rgba(0,0,0,0.75);
-webkit-box-shadow: 0px 13px 15px -7px rgba(0,0,0,0.75);
-moz-box-shadow: 0px 13px 15px -7px rgba(0,0,0,0.75);
}
`;

export const UserImage = styled.img`
 height: 80px;
 width: 80px;
 border-radius: 50px;
`
export const TextContent = styled.div`
width: auto;
max-height: 70px;
text-align: left;
h2{
    color: #fff;
    font-size: 24px;
    margin-bottom: 3px;
    text-transform: capitalize;
}
p{
    color: #fff;
    font-size: 14px;
    font-weight: 200;
}
`
export const TrashIcon = styled.img`
cursor: pointer;
padding-left: 30px;

&:hover{
    opacity: 0.8;
}
&:active{
    opacity: 0.5;
}

`