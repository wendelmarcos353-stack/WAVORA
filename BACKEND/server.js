
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const db = require("./database/connection");
const authRoutes = require("./routes/authRoutes");
const verificarToken = require("./middleware/authMiddleware");

const app = express();

app.use(helmet());

const origensPermitidas = [
    "http://127.0.0.1:5500",
    "http://localhost:5500"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || origensPermitidas.includes(origin)) {
            return callback(null, true);
        }

        callback(new Error("Origem não permitida pelo CORS."));
    }
}));

app.use(express.json({ limit: "10kb" }));

const limiteLogin = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-7",
    legacyHeaders: false
});

app.use("/api/auth", limiteLogin, authRoutes);

// Testar servidor
app.get("/", (req, res) => {
    res.json({
        mensagem: "MUSIC-PLATFORM API funcionando!"
    });
});

// Testar conexão com banco
app.get("/api/status", async (req, res) => {
    try {
        await db.query("SELECT 1");

        res.json({
            servidor: "Online",
            banco: "Conectado"
        });

    } catch (erro) {
        res.status(500).json({
            servidor: "Online",
            banco: "Desconectado"
        });
    }
});

// Rota de teste protegida
app.get("/api/usuario", verificarToken, (req, res) => {
    res.json({
        mensagem: "Autenticação válida!",
        usuario: req.usuario
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
