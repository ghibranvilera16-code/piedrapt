const playerScoreDisplay = document.getElementById('player-score');
const computerScoreDisplay = document.getElementById('computer-score');
const resultMessage = document.getElementById('result-message');
const playerDisplay = document.getElementById('player-display');
const computerDisplay = document.getElementById('computer-display');
const choiceButtons = document.querySelectorAll('.choice-btn');

let playerScore = 0;
let computerScore = 0;
const choices = ['piedra', 'papel', 'tijera'];

const getComputerChoice = () => {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
};

const determinarGanador = (eleccionJugador, eleccionComputadora) => {
    if (eleccionJugador === eleccionComputadora) {
        return 'empate';
    }

    if (
        (eleccionJugador === 'piedra' && eleccionComputadora === 'tijera') ||
        (eleccionJugador === 'papel' && eleccionComputadora === 'piedra') ||
        (eleccionJugador === 'tijera' && eleccionComputadora === 'papel')
    ) {
        return 'ganaste';
    }

    return 'perdiste';
};

const jugarJuego = (eleccionJugador) => {
    const eleccionComputadora = getComputerChoice();
    const resultado = determinarGanador(eleccionJugador, eleccionComputadora);

    playerDisplay.textContent = getEmoji(eleccionJugador) + ' ' + eleccionJugador.toUpperCase();
    computerDisplay.textContent = getEmoji(eleccionComputadora) + ' ' + eleccionComputadora.toUpperCase();
    
    resultMessage.classList.remove('ganaste', 'perdiste', 'empate');

    if (resultado === 'ganaste') {
        playerScore++;
        playerScoreDisplay.textContent = playerScore;
        resultMessage.textContent = '¡GANASTE! ' + eleccionJugador.toUpperCase() + ' vence a ' + eleccionComputadora.toUpperCase() + '.';
        resultMessage.classList.add('ganaste');
    } else if (resultado === 'perdiste') {
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
        resultMessage.textContent = 'PERDISTE. ' + eleccionComputadora.toUpperCase() + ' vence a ' + eleccionJugador.toUpperCase() + '.';
        resultMessage.classList.add('perdiste');
    } else {
        resultMessage.textContent = '¡EMPATE! Ambos eligieron ' + eleccionJugador.toUpperCase() + '.';
        resultMessage.classList.add('empate');
    }

    // Llamada a la función para registrar el mensaje
    Crearmensaje(resultado, eleccionJugador, eleccionComputadora);
};

choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
        const eleccionJugador = button.getAttribute('data-choice');
        jugarJuego(eleccionJugador);
    });
});

function getEmoji(eleccion) {
    if (eleccion === 'piedra') return '✊🏻';
    if (eleccion === 'papel') return '📄';
    if (eleccion === 'tijera') return '✂️';
    return '';
}

resultMessage.textContent = '¡Elige tu arma!';

function Crearmensaje(resultado, eleccionJugador, eleccionComputadora) {
    let sectionmensaje = document.getElementById('historico');
    let parrafo = document.createElement('p');
    parrafo.textContent = 'Jugador eligió ' + eleccionJugador + ' y CPU eligió ' + eleccionComputadora + ' - ' + resultado.toUpperCase();
    sectionmensaje.appendChild(parrafo); 
}
