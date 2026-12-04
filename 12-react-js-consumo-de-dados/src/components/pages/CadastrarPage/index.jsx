import { useState } from 'react'
import './styles.css'

export default function Cadastrar() {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState('')

    async function cadastrarCliente(event) {
        //Evita que a paginas seja recarregada quando mudar os dados.
        event.preventDefault()
        setMensagem('')
        setErro('')

        //O codigo abaixo pode dar erro.
        // O try para tentar
        // O catch é para capturar o erro e mostrar uma mensagem
        // Mais organiza para o usuario
        try {
            await api.post('/usuarios', {nome, email, telefone})
            setNome('')
            setEmail('')
            setTelefone('')
            setMensagem('Usuario cadastrado com sucesso!')
        } catch (error) {
            console.log('Erro ao cadastrar usuario:', error)
            setErro('Nãoi foi possivel cadastrar no momento.')
        }
    }

    //Formulario HTML.
    return (
        <div>
        <h1> Cadastra Clientes</h1>
        <p> Preencha os campos abaixo:</p>
        
        <form onSubmit={cadastrarCliente}>
            <label htmlFor="nome">Nome Completo</label>
            <input
            type="nome"
            id='nome'
            onChange={event=> setNome(event.target.value)}
            placeholder='Ex: Pedro'
            requiredvalue={nome}
        />
            <label htmlFor="email">E-mail</label>
            <input
            type="email"
            id='email'
            onChange={event=> setEmail(event.target.value)}
            placeholder='Ex: pedro@gmail.com'
            required
            value={email}
        />
            <label htmlFor="telefone">Telefone</label>
            <input
            type="telefone"
            id='telefone'
            onChange={event=> setTelefone(event.target.value)}
            placeholder='Ex: 71 999185248'
            required
            value={telefone}
        />
        </form>
        </div>
    )
}