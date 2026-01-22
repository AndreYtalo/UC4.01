import { usuarios } from "../../data/banco.js";
export class UsuarioModel {
    static listarUsuarios() {
        return usuarios;
    }
    static buscarUsuarioPorId(id) {
        return usuarios.find(u => u.id === parseInt(id));
    }
    static buscarUsuarioPorEmail(email) {
        return usuarios.find(u => u.email === email);
    }
    static criarUsuario(nome, email, telefone) {
        const novoUsuario = {
            id: usuarios.length + 1,
            nome: nome,
            email: email,
            telefone: telefone
        };
        usuarios.push(novoUsuario);
        return novoUsuario;

    }
    static atualizarUsuario(id, nome, email, telefone) {
        const index = usuarios.findIndex(u => u.id === parseInt(id));
        usuarios[index] = {
            id: parseInt(id),
            nome: nome,
            email: email,
            telefone: telefone
        };
        return usuarios[index];
    }
    static deletarUsuario(id) {
        const index = usuarios.findIndex(u => u.id === parseInt(id));
        if (index !== -1) {
            usuarios.splice(index, 1);
            return true;
        }
        return false;
    }
}