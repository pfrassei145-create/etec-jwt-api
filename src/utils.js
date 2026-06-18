//arquivo utilitario, onde eu guardo tudo que vou utilizar em mais de um lugar, para não ficar repetindo código.Sem utilizar o arquivo utils.js, eu teria que repetir o mesmo código em todos os lugares que eu precisasse utilizar a mesma função, o que não é uma boa prática. Além disso, caso eu precise alterar alguma coisa nessa função, eu teria que alterar em todos os lugares que ela foi utilizada, o que pode gerar erros e inconsistências no código. 
// Com o arquivo utils.js, eu posso alterar a função em um único lugar e todas as partes do código que utilizam essa função serão atualizadas automaticamente.
//vamos criar uma função para gerar o token, que será utilizada no arquivo auth.js, para não ficar repetindo o mesmo código em todos os lugares que precisarmos gerar um token.
import jwt from 'jsonwebtoken'  

export const generateToken = (playload) => {
    return jwt.sign(playload, process.env.JWT_SECRET, { 
        
        expiresIn: process.env.JWT_EXPIRES_IN ?? '1h',
    })
}

export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access negado. Token não informado' });
        
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        const message = err.name === 'TokenExpiredError' ? 'Token expired' : 'Invalid token';
        return res.status(403).json({ error: message });
    }
}