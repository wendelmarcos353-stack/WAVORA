
const audio = document.getElementById("audioPlayer");

const playBtn = document.getElementById("playBtn");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");

const progressBar = document.getElementById("progressBar");
const volumeBar = document.getElementById("volumeBar");

const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const playerCover = document.getElementById("playerCover");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const localAudio = document.getElementById("localAudio");

let musicaAtual = null;
let musicaIndex = -1;
let arquivoURL = null;

function selecionarMusica(musica) {
    musicaAtual = musica;
    musicaIndex = musicas.findIndex(m => m.id === musica.id);

    playerTitle.textContent = musica.titulo;
    playerArtist.textContent = musica.artista;
    playerCover.textContent = musica.icone;

    // As músicas de demonstração ainda não possuem áudio.
    // O usuário poderá selecionar um arquivo do computador.
    localAudio.click();
}

localAudio.addEventListener("change", () => {
    const arquivo = localAudio.files[0];

    if (!arquivo) return;

    if (arquivoURL) {
        URL.revokeObjectURL(arquivoURL);
    }

    arquivoURL = URL.createObjectURL(arquivo);
    audio.src = arquivoURL;

    audio.play()
        .then(() => {
            playBtn.textContent = "Ⅱ";
        })
        .catch(() => {
            alert("Não foi possível reproduzir este áudio.");
        });
});

playBtn.addEventListener("click", () => {
    if (!audio.src) {
        localAudio.click();
        return;
    }

    if (audio.paused) {
        audio.play();
        playBtn.textContent = "Ⅱ";
    } else {
        audio.pause();
        playBtn.textContent = "▶";
    }
});

audio.addEventListener("play", () => {
    playBtn.textContent = "Ⅱ";
});

audio.addEventListener("pause", () => {
    playBtn.textContent = "▶";
});

function formatarTempo(segundos) {
    if (!Number.isFinite(segundos)) return "0:00";

    const minutos = Math.floor(segundos / 60);
    const restante = Math.floor(segundos % 60);

    return `${minutos}:${String(restante).padStart(2, "0")}`;
}

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatarTempo(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;

    progressBar.value =
        (audio.currentTime / audio.duration) * 100;

    currentTime.textContent = formatarTempo(audio.currentTime);
});

progressBar.addEventListener("input", () => {
    if (!audio.duration) return;

    audio.currentTime =
        (progressBar.value / 100) * audio.duration;
});

volumeBar.addEventListener("input", () => {
    audio.volume = Number(volumeBar.value);
});

audio.volume = 0.7;

previousBtn.addEventListener("click", () => {
    if (musicaIndex > 0) {
        selecionarMusica(musicas[musicaIndex - 1]);
    }
});

nextBtn.addEventListener("click", () => {
    if (musicaIndex < musicas.length - 1) {
        selecionarMusica(musicas[musicaIndex + 1]);
    }
});

audio.addEventListener("ended", () => {
    if (musicaIndex < musicas.length - 1) {
        selecionarMusica(musicas[musicaIndex + 1]);
    } else {
        playBtn.textContent = "▶";
        progressBar.value = 0;
    }
});
