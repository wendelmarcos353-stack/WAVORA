
const API_URL = "http://localhost:3000/api/auth";

// Elementos das telas
const loginForm = document.getElementById("loginForm");
const cadastroForm = document.getElementById("cadastroForm");

const mensagem = document.getElementById("mensagem");

// Mostrar mensagens
function mostrarMensagem(texto, sucesso = false) {
    mensagem.textContent = texto;
    mensagem.style.color = sucesso ? "#4ade80" : "#ff7777";
}


// CADASTRO
if (cadastroForm) {
    cadastroForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;

        const botao = document.getElementById("cadastroButton");

        botao.disabled = true;
        botao.textContent = "Criando conta...";

        try {
            const resposta = await fetch(`${API_URL}/cadastro`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nome,
                    email,
                    senha
                })
            });

            const dados = await resposta.json();

            if (!resposta.ok) {
                throw new Error(dados.mensagem || "Erro no cadastro.");
            }

            mostrarMensagem(
                "Conta criada! Redirecionando para o login...",
                true
            );

            cadastroForm.reset();

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);

        } catch (erro) {
            mostrarMensagem(erro.message);

        } finally {
            botao.disabled = false;
            botao.textContent = "Criar minha conta";
        }
    });
}


// LOGIN
if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;

        const botao = document.getElementById("loginButton");

        botao.disabled = true;
        botao.textContent = "Entrando...";

        try {
            const resposta = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    senha
                })
            });

            const dados = await resposta.json();

            if (!resposta.ok) {
                throw new Error(dados.mensagem || "Erro ao entrar.");
            }

            localStorage.setItem("token", dados.token);

            localStorage.setItem(
                "usuario",
                JSON.stringify(dados.usuario)
            );

            mostrarMensagem(
                "Login realizado! Bem-vindo!",
                true
            );

            setTimeout(() => {
                window.location.href = "index.html";
            }, 1000);

        } catch (erro) {
            mostrarMensagem(erro.message);

        } finally {
            botao.disabled = false;
            botao.textContent = "Entrar na plataforma";
        }
    });
}
