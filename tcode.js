const p1 = [
    "Ultimamente jugue muchos juegos de PC(En su mayoria tambien disponibles en otros dispositivos) de autos o tambien un juego realista el cual se llama Quake II pero con Path Tracing(Obviamente lo juego con ayuda de DLSS porque si no seria imposible) y ya de por si me va a 70-90 FPS en 1080p. Bueno, ese no es el caso. Ahora, tambien me gusta estudiar o escuchar las musicas de los videojuegos, como tambien la de algunos viejitos pero bueno, aca la biblia para la pagina 0_o Bueno, no se por que me esta costando hacer algo tan sencillo, sinceramente, no entiendo xd. Ah, Al boton le hice copy-paste porque me dio un poco de flojera copiarlo manualmente, pero creo que entendi.",
    "Bueno. Sinceramente, aca encontraste el segundo texto, no hay nada en especial que se tenga que decir asi que bueno. Esto es una funcion de prueba, junto con el texto se alternan las imagenes en diferentes capturas que hice en un juego de autos dentro de una plataforma bastante chafa xd. Pero bueno, espero se pueda hacer algo util con estas capturas ademas de verses  aunque sea un poco descentes.",
    "Este es el tercer texto que aparece, que esta junto a la tercera imagen. Espero esten piolas cheeeee :-,",
    "Y aca tenes el cuarto el texto xdxd. Bueno, como no se que decir voy a tirar una data cualquiera como que tengo 180 pistas de audio .mp3 descargadas provenientes de jueguitos de Crash o de Mario, 5 pistas decargadas de MJ y 60+ de audios meme para videos junto con algunas imagenes. No te va a servir la data pero bueno xdxxd"
]
const img1 = [
    "files/Abarth_Image.png",
    "files/Porsche_Image.png",
    "files/Pininfarina_Image.png",
    "files/Zenvo_Image.png"
]
let index = 0;

function updContent(){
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