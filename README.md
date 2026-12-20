# WAVORA
WAVORA é uma plataforma de streaming musical moderna, criada para conectar pessoas através da música. Descubra artistas, explore gêneros, crie playlists, personalize seu perfil e aproveite uma experiência sonora única. Nossa missão é tornar a música mais acessível, conectando você aos sons que ama. WAVORA: Sinta o som. Viva a música.

# 🎵 WAVORA — Sua música, seu espaço

Uma plataforma de streaming musical desenvolvida para permitir que usuários descubram, ouçam e publiquem músicas. Cada usuário poderá criar sua própria conta, personalizar seu perfil e compartilhar suas produções musicais com outras pessoas.

## 🎯 Sobre o Projeto

O MUSIC PLATFORM é uma plataforma musical com catálogo público, reprodução de áudio e sistema de usuários.

O projeto tem como objetivo criar um espaço onde qualquer pessoa possa descobrir músicas e usuários cadastrados possam compartilhar seus próprios conteúdos musicais.

## ✨ Funcionalidades

- 🏠 Página inicial com apresentação da plataforma.
- 🔐 Sistema de cadastro e login.
- 👤 Perfil individual para cada usuário.
- 🎵 Catálogo público de músicas.
- ▶️ Reprodução de músicas diretamente no site.
- ⏸️ Controles de reprodução, pausa e volume.
- 📤 Envio de músicas pelos usuários cadastrados.
- 🖼️ Adição de capas e informações das músicas.
- 📚 Biblioteca musical.
- 🔎 Pesquisa de músicas e artistas.
- 📱 Interface responsiva para computadores e celulares.
- 🔒 Proteção das contas dos usuários.

## 🎧 Funcionamento da Plataforma

A plataforma terá dois tipos de acesso:

**Visitantes:**
- Acessar a página inicial.
- Explorar o catálogo musical.
- Pesquisar músicas.
- Ouvir músicas públicas.

**Usuários cadastrados:**
- Todas as funcionalidades dos visitantes.
- Criar e personalizar perfil.
- Adicionar músicas.
- Publicar capas e informações musicais.
- Organizar sua biblioteca.

## 🛠️ Tecnologias Utilizadas

- **HTML5:** estrutura das páginas.
- **CSS3:** aparência, animações e responsividade.
- **JavaScript:** interações e funcionalidades do frontend.
- **Node.js:** execução do servidor.
- **Express:** criação das rotas e APIs.
- **MySQL:** armazenamento dos usuários, músicas e informações.
- **Multer:** gerenciamento de uploads.
- **Bcrypt:** proteção das senhas.
- **JWT:** autenticação dos usuários.

## 📁 Estrutura dos Arquivos

```plaintext
MUSIC-PLATFORM/
│
├── FRONTEND/
│   ├── index.html
│   ├── login.html
│   ├── cadastro.html
│   ├── perfil.html
│   ├── biblioteca.html
│   ├── upload.html
│   │
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       ├── app.js
│       ├── login.js
│       ├── player.js
│       └── upload.js
│
├── BACKEND/
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   └── database/
│
└── package.json
```

### 📄 Descrição dos Arquivos

**FRONTEND:**
- `index.html`: página inicial e catálogo musical.
- `login.html`: tela de acesso dos usuários.
- `cadastro.html`: criação de novas contas.
- `perfil.html`: perfil individual dos usuários.
- `biblioteca.html`: músicas e biblioteca pessoal.
- `upload.html`: página de envio de músicas.

**CSS:**
- `style.css`: estilos gerais, cores, componentes e responsividade.

**JavaScript:**
- `app.js`: funcionalidades gerais e navegação.
- `login.js`: cadastro, login e autenticação.
- `player.js`: reprodução e controles musicais.
- `upload.js`: envio e gerenciamento de músicas.

**BACKEND:**
- `server.js`: inicialização do servidor.
- `routes/`: rotas da API.
- `controllers/`: processamento das funcionalidades.
- `database/`: conexão e gerenciamento do banco de dados.

## 🚀 Como Executar

### 1. Instalar as dependências

Abra o terminal na pasta principal do projeto e execute:

```bash
npm install
```

### 2. Configurar o banco de dados

Instale e configure o MySQL, crie o banco de dados e configure as credenciais no arquivo `.env`.

### 3. Iniciar o servidor

Execute:

```bash
node BACKEND/server.js
```

### 4. Acessar a plataforma

Abra o endereço local disponibilizado pelo servidor no navegador.

## 🎨 Identidade Visual

A plataforma terá uma interface moderna e profissional, com:

- Tema escuro.
- Detalhes em azul e roxo.
- Cards musicais modernos.
- Capas de álbuns.
- Player fixado na parte inferior.
- Navegação simples e intuitiva.

## 🔮 Melhorias Futuras

- 💎 Planos gratuitos e premium.
- 💳 Sistema de pagamentos e assinaturas.
- ❤️ Curtidas nas músicas.
- 🎶 Criação de playlists personalizadas.
- 👥 Seguir outros usuários e artistas.
- 📈 Ranking de músicas mais ouvidas.
- 🔔 Notificações.
- 📊 Estatísticas para artistas.
- 🏆 Músicas em destaque.
- 🔎 Recomendações personalizadas.

## 🔐 Segurança e Moderação

A plataforma deverá implementar:
- Senhas protegidas com criptografia hash.
- Autenticação de usuários.
- Validação dos arquivos enviados.
- Limites de tamanho e formatos de áudio.
- Proteção contra uploads maliciosos.
- Denúncia e remoção de conteúdos publicados sem autorização.

## 🎯 Objetivo do Projeto

O objetivo do MUSIC PLATFORM é desenvolver uma plataforma musical que permita a descoberta, reprodução e compartilhamento de músicas, oferecendo aos usuários um ambiente moderno para divulgar seus conteúdos.

O projeto também servirá como oportunidade de aprendizado e aplicação prática de desenvolvimento web, integração frontend e backend, banco de dados, autenticação e gerenciamento de arquivos.

## 📄 Licença

Projeto desenvolvido para fins educacionais e de desenvolvimento, podendo receber melhorias e novas funcionalidades durante sua evolução.

---

**MUSIC PLATFORM — Sua música, seu espaço! 🎧🚀**

*Descubra, compartilhe e viva a música.*
