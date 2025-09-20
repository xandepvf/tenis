document.addEventListener('DOMContentLoaded', () => {

    // --- BANCO DE DADOS DOS TÊNIS (COM CAMINHOS LOCAIS) ---
    const sneakers = [
        { id: 'air_jordan_1', name: 'Air Jordan 1', description: 'O ícone que começou tudo, um clássico do basquete.', imageUrl: 'images/air_jordan_1.jpg' },
        { id: 'air_force_1', name: 'Nike Air Force 1', description: 'Um clássico das ruas, conhecido por seu design robusto.', imageUrl: 'images/air_force_1.jpg' },
        { id: 'nike_dunk', name: 'Nike Dunk', description: 'Popular entre skatistas e amantes da moda urbana.', imageUrl: 'images/nike_dunk.jpg' },
        { id: 'adidas_superstar', name: 'Adidas Superstar', description: 'Famoso pela sua biqueira de borracha (shell toe).', imageUrl: 'images/adidas_superstar.jpg' },
        { id: 'adidas_samba', name: 'Adidas Samba', description: 'Um clássico do futsal que dominou a moda casual.', imageUrl: 'images/adidas_samba.jpg' },
        { id: 'stan_smith', name: 'Adidas Stan Smith', description: 'Design minimalista com o retrato do tenista na língua.', imageUrl: 'images/stan_smith.jpg' },
        { id: 'vans_old_skool', name: 'Vans Old Skool', description: 'O primeiro a ter a icônica "Sidestripe" lateral.', imageUrl: 'images/vans_old_skool.jpg' },
        { id: 'chuck_taylor', name: 'Converse Chuck Taylor', description: 'Um tênis centenário, símbolo de rebeldia e cultura.', imageUrl: 'images/chuck_taylor.jpg' },
        { id: 'new_balance_550', name: 'New Balance 550', description: 'Um modelo de basquete dos anos 80 que retornou com força.', imageUrl: 'images/new_balance_550.jpg' },
        { id: 'puma_suede', name: 'Puma Suede Classic', description: 'Um ícone da cultura hip-hop e dos b-boys.', imageUrl: 'images/puma_suede.jpg' },
        { id: 'reebok_club_c', name: 'Reebok Club C 85', description: 'Estilo clássico das quadras de tênis, simples e elegante.', imageUrl: 'images/reebok_club_c.jpg' },
        { id: 'asics_gel_lyte', name: 'ASICS GEL-Lyte III', description: 'Conhecido pela sua língua dividida e conforto.', imageUrl: 'images/asics_gel_lyte.jpg' },
        { id: 'salomon_xt6', name: 'Salomon XT-6', description: 'Um tênis de trilha que virou febre na moda urbana.', imageUrl: 'images/salomon_xt6.jpg' },
        { id: 'nike_air_max_90', name: 'Nike Air Max 90', description: 'Famoso pela sua janela de ar visível no calcanhar.', imageUrl: 'images/nike_air_max_90.jpg' },
        { id: 'yeezy_350', name: 'Adidas Yeezy 350', description: 'Design futurista com tecnologia Boost e cabedal de Primeknit.', imageUrl: 'images/yeezy_350.jpg' },
    ];

    // --- ÁRVORE DE DECISÃO (PERGUNTAS) ---
    const decisionTree = {
        1: { question: 'O tênis que você pensou é da marca Nike?', yes: 2, no: 8 },
        2: { question: 'É um modelo de cano alto (High-Top)?', yes: 'air_jordan_1', no: 3 },
        3: { question: 'Ele tem uma bolha de ar visível no calcanhar?', yes: 'nike_air_max_90', no: 4 },
        4: { question: 'É um modelo mais associado ao skate?', yes: 'nike_dunk', no: 'air_force_1' },
        8: { question: 'É da marca Adidas?', yes: 9, no: 12 },
        9: { question: 'Ele tem uma famosa biqueira de borracha na frente (shell toe)?', yes: 'adidas_superstar', no: 10 },
        10: { question: 'É um modelo de design futurista feito em colaboração com Kanye West?', yes: 'yeezy_350', no: 11 },
        11: { question: 'É um design minimalista, associado ao tenista Stan Smith?', yes: 'stan_smith', no: 'adidas_samba' },
        12: { question: 'É da marca Vans, famoso pela faixa lateral ("Sidestripe")?', yes: 'vans_old_skool', no: 13 },
        13: { question: 'É um modelo de cano alto da Converse?', yes: 'chuck_taylor', no: 14 },
        14: { question: 'É um tênis de trilha que virou moda (Salomon)?', yes: 'salomon_xt6', no: 15 },
        15: { question: 'É um modelo da New Balance que voltou da moda dos anos 80?', yes: 'new_balance_550', no: 16 },
        16: { question: 'É um clássico da Puma, feito de camurça (Suede)?', yes: 'puma_suede', no: 17 },
        17: { question: 'É um modelo da ASICS com a língua dividida?', yes: 'asics_gel_lyte', no: 'reebok_club_c' }
    };

    // --- ELEMENTOS DO DOM ---
    const screens = {
        start: document.getElementById('start-screen'),
        game: document.getElementById('game-screen'),
        result: document.getElementById('result-screen'),
        end: document.getElementById('end-screen'),
    };
    const imageGrid = document.getElementById('image-grid-container');
    const startButton = document.getElementById('start-button');
    const questionText = document.getElementById('question-text');
    const gameButtons = document.querySelectorAll('.game-button[data-answer]');
    
    const resultTitle = document.getElementById('result-title');
    const guessImage = document.getElementById('guess-image');
    const guessName = document.getElementById('guess-name');
    const guessDescription = document.getElementById('guess-description');
    const correctGuessButton = document.getElementById('correct-guess-button');
    const wrongGuessButton = document.getElementById('wrong-guess-button');

    const endMessage = document.getElementById('end-message');
    const playAgainButton = document.getElementById('play-again-button');
    const resetButtonGame = document.getElementById('reset-button-game');

    // --- ESTADO DO JOGO ---
    let currentQuestionId = 1;

    // --- FUNÇÕES ---
    function showScreen(screenName) {
        Object.values(screens).forEach(screen => screen.classList.remove('active'));
        screens[screenName].classList.add('active');
    }

    function populateImageGrid() {
        imageGrid.innerHTML = ''; 
        sneakers.forEach(sneaker => {
            const card = document.createElement('div');
            card.className = 'sneaker-card';
            card.innerHTML = `
                <img src="${sneaker.imageUrl}" alt="${sneaker.name}">
                <p>${sneaker.name}</p>
            `;
            imageGrid.appendChild(card);
        });
    }

    function startGame() {
        currentQuestionId = 1;
        showScreen('game');
        askQuestion(currentQuestionId);
    }
    
    function askQuestion(id) {
        questionText.textContent = decisionTree[id].question;
    }

    function handleAnswer(answer) {
        const nextStep = decisionTree[currentQuestionId][answer];
        if (typeof nextStep === 'number') {
            currentQuestionId = nextStep;
            askQuestion(currentQuestionId);
        } else {
            makeGuess(nextStep);
        }
    }

    function makeGuess(sneakerId) {
        const sneaker = sneakers.find(s => s.id === sneakerId);
        if (sneaker) {
            guessImage.src = sneaker.imageUrl;
            guessImage.alt = sneaker.name;
            guessName.textContent = sneaker.name;
            guessDescription.textContent = sneaker.description;
            showScreen('result');
        } else {
            endGame(false);
        }
    }

    function endGame(isWin) {
        endMessage.textContent = isWin ? "Eu sabia! Sou o melhor adivinhador de tênis." : "Ah, que pena! Parece que você me venceu desta vez.";
        showScreen('end');
    }

    function resetGame() {
        showScreen('start');
    }

    // --- EVENT LISTENERS ---
    startButton.addEventListener('click', startGame);
    gameButtons.forEach(button => {
        button.addEventListener('click', () => {
            handleAnswer(button.dataset.answer);
        });
    });
    correctGuessButton.addEventListener('click', () => endGame(true));
    wrongGuessButton.addEventListener('click', () => endGame(false));
    playAgainButton.addEventListener('click', resetGame);
    resetButtonGame.addEventListener('click', resetGame);

    // --- INICIALIZAÇÃO ---
    populateImageGrid();
    showScreen('start');
});