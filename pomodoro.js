let tempoRestante = 25 * 60; // 25 minutos em segundos
let timerId = null;
let emModoFoco = true;

// Captura os elementos do seu HTML pelos IDs corretos
const timerDisplay = document.getElementById('timer');
const statusTexto = document.getElementById('status');
const botaoStart = document.getElementById('start');
const botaoPause = document.getElementById('pause');
const botaoReset = document.getElementById('reset');

function atualizarInterface() {
    const minutos = Math.floor(tempoRestante / 60);
    const segundos = tempoRestante % 60;
    timerDisplay.textContent = `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
}

function iniciarTimer() {
    if (timerId !== null) return; 

    timerId = setInterval(() => {
        if (tempoRestante > 0) {
            tempoRestante--;
            atualizarInterface();
        } else {
            alternarModo();
        }
    }, 1000);
}

function pausarTimer() {
    clearInterval(timerId);
    timerId = null;
}

function reiniciarTimer() {
    pausarTimer();
    tempoRestante = emModoFoco ? 25 * 60 : 5 * 60;
    atualizarInterface();
}

function alternarModo() {
    pausarTimer();
    emModoFoco = !emModoFoco;

    if (emModoFoco) {
        tempoRestante = 25 * 60;
        statusTexto.textContent = "Hora de Focar!";
        document.body.style.background = "#d95550"; 
    } else {
        tempoRestante = 5 * 60;
        statusTexto.textContent = "Hora do Descanso!";
        document.body.style.background = "#4c91ad"; 
    }
    
    alert(emModoFoco ? "De volta ao trabalho!" : "Faça uma pausa!");
    atualizarInterface();
}

// Ativa os cliques nos botões
botaoStart.addEventListener('click', iniciarTimer);
botaoPause.addEventListener('click', pausarTimer);
botaoReset.addEventListener('click', reiniciarTimer);

// Atualiza a tela assim que carrega
atualizarInterface();
