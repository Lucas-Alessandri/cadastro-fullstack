import { useRef } from "react"
import { Container, Wrapping, ThirdInput } from "./styles"
import api from '../../services/api'
import Button from '../../components/Button'
import TopBackground from "../../components/BackgroundTop"
import { useNavigate } from "react-router-dom"
import Title from "../../components/Title"


function Home() {
  const userNameInput = useRef()
  const userAgeInput = useRef()
  const userEmailInput = useRef()
  const userImgInput = useRef()

  const navigate = useNavigate()

  async function registerNewUser() {
    const data = await api.post('/cadastro', {
      name: userNameInput.current.value,
      age: parseInt(userAgeInput.current.value),
      email: userEmailInput.current.value,
      img: userImgInput.current.value
    })
    const alertValidation = setTimeout(() => {
      if (data.status === 201) {
        alert('Usuário cadastrado!!!!')
      } else {
        alert(`Algo deu errado:( 
      erro ${data.status}`)
      }
    }, 1500)

    console.log(data)
  }

  const ButtonText = 'Cadastrar Usuário'


  return ( // Apenas um PAI, pode ser um fragment ( <> </> ) ou elementos padrão do HTML.
    <Container>
      <TopBackground></TopBackground>
      <Wrapping>
        <Title>Cadastrar Usuário</Title>
        <div>
          <label>
            Nome<span style={{ color: '#ff6219', fontWeight: "bold" }}>*</span>
            <br />
            <input type="text" placeholder="Nome do usuário" ref={userNameInput} />
          </label>
          <label>
            Idade<span style={{ color: '#ff6219', fontWeight: "bold" }}>*</span>
            <br />
            <input type="number" placeholder="Idade do usuário" ref={userAgeInput} />
          </label>
        </div>
        <label> <br />
          E-mail<span style={{ color: '#ff6219', fontWeight: "bold" }}>*</span>
          <br />
          <ThirdInput type="email" placeholder="E-mail do usuário" ref={userEmailInput} /> <br />
        </label>
        <label> <br />
          URL<span style={{ color: '#ff6219', fontWeight: "bold" }}>*</span>
          <br />
          <ThirdInput type="url" placeholder="URL da imagem do usuário" ref={userImgInput}/> <br />
        </label>
        

        <Button type="button" onClick={registerNewUser} theme='primary'>Cadastrar Usuário</Button>
        <Button onClick={() => navigate('/usuarios')}>Ver Usuários</Button>
      </Wrapping>
    </Container>
  )
}

export default Home
/*
export default - uma coisa só por pagina - sem chaves {}
export - exportar varias coisas - com chaves {}

*/