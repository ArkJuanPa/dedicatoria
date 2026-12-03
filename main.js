const audio = document.querySelector("#cancion");
const lyrics = document.querySelector("#letra");
const openButton = document.querySelector("#abrir-sorpresa");
const startTime = 114;

// La referencia del coro entra en 121.47 s y el MP3 lo reproduce desde 114 s.
const lyricsOffset = 121.47 - startTime;
const lyricsDelay = 0.6;
const lines = [
  [121.47, "Gloria, si tú sabes que te quiero"],
  [125.37, "Que sin ti, mi amor, me muero"],
  [127.94, "Nunca dudes que te amo"],
  [130.87, "Nunca dudes que te extraño"],
  [136.98, "Que te amo"],
  [145.48, "Uh"],
  [151.03, "¡Oye!"],
  [154.73, "Tú y yo"],
  [156.38, "Por siempre, tú y yo"],
  [160.07, "Tú y yo"],
  [161.63, "Por siempre, tú y yo"],
  [165.37, "Desde que te conocí"],
  [168.02, "Sentí que mi cuerpo vibró de obsesión"],
  [170.66, "De ser tuyo para siempre"],
  [173.20, "Por siempre, cariño, por siempre, mi amor"],
  [175.98, "Tú y yo"],
  [177.53, "Por siempre, tú y yo (únicamente)"],
  [181.46, "Tú y yo (solamente tú)"],
  [182.86, "Por siempre, tú y yo"],
  [186.41, "Nunca dudes de mi amor"],
  [189.19, "Solo en ti pienso, cariño"],
  [191.93, "Nunca dudes, nunca dudes"],
  [194.72, "De mí, de mi cariño"],
  [218.77, "Quiéreme"],
  [220.02, "Quiéreme por siempre"],
  [222.64, "Mamita, dame tu calor"],
  [224.14, "Ámame"],
  [225.53, "Yo solo quiero ser de ti"],
  [228.09, "Negrita, por favor"],
  [229.49, "Quiéreme"],
  [230.79, "Tú sabes que tú, tú sabes que tú sabes"],
  [233.07, "Que yo he sido tuyo"],
  [234.86, "Ámame"],
  [236.13, "Es que yo no puedo"],
  [239.25, "Vivir sin ti"],
  [250.64, "Quiéreme"],
  [252.03, "Quiéreme"],
  [253.47, "Quiéreme, que tuyo siempre seré"],
  [255.98, "Por siempre"],
  [257.30, "Quiéreme"],
  [258.74, "Quiéreme, que tuyo siempre seré"],
  [261.21, "Para ti seré"],
  [262.88, "Quiéreme"],
  [264.26, "Quiéreme, que tuyo siempre seré"],
  [266.27, "Negrita linda"],
  [268.27, "Quiéreme"],
  [269.53, "Quiéreme, que tuyo siempre seré"],
  [272.20, "¡Oye!"],
];

function updateLyrics() {
  const time = audio.currentTime + lyricsOffset - lyricsDelay;
  const line = lines.findLast(([start]) => start <= time);
  const text = line && time < line[0] + 5 && !audio.error ? line[1] : "";

  if (lyrics.textContent !== text) lyrics.textContent = text;
  lyrics.hidden = !text;
}

function playSong() {
  if (audio.currentTime < startTime || audio.ended) {
    audio.currentTime = startTime;
  }
  audio.play().catch(() => {
    if (audio.error) updateLyrics();
  });
}

audio.addEventListener("loadedmetadata", () => {
  if (audio.duration <= startTime) {
    audio.autoplay = false;
    audio.pause();
    return;
  }

  audio.currentTime = startTime;
});

audio.addEventListener("error", updateLyrics);
audio.addEventListener("timeupdate", updateLyrics);
audio.addEventListener("seeked", updateLyrics);
audio.addEventListener("play", updateLyrics);
audio.addEventListener("ended", playSong);

if (document.body.classList.contains("mostrar-portada")) {
  openButton.addEventListener("click", (event) => {
    event.stopPropagation();
    document.body.classList.remove("mostrar-portada");
    document.querySelector("#dedicatoria").focus();
    playSong();
  }, { once: true });
} else {
  audio.autoplay = true;
  playSong();
}

document.addEventListener("click", () => {
  if (document.body.classList.contains("mostrar-portada")) return;
  if (audio.paused && !audio.error && !(audio.duration <= startTime)) playSong();
});
