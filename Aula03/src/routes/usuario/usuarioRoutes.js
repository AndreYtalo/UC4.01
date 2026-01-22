import express from 'express';
import { UsuarioController } from '../../controllers/usuario/UsuarioController.js';

const router = express.Router();

//Rota para listar usuários
router.get('/usuarios', UsuarioController.listarUsuarios);

//Rota para buscar usuário por ID
router.get ('/usuarios/:id', UsuarioController.buscarUsuarioPorId);

//Rota para buscar usuário por email
router.get('/usuarios/email/:email', UsuarioController.buscarUsuarioPorEmail);

//Rota para criar um novo usuário
router.post('/usuarios', UsuarioController.criarUsuario);

//Rota para atualizar um usuário
router.put('/usuarios/:id', UsuarioController.atualizarUsuario);

//Rota para deletar um usuário
router.delete('/usuarios/:id', UsuarioController.deletarUsuario);

export default router;
