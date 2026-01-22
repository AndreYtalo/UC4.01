import { UsuarioModel } from "../../models/usuario/UsuarioModel.js";

export class UsuarioController {
    
    static listarUsuarios(req, res) {
        try {
            const usuarios = UsuarioModel.listarUsuarios();
            if (usuarios.length === 0) {
                res.status(404).json({ msg: "Nenhum usuário encontrado." });
                return
            }
            res.status(200).json({ msg: "usuários Encontrados", usuarios: usuarios });
        } catch (error) {
            return res.status(500).json({ msg: "Erro ao listar usuários.", erro: error.message });
        }


        
    }

    static criarUsuario(req, res) {
        try {
            const { nome, email, telefone } = req.body;
            if(!nome || !email || !telefone) {
                res.status(400).json({ msg: "Nome, email e telefone são obrigatórios." });
                return;
            }
            const novoUsuario = UsuarioModel.criarUsuario(nome, email, telefone);
            res.status(201).json({ msg: "Usuário criado com sucesso.", usuario: novoUsuario });

        } catch (error) {
            return res.status(500).json({ msg: "Erro ao criar usuário.", erro: error.message });
        }


    }

    static buscarUsuarioPorId(req, res) {
        try {
            const { id } = req.params;
            const usuario = UsuarioModel.buscarUsuarioPorId(id);
            if (!usuario) {
                return res.status(404).json({ msg: "Usuário não encontrado." });
            }
            res.status(200).json({ msg: "Usuário encontrado.", usuario: usuario });
        } catch (error) {
            return res.status(500).json({ msg: "Erro ao buscar usuário.", erro: error.message });
        }
    }

    static buscarUsuarioPorEmail(req, res) {
        try {
            const { email } = req.params;
            const usuario = UsuarioModel.buscarUsuarioPorEmail(email);
            if (!usuario) {
                return res.status(404).json({ msg: "Usuário não encontrado." });
            }
            res.status(200).json({ msg: "Usuário encontrado.", usuario: usuario });
        } catch (error) {
            return res.status(500).json({ msg: "Erro ao buscar usuário.", erro: error.message });
        }
    }

    static atualizarUsuario(req, res) {
        try {
            const { id } = req.params;
            const { nome, email, telefone } = req.body;
            if(!nome || !email || !telefone) {
                return res.status(400).json({ msg: "Nome, email e telefone são obrigatórios." });
            }
            const usuario = UsuarioModel.buscarUsuarioPorId(id);
            if (!usuario) {
                return res.status(404).json({ msg: "Usuário não encontrado." });
            }
            const usuarioAtualizado = UsuarioModel.atualizarUsuario(id, nome, email, telefone);
            res.status(200).json({ msg: "Usuário atualizado com sucesso.", usuario: usuarioAtualizado });
        } catch (error) {
            return res.status(500).json({ msg: "Erro ao atualizar usuário.", erro: error.message });
        }
    }

    static deletarUsuario(req, res) {
        try {
            const { id } = req.params;
            const usuario = UsuarioModel.buscarUsuarioPorId(id);
            if (!usuario) {
                return res.status(404).json({ msg: "Usuário não encontrado." });
            }
            UsuarioModel.deletarUsuario(id);
            res.status(200).json({ msg: "Usuário deletado com sucesso." });
        } catch (error) {
            return res.status(500).json({ msg: "Erro ao deletar usuário.", erro: error.message });
        }
    }
}