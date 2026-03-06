import { UsuarioModel } from "../models/UsuarioModel.js";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import jwt from "jsonwebtoken";


export class UsuarioController {
    static listarUsuarios(req, res) {
        try {
            const usuarios = UsuarioModel.listarUsuarios();
            if (!usuarios || usuarios.length === 0) {
                return res.status(404).json({ message: "Nenhum usuário encontrado" });
            }
            res.status(200).json({ msg: "Usuários encontrados com sucesso", solicitante: usuarios.nome, usuarios });
        } catch (error) {
            res.status(500).json({
                message: "Erro ao listar usuários",
                error: error.message
            });

        }
    }
    static async criarUsuario(req, res) {
        try {
            const { nome, email, senha } = req.body;

            if (!nome || !email || !senha) {
                return res.status(400).json({
                    message: "Nome, email e senha são obrigatórios"
                });
            }

            const senhaHash = await bcrypt.hash(
                senha,
                Number(process.env.SALT)
            );

            const novoUsuario = {
                id: uuidv4(),
                nome,
                email,
                senha: senhaHash
            };

            const usuarioCriado = UsuarioModel.criarUsuario(novoUsuario);

            if (!usuarioCriado) {
                return res.status(500).json({
                    message: "Falha ao criar usuário"
                });
            }

            return res.status(201).json({
                message: "Usuário criado com sucesso",
                usuario: usuarioCriado
            });

        } catch (error) {
            return res.status(500).json({
                message: "Erro ao criar usuário",
                error: error.message
            });
        }
    }
    static async login(req, res) {
        try {
            const { email, senha } = req.body;
            if (!email || !senha) {
                return res.status(400).json({ message: "Email e senha são obrigatórios" });
            }
            const usuario = UsuarioModel.listarUsuarios().find(u => u.email === email);
            if (!usuario) {
                return res.status(400).json({ message: "Usuário não encontrado" });
            }
            const senhaValida = await bcrypt.compare(senha, usuario.senha);
            if (!senhaValida) {
                return res.status(400).json({ message: "Senha ou email inválida" });
            }

            //gerar um token JWT
            const token = jwt.sign(
                { id: usuario.id, email: usuario.email, nome: usuario.nome }, //Informações do usuário que serão codificadas no token
                process.env.JWT_SECRET, //Chave secreta para assinar o token
                { expiresIn: '1h' } //Tempo de expiração do token
            );

            
            res.status(200).json({ message: "Login realizado com sucesso", usuario: usuario.nome, token });
        } catch (error) {
            res.status(500).json({ message: "Erro ao realizar login", error: error.message });
        }
    }

    static buscarPorId(req, res) {
        try {
            const { id } = req.params;
            const usuario = UsuarioModel.buscarPorId(id);
            if (!usuario) {
                return res.status(404).json({ message: "Usuário não encontrado com esse ID" });
            }
            res.status(200).json({ message: "Usuário encontrado com sucesso", usuario });
        } catch (error) {
            res.status(500).json({ message: "Erro ao buscar usuário", error: error.message });
        }



    }

    static deletarUser(req, res) {
        try {
            const { id } = req.params;
            const sucesso = UsuarioModel.deletarUsuario(id);
            if (!sucesso) {
                return res.status(404).json({ message: "Usuário não encontrado para deletar" });
            }
            res.status(200).json({ message: "Usuário deletado com sucesso" });
        } catch (error) {
            res.status(500).json({ message: "Erro ao deletar usuário", error: error.message });
        }
    }

    static async atualizarUsuario(req, res) {
        try {
            const { id } = req.params;
            const { nome, email, senha } = req.body;
            if(!nome || !email || !senha){
                return res.status(400).json({message: "Nome, email e senha são obrigatórios"});
            }
            const senhaHash = await bcrypt.hash(senha, parseInt(process.env.SALT));
            const novosDados = {
                 nome: nome, 
                 email: email,
                 senha: senhaHash 
            };
            const usuarioAtualizado = UsuarioModel.atualizarUsuario(id, novosDados);
            if(!usuarioAtualizado){
                return res.status(404).json({message: "Nenhum usuário encontrado para atualizar"});
            }
            res.status(200).json({message: "Usuário atualizado com sucesso", usuario: usuarioAtualizado});
        } catch (error) {
            res.status(500).json({ message: "Erro ao atualizar usuário", error: error.message });
        }
    }
    static async atualizarParcialmente(req, res) {
        try {
            const { id } = req.params;
            const campos = {...req.body};
            if(!campos){
                return res.status(400).json({message: "Nenhum campo foi fornecido para atualização"});
            }
            if(campos.senha){
                campos.senha = await bcrypt.hash(campos.senha, parseInt(process.env.SALT));
            }
            const usuarioAtualizado = UsuarioModel.atualizarUsuario(id, campos);
            if(!usuarioAtualizado){
                return res.status(404).json({message: "Nenhum usuário encontrado para atualizar"});
            }
            res.status(201).json({message: "Usuário atualizado com sucesso", usuario: usuarioAtualizado});
        } catch (error) {
            res.status(500).json({ message: "Erro ao atualizar usuário parcialmente", error: error.message });
        }
    }
}