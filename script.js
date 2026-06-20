const resultado = document.getElementById('resultado');
const yourScoreSpan = document.getElementById('your-score-span');
const machineScoreSpan = document.getElementById('machine-score-span');

let playerScore = 0;
let machineScore = 0;

// Obter escolha da máquina
const playMachine = () => {
    const choices = ['pedra', 'papel', 'tesoura'];
    const randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
};

// Determinar vencedor
const playTheGame = (humanChoice, machineChoice) => {
    if (humanChoice === machineChoice) {
        resultado.textContent = "🤝 Empate!";
        resultado.className = 'tie';
    } else if (
        (humanChoice === 'pedra' && machineChoice === 'tesoura') ||
        (humanChoice === 'papel' && machineChoice === 'pedra') ||
        (humanChoice === 'tesoura' && machineChoice === 'papel')
    ) {
        resultado.textContent = "🎉 Você venceu!";
        resultado.className = 'win';
        playerScore++;
        yourScoreSpan.textContent = playerScore;
    } else {
        resultado.textContent = "😢 A máquina venceu!";
        resultado.className = 'lose';
        machineScore++;
        machineScoreSpan.textContent = machineScore;
    }
};

// Jogar
const playHuman = (humanChoice) => {
    const machineChoice = playMachine();
    console.log(`Humano: ${humanChoice} | Máquina: ${machineChoice}`);
    playTheGame(humanChoice, machineChoice);
};

// Adicionar eventos aos botões
document.querySelectorAll('button[data-choice]').forEach(button => {
    button.addEventListener('click', () => {
        playHuman(button.dataset.choice);
    });
});

