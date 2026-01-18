import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const app = express()


app.use(express.json())
app.use(cors())

app.get('/cadastro', async (req, res) => {
try {
    const users = await prisma.user.findMany()

    res.status(200).json(users)
} catch(err){
    return res.status(500).json({error:err.message})
}
})


app.post('/cadastro', async (req, res) => {

    const user = await prisma.user.create({
        data: {
            email: req.body.email,
            age: req.body.age,
            name: req.body.name,
            img: req.body.img
        }
    }   )
    console.log(user)

    res.status(201).json(user)

})

app.put('/cadastro/:id', async (req, res) => {
    const user = await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: {
            email: req.body.email,
            age: req.body.age,
            name: req.body.name,
            img: req.body.img

        }
    })
    console.log(user)

    res.status(201).json(user)
})

app.delete('/cadastro/:id', async (req, res) => {
    await prisma.user.delete({
        where: {
            id: req.params.id 
        },
    })
    res.status(200).json({ message: "USUÁRIO DELETADO COM SUCESSO!!!"})
})



app.listen(3000, () => {
    console.log("🚀 Servidor rodando na porta 3000!")
})

// lucas-alessandri
// senha123