let stats = JSON.parse(localStorage.getItem('stats')) || {
    wins: 0,
    loses: 0,
    tie: 0
};

updateScores();

function userMove(move) {
    let compMove = computerMove();
    let res = '';
    if (move === 'Rock' && compMove === 'Scissor') {
        res = 'You win!';
    } else if (move === 'Paper' && compMove === 'Rock') {
        res = 'You win!';
    } else if (move === 'Scissor' && compMove === 'Paper') {
        res = 'You win!';
    } else if (move === compMove) {
        res = 'Tie!';
    } else {
        res = 'You lost!';
    }

    if (res === 'You win!') {
        stats.wins += 1;
    } else if (res === 'You lost!') {
        stats.loses += 1;
    } else if (res === 'Tie!') {
        stats.tie += 1;
    }

    localStorage.setItem('stats', JSON.stringify(stats));
    showResult(move, compMove, res);
    updateScores();
}

function computerMove() {
    let num = Math.random();
    if (num < 1 / 3) {
        return 'Rock';
    } else if (num < 2 / 3) {
        return 'Paper';
    } else {
        return 'Scissor';
    }
}

function showResult(player, computer, result) {
    const resultDiv = document.getElementById('result');
    resultDiv.textContent = `You chose ${player}. Computer chose ${computer}. ${result}`;
}

function updateScores() {
    document.getElementById('player-score').textContent = `Player: ${stats.wins}`;
    document.getElementById('computer-score').textContent = `Computer: ${stats.loses}`;
    document.getElementById('tie-score').textContent = `Tie: ${stats.tie}`;
}

// Add this function to reset scores and update UI
function resetGame() {
    stats = { wins: 0, loses: 0, tie: 0 };
    localStorage.setItem('stats', JSON.stringify(stats));
    updateScores();
    document.getElementById('result').textContent = '';
}