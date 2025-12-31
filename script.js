// Elementos del DOM
const initialScreen = document.getElementById('initial-screen');
const mainScreen = document.getElementById('main-screen');
const startBtn = document.getElementById('start-btn');
const audioPlayer = document.getElementById('audio-player');
const lyricsContainer = document.getElementById('lyrics-text');

// Letras de la canción (extraídas del archivo)
const lyrics = [
    { text: "♫ ♫ ♫ ♫", time: 0.5 },
    { text: "Yo creo en muchas cosas que no he visto, y ustedes también, lo sé.", time: 5 },
    { text: "No se puede negar la existencia de algo palpado por mas etéreo que sea.", time: 11 },
    { text: "No hace falta exhibir una prueba de decencia de aquello que es tan verdadero.", time: 17 },
    { text: "El único gesto es creer o no.", time: 23 },
    { text: "Algunas veces hasta creer llorando.", time: 27 },
    { text: "Se trata de un tema incompleto porque le falta respuesta;", time: 32 },
    { text: "respuesta que alguno de ustedes, quizás, le pueda dar.", time: 37 },
    { text: "♫ ♫ ♫ ♫", time: 40 },
    { text: "♫ ♫ ♫ ♫", time: 43 },
    { text: "♫ ♫ ♫ ♫", time: 45 },
    { text: "Es un tema en technicolor para hacer algo útil del amor. Para todos nosotros, amén.", time: 46 },
    { text: "Oh, qué será, qué será", time: 54 },
    { text: "que anda suspirando por las alcobas,", time: 56 },
    { text: "que se oye susurrando en versos de trova,", time: 59 },
    { text: "que anda combinándonos preguntas locas,", time: 61 },
    { text: "que anda en las cabezas, anda en las bocas,", time: 64 },
    { text: "que anda ascendiendo por hartos huecos,", time: 66 },
    { text: "que están hablando alto en la bodega,", time: 68 },
    { text: "y grita en el mercado, qué cosa es esa?", time: 72 },
    { text: "Es la naturaleza, será, que será,", time: 75 },
    { text: "que no tiene certeza y nunca te da,", time: 78 },
    { text: "que no tiene concepto, y nunca tendrá,", time: 81 },
    { text: "que no tiene tamaño.", time: 83 },
    { text: "Oh, qué será, qué será", time: 86 },
    { text: "que vive en las ideas de esos amantes,", time: 88 },
    { text: "que cantan los poetas mas delirantes,", time: 91 },
    { text: "que juran los profetas emborrachados,", time: 94 },
    { text: "está en la romería de los mutilados,", time: 97 },
    { text: "está en la fantasía de los infelices,", time: 99 },
    { text: "está en el día a día de las meretrices,", time: 102 },
    { text: "en todos los bandidos y desvalidos,", time: 105 },
    { text: "En todos sus sentidos, será qué será,", time: 107 },
    { text: "que no tiene decencia y nunca tendrá,", time: 110 },
    { text: "que no tiene censura y nunca tendrá,", time: 113 },
    { text: "y le falta sentido.", time: 116 },
    { text: "♫ ♫ ♫ ♫", time: 118 },
    { text: "Oh, qué será, qué será", time: 122 },
    { text: "que ningún aviso podrá evitar,", time: 124 }, 
    { text: "que tampoco los presos puedan desafiar,", time: 127 },
    { text: "que todos los caminos tendrán que cruzar,", time: 129 },
    { text: "donde todos los signos van a consagrar,", time: 132 },
    { text: "y todos los niñitos a investigar,", time: 135 },
    { text: "y todos los destinos van a encontrar,", time: 138 },
    { text: "y el mismo Padre eterno que nunca fue allá,", time: 140 },
    { text: "al hombre nuevamente lo bendecirán", time: 143 },
    { text: "apagando al infierno su llama final,", time: 146 },
    { text: "porque no tiene caso volver a rodar", time: 149 },
    { text: "por la falta de juicio.", time: 152 },
    { text: "Ohhh, qué será", time: 155 },
    { text: "♫ ♫ ♫ ♫", time: 157 },
    { text: "♫ ♫ ♫ ♫", time: 160 },
    { text: "♫ ♫ ♫ ♫", time: 163 },
    { text: "Ohhh, qué será", time: 166 },
    { text: "♫ ♫ ♫ ♫", time: 170 },
    { text: "♫ ♫ ♫ ♫", time: 173 },
    { text: "♫ ♫ ♫ ♫", time: 175 },
    { text: "Ohhh, qué será", time: 177 },
    { text: "Que jura el profeta, canta el poeta, y están gritando en la maqueta,", time: 181 },
    { text: "Oh, qué será", time: 187 },
    { text: "Oh, qué será", time: 188 },
    { text: "Que me despierta por la noche, y me hace temblar, me hace llorar,", time: 192 },
    { text: "Oh, qué será", time: 198 },
    { text: "Son fantasmas, son los fantasmas, siento la puerta tocar tres veces,", time: 203 },
    { text: "Oh, quén será", time: 208 },
    { text: "Oh, qué será", time: 209 },
    { text: "Suspirando por las alcobas y susurrando versos de trova,", time: 215 },
    { text: "ponte a escuchar!", time: 219 },
    { text: "♫ ♫ ♫ ♫", time: 222 },
    { text: "♫ ♫ ♫ ♫", time: 230 },
    { text: "♫ ♫ ♫ ♫", time: 238 },
    { text: "Oh, qué será", time: 244 },
    { text: "No tiene tamaño, y es naturaleza, anda en las bocas y en las cabezas,", time: 248 },
    { text: "Oh, qué será", time: 254 },
    { text: "Todos los niñitos lo investigarán y ningún aviso lo podrá evitar,", time: 259 },
    { text: "Oh, qué será", time: 265 },
    { text: "En toda campana repicará, y el que está dormido despertará,", time: 270 },
    { text: "Oh qué será", time: 276 },
    { text: "Son fantasmas, son los fantasmas, siento la puerta tocar tres veces,", time: 279 },
    { text: "Oh qué será!!!", time: 286 },
    { text: " <3 Feliz Año Nuevo <3 ", time: 287 },
];

let currentLyricIndex = 0;
let lyricsInterval = null;


// Función para actualizar las letras
function updateLyrics() {
    const currentTime = audioPlayer.currentTime;
    
    // Encontrar la letra actual basada en el tiempo
    let newIndex = currentLyricIndex;
    
    // Buscar hacia adelante
    for (let i = currentLyricIndex; i < lyrics.length; i++) {
        if (lyrics[i].time <= currentTime) {
            newIndex = i;
        } else {
            break;
        }
    }
    
    // Buscar hacia atrás si es necesario
    if (newIndex === currentLyricIndex && currentTime < lyrics[currentLyricIndex].time) {
        for (let i = currentLyricIndex - 1; i >= 0; i--) {
            if (lyrics[i].time <= currentTime) {
                newIndex = i;
                break;
            }
        }
    }
    
    if (newIndex !== currentLyricIndex) {
        currentLyricIndex = newIndex;
        displayLyrics();
    }
}

// Función para mostrar las letras
function displayLyrics() {
    lyricsContainer.innerHTML = '';
    
    // Mostrar solo la letra actual
    const line = document.createElement('div');
    line.className = 'lyrics-line active';
    line.textContent = lyrics[currentLyricIndex].text;
    lyricsContainer.appendChild(line);
}

// Event listeners
startBtn.addEventListener('click', () => {
    // Cambiar de pantalla
    initialScreen.classList.remove('active');
    setTimeout(() => {
        mainScreen.classList.add('active');
        
        
        // Reproducir audio
        audioPlayer.play().catch(err => {
            console.error('Error al reproducir audio:', err);
            alert('Por favor, asegúrate de tener el archivo de audio en la carpeta assets/oh-que-sera.mp3');
        });
        
        // Iniciar actualización de letras
        lyricsInterval = setInterval(updateLyrics, 100);
    }, 500);
});

// Cuando el audio termine
audioPlayer.addEventListener('ended', () => {
    if (lyricsInterval) {
        clearInterval(lyricsInterval);
    }
});

// Inicializar volumen (70% por defecto)
audioPlayer.volume = 0.7;

