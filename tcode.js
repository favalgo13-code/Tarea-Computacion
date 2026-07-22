const title = [
    "Jueguitos de PC y musicas de estos",
    "[PAG.2]: Jueguitos de PC y musicas de estos",
    "[PAG.3]: Jueguitos de PC y musicas de estos",
    "[PAG.4]: Jueguitos de PC y musicas de estos"
]
const p1 = [
    "Últimamente jugué muchos juegos de PC(En su mayoría también disponibles en otros dispositivos) de autos o también un juego realista el cual se llama Quake II pero con Path Tracing(Obviamente lo juego con ayuda de DLSS porque si no sería imposible) y ya de por si me va a 70-90 FPS en 1080p. Bueno, ese no es el caso. Ahora, también me gusta estudiar o escuchar las musicas de los videojuegos, como también la de algunos juegos viejitos pero bueno, acá la biblia para la página 0_o Bueno, no sé por qué me estaba costando hacer algo tan sencillo, sinceramente, no entiendo xd. Ah, Al boton le hice copy-paste porque me dio un poco de flojera copiarlo manualmente, pero creo que entendí.",
    "Bueno, ahora voy a hablar detalladamente de los jueguitos que tengo, aunque el detalle sea más innecesario pero bueno. Para comenzar tenemos el maldito y queridísimamente polémico Roblox(o la @Rama), sinceramente este jueguito lo tengo porque sí pero bueno, ahí me pongo a jugar un jueugito de autos bien básico porque prefiero torturarme con eso antes que obtener el maldito Forza Horizon xdxd. Y bueno, también me descargué el Steam solo para obtener por primera vez un juego con Ray Tracing gratis pero obtuve uno con Path Tracing XDXDDXDX, que es el Quake II RTX, y como ya dije me va bien como el orto. Pero bueno, gente, para terminar cuenten los jueguitos del Google o simplemente el Super Mario Maker: World Engine(SMMWE, Fangame). Pero bueno, no tengo tantos jueguitos porque dentro de una plataforma tengo varios y en el google también, además de que no me los terminé todos. Pero bueno, acá termina la página 2, si querés seguir, viajá a la página 3 tocando Siguiente. XXDD",
    "Acá llegaste a la primer biblia, así que amiguito, a procrastinar. Tengo unos 180 Tracks en .mp3 todas descargadas del Khinsider, provenientes de juegos como Crash: Bandicoot(La primera trilogía original), Crash Bandicoot: The Wrath Of Cortex, Crash Twinsinaty, Nitro Kart, Tag Team Racing, Of The Titans y Mind Over Mutant, entre varios, juntos a algunos del Marrito ese, el Dúper Marlo Bobos, el XD. Pero de otra saga más no tengo. Las descargué en la mejor calidad posible(para ser mp3, porque 180 pistas pesan una banda, mp3 ahorra espacio) porque en varios álbumnes te ofrecían archivos en formato .FLAC pero la calidad era terrible y se re notaba, encima de juegos modernos. Por suerte, pude conseguir archivos de mejor calidad xdxd. Pero bueno, como a nadie le importa, en la siguiente página voy a hablar de algo más innesario todavía xd. Pero bueno, siguiendo, un dato pequeño que como siempre, nadie pidió, es que también descargué 5 pistas de canciones de Michael Jakson, en una página dudosa, pero que por suerte no tenían virus, y estaban completa las canciones sin calidad extraña, iguales o un 99.99% parecidas a las originales, así bien xdxdxdxdxd. Pero bueno, se escuchan bien eso es lo que necesito, además de que no me metan virus y sean las originales, se ve que no es tanto pedir, aunque sí, sé que tienen un Copyright altísimo, así que no las voy a usar nada más que solo para escuchar, pero bueno. Eso sí, también les digo que, está página va a ser la más simple que podrán apreciar en sus re-querisdísimas vidas, así que no le presten mucha atención e insultenme si ven algún error ortográfico bien hijuesumare' xxdxd. UN OSO WACHO.",
    "Acá voy a hacer un texto más cortito, simplemente les voy a decir que hago videitos en un editor conocido pero lleno de ratas ehh. Y eso, no tengo mucho más que mostrar, porque no es la gran cosa. Pero tengo guardados unos videos de hace unos meses, que les puse bastante esfuerzo, pero muestran también como cambiaron mis maneras de editar en un paso pequeño del tiempo xdxd. Bueno, espero este bien la página."
]
const img1 = [
    "files/Abarth_Image.png",
    "files/Porsche_Image.png",
    "files/Pininfarina_Image.png",
    "files/Zenvo_Image.png"
]
let index = 0;

function updContent(){
    document.getElementById("title").textContent = title[index];
    document.getElementById("p1").textContent = p1[index];
    document.getElementById("img1").src = img1[index];
}

document.getElementById("BotonSig").addEventListener("click", function() {
    index++;
    if (index >= p1.length){
        index = 0;
    }
    updContent();
})

document.getElementById("BotonAtrs").addEventListener("click", function() {
    index--;
    if (index < 0){
        index = p1.length - 1;
    }
    updContent();
})