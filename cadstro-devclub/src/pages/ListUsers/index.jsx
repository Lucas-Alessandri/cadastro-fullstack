import Button from '../../components/Button'
import TopBackground from '../../components/BackgroundTop'
import { Container, UsersContainer, UsersCard, UserImage, TextContent, TrashIcon } from './styles'
import { data, useNavigate } from 'react-router-dom'
import api from '../../services/api'
import { useEffect, useState } from 'react'
import Title from '../../components/Title'
import Trash from '../../assets/trash.svg'

function ListUsers() {
    const navigate = useNavigate()
    const [clients, setClients] = useState([])

    useEffect(() => {
        async function getUsers() {
            const { data } = await api.get('/cadastro')
            console.log(data)

            setClients(data)
        }
        getUsers()
    }, [])

    async function deleteUsers(id){
        await api.delete(`/cadastro/${id}`)

        const updatedUsers = clients.filter( user => user.id !== id)
        setClients(updatedUsers)
    }


    return (
        <Container>
            <TopBackground></TopBackground>
            <Title>Usuários</Title>
            <UsersContainer>
                {clients.map(user => (
                    <UsersCard  key={user.id}>
                        <UserImage src={user.img} alt="user-img" />
                        <TextContent>
                            <h2>{user.name}</h2>
                            <p>{user.age}</p>
                            <p>{user.email}</p>
                        </TextContent>
                        <TrashIcon src={Trash} onClick={() => deleteUsers(user.id)} alt='trash-icon'/>
                    </UsersCard>
                ))}
            </UsersContainer>
            <Button onClick={() => navigate('/cadastro')}>Voltar</Button>
        </Container>
    )
}

export default ListUsers