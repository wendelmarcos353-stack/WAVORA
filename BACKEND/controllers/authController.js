
const db = require("../database/connection");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// CADASTRO
async function cadastrar(req, res) {
    try {
        let { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                mensagem: "Preencha todos os campos."
            });
        }

        nome = nome.trim();
        email = email.trim().toLowerCase();

        if (nome.length < 2 || nome.length > 100) {
            return res.status(400).json({
                mensagem: "Nome inválido."
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                mensagem: "E-mail inválido."
            });
        }

        if (senha.length < 8) {
            return res.status(400).json({
                mensagem: "A senha precisa ter pelo menos 8 caracteres."
            });
        }

        const [usuarios] = await db.execute(
            "SELECT id FROM usuarios WHERE email = ?",
            [email]
        );

        if (usuarios.length > 0) {
            return res.status(409).json({
                mensagem: "Este e-mail já está cadastrado."
            });
        }

        const senhaHash = await bcrypt.hash(senha, 12);

        const [resultado] = await db.execute(
            "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
            [nome, email, senhaHash]
        );

        return res.status(201).json({
            mensagem: "Cadastro realizado com sucesso!",
            usuario: {
                id: resultado.insertId,
                nome,
                email
            }
        });

    } catch (erro) {
        console.error("Erro no cadastro:", erro);

        return res.status(500).json({
            mensagem: "Erro interno ao cadastrar usuário."
        });
    }
}

// LOGIN
async function login(req, res) {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                mensagem: "Informe seu e-mail e sua senha."
            });
        }

        const emailNormalizado = email.trim().toLowerCase();

        const [usuarios] = await db.execute(
            "SELECT id, nome, email, senha FROM usuarios WHERE email = ?",
            [emailNormalizado]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({
                mensagem: "E-mail ou senha incorretos."
            });
        }

        const usuario = usuarios[0];

        const senhaCorreta = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaCorreta) {
            return res.status(401).json({
                mensagem: "E-mail ou senha incorretos."
            });
        }

        const token = jwt.sign(
            {
                id: usuario.id,
                email: usuario.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        return res.json({
            mensagem: "Login realizado com sucesso!",
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            }
        });

    } catch (erro) {
        console.error("Erro no login:", erro);

        return res.status(500).json({
            mensagem: "Erro interno ao fazer login."
        });
    }
}

module.exports = {
    cadastrar,
    login
};
