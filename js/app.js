
const musicas = [
    {
        id: 1,
        titulo: "Noite de Neon",
        artista: "Artista desconhecido",
        icone: "🌌",
        cor: "linear-gradient(135deg, #5936a8, #17152e)"
    },
    {
        id: 2,
        titulo: "Electric Dreams",
        artista: "Digital Sound",
        icone: "⚡",
        cor: "linear-gradient(135deg, #175c89, #17152e)"
    },
    {
        id: 3,
        titulo: "Purple Sky",
        artista: "Future Music",
        icone: "🌆",
        cor: "linear-gradient(135deg, #a13a94, #271c42)"
    },
    {
        id: 4,
        titulo: "Deep Space",
        artista: "Unknown Artist",
        icone: "🌠",
        cor: "linear-gradient(135deg, #245b72, #17152e)"
    }
];

const musicGrid = document.getElementById("musicGrid");
const searchInput = document.getElementById("searchInput");
const catalogCount = document.getElementById("catalogCount");
const emptyMessage = document.getElementById("emptyMessage");

function mostrarMusicas(lista) {
    musicGrid.innerHTML = "";

    catalogCount.textContent =
        lista.length + (lista.length === 1 ? " música" : " músicas");

    emptyMessage.style.display =
        lista.length === 0 ? "block" : "none";

    lista.forEach(musica => {
        const card = document.createElement("article");
        card.className = "music-card";

        const cover = document.createElement("div");
        cover.className = "music-cover";
        cover.style.background = musica.cor;
        cover.textContent = musica.icone;

        const titulo = document.createElement("h3");
        titulo.textContent = musica.titulo;

        const artista = document.createElement("p");
        artista.textContent = musica.artista;

        const botao = document.createElement("button");
        botao.className = "card-play";
        botao.textContent = "▶";
        botao.setAttribute("aria-label", "Selecionar " + musica.titulo);

        botao.addEventListener("click", () => {
            selecionarMusica(musica);
        });

        card.append(cover, titulo, artista, botao);
        musicGrid.appendChild(card);
    });
}

searchInput.addEventListener("input", () => {
    const pesquisa = searchInput.value.toLowerCase().trim();

    const filtradas = musicas.filter(musica =>
        musica.titulo.toLowerCase().includes(pesquisa) ||
        musica.artista.toLowerCase().includes(pesquisa)
    );

    mostrarMusicas(filtradas);
});

mostrarMusicas(musicas);
1