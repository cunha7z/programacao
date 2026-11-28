const express = require('express')
const cors = require('cors')
const {Sequelize, DataTypes } = require('sequelize')

const sequelize = new Sequelize('db_livraria', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
})

const Livros = sequelize.define('Livros', {
    titulo: {type:DataTypes.STRING, allowNull: false},
    autor: {type:DataTypes.STRING, allowNull: false},
    numeroDePaginas: {type:DataTypes.DOUBLE, allowNull: false},
    preco: {type:DataTypes.DECIMAL, allowNull: false}
})

const api = express()
api.use(cors())
api.use(express.json())

const port = 6767

// Cadastrar novos livros

api.post('/livros', async (req, res) => {
    try {
        //Bruno
        const {titulo, autor, numeroDePaginas, preco} = req.body

        const novoLivro = await Livros.create({ titulo, autor, numeroDePaginas, preco})

        //RESPOSTA
        res.status(201).json({
            mensagem: 'Livro cadastrado com sucesso!',
            cliente: novoLivro
        })
    } catch (erro) {
        res.status(400).json({mensagem: 'Erro ao cadastar o livro!',})
    }
})

//BUSCAR TODOS OS LIVROS
api.get('/livros', async (req, res) => {
    try {
        const todosOsLivros = await Livros.findAll()
        res.status(200).json(todosOsLivros)
    } catch (erro) {
        res.status(500).json({ mensagem: 'Livro não encontrado'})
    }
})

// INICIANDO SERVIDOR E CONECTANDO AO BANCO DE DADOS

sequelize.sync().then(() => {
    api.listen(port, () => {
        console.log(`Servidor rodando em http://localhost:${port}`)
        console.log('Banco de dados conectado.')
    })
}).catch(erro => {
    console.log('Banco de dados não conectado.')
    console.log('Encontre o erro aqui:', erro)
})