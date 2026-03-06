import jwt from "jsonwebtoken";

//Função middleware para proteção de rotas
export function autenticarToken(req, res, next) {
    //Pegar o header Authorization (formato esperado: "Bearer <token>")
    const authHeader = req.headers['authorization']; //Pega o header Authorization
    //Extrair o token do header (remover "Bearer ")
    const token = authHeader && authHeader.split(' ')[1]; //verifica se authHeader existe e extrai o token
    //se não houver token, retorna 401 (não autorizado)
    if (!token) {
        return res.status(401).json({ message: "Acesso negado. Token não fornecido." });
    }

    try {
        //Verificar o token com a chave secreta
        const usuario = jwt.verify(token, process.env.JWT_SECRET);
        //adiciona os dados do usuário á requisição
        req.usuario = usuario;
        //continua para a próxima função da rota
        next();
    } catch (error) {
        // se o token for inválido ou expirado, retorna 403 (proibido)
        return res.status(403).json({ message: "Erro interno na autorização." }); 
    } 
}
            