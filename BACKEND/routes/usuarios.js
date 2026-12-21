
const express = require("express");
const bcrypt = require("bcrypt");

const router = express.Router();
const db = require("../database/db");

// CADASTRAR USUÁRIO
router.post("/cadastro", async (req, res) => {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                mensagem: "Preencha todos os campos."
            });
        }

        if (senha.length < 8) {
            return res.status(400).json({
                mensagem: "A senha precisa ter pelo menos 8 caracteres."
            });
        }

        const [existente] = await db.execute(
            "SELECT id FROM usuarios WHERE email = ?",
            [email]
        );

        if (existente.length > 0) {
            return res.status(409).json({
                mensagem: "Este e-mail já está cadastrado."
            });
        }

        const senhaHash = await bcrypt.hash(senha, 12);

        await db.execute(
            "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
            [nome, email, senhaHash]
        );

        res.status(201).json({
            mensagem: "Usuário cadastrado com sucesso!"
        });

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao cadastrar usuário."
        });
    }
});

module.exports = router;
