// Loading Screen
window.addEventListener('load', function() {
    setTimeout(() => {
        document.getElementById('loadingScreen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loadingScreen').style.display = 'none';
        }, 500);
    }, 1500);
});

// Custom Cursor
const cursor = document.getElementById('cursor');
const trails = [];

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Create trail effect
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.remove();
    }, 300);
});

// Floating Particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = window.innerHeight + 'px';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 6000);
    }, 300);
}

createParticles();

// Smooth Scrolling
function scrollToGames() {
    document.getElementById('games').scrollIntoView({ behavior: 'smooth' });
}

// Quiz Game
const quizData = [
    {
        question: "What is Harry Potter's middle name?",
        options: ["James", "John", "Joseph", "Jacob"],
        correct: 0
    },
    {
        question: "Which house does Luna Lovegood belong to?",
        options: ["Gryffindor", "Slytherin", "Ravenclaw", "Hufflepuff"],
        correct: 2
    },
    {
        question: "What is Voldemort's real name?",
        options: ["Tom Riddle", "Tom Marvolo Riddle", "Thomas Riddle", "Timothy Riddle"],
        correct: 1
    },
    {
        question: "What creature guards the entrance to the Gryffindor common room?",
        options: ["Dragon", "Phoenix", "Fat Lady", "Giant Spider"],
        correct: 2
    },
    {
        question: "What is the name of Hagrid's dragon?",
        options: ["Norbert", "Fluffy", "Aragog", "Buckbeak"],
        correct: 0
    }
];

let currentQuiz = 0;
let quizScore = 0;

function startQuiz() {
    const gameInterface = document.getElementById('quizGame');
    gameInterface.classList.add('active');
    currentQuiz = 0;
    quizScore = 0;
    showQuizQuestion();
}

function showQuizQuestion() {
    if (currentQuiz < quizData.length) {
        const question = quizData[currentQuiz];
        document.getElementById('quizQuestion').innerHTML = '<h5>' + question.question + '</h5>';
        
        let optionsHtml = '';
        question.options.forEach((option, index) => {
            optionsHtml += '<div class="option" onclick="selectAnswer(' + index + ')">' + option + '</div>';
        });
        
        document.getElementById('quizOptions').innerHTML = optionsHtml;
        document.getElementById('quizScore').innerHTML = 'Score: ' + quizScore + '/' + currentQuiz;
    } else {
        endQuiz();
    }
}

function selectAnswer(selected) {
    if (selected === quizData[currentQuiz].correct) {
        quizScore++;
    }
    currentQuiz++;
    setTimeout(showQuizQuestion, 500);
}

function endQuiz() {
    document.getElementById('quizQuestion').innerHTML = '<h5>Quiz Complete!</h5>';
    document.getElementById('quizOptions').innerHTML = '<p>Your final score: ' + quizScore + '/' + quizData.length + '</p>';
    
    setTimeout(() => {
        document.getElementById('quizGame').classList.remove('active');
    }, 3000);
}

// Memory Game
const memorySymbols = ['⚡', '🔮', '🧙‍♀️', '🦉', '📜', '🏰', '🗡️', '👑'];
let memoryCards = [];
let flippedCards = [];
let memoryMoves = 0;

function startMemoryGame() {
    const gameInterface = document.getElementById('memoryGame');
    gameInterface.classList.add('active');
    
    // Create card pairs
    memoryCards = [...memorySymbols, ...memorySymbols].sort(() => Math.random() - 0.5);
    flippedCards = [];
    memoryMoves = 0;
    
    createMemoryBoard();
}

function createMemoryBoard() {
    const board = document.getElementById('memoryBoard');
    board.innerHTML = '';
    
    memoryCards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.symbol = symbol;
        card.dataset.index = index;
        card.innerHTML = '?';
        card.onclick = () => flipCard(card, index);
        board.appendChild(card);
    });
    
    updateMemoryScore();
}

function flipCard(card, index) {
    if (flippedCards.length < 2 && !card.classList.contains('flipped')) {
        card.classList.add('flipped');
        card.innerHTML = card.dataset.symbol;
        flippedCards.push({ card, index });
        
        if (flippedCards.length === 2) {
            memoryMoves++;
            updateMemoryScore();
            
            setTimeout(() => {
                checkMemoryMatch();
            }, 1000);
        }
    }
}

function checkMemoryMatch() {
    const first = flippedCards[0];
    const second = flippedCards[1];
    
    if (first.card.dataset.symbol === second.card.dataset.symbol) {
        // Match found
        first.card.style.opacity = '0.5';
        second.card.style.opacity = '0.5';
        checkMemoryGameComplete();
    } else {
        // No match
        first.card.classList.remove('flipped');
        second.card.classList.remove('flipped');
        first.card.innerHTML = '?';
        second.card.innerHTML = '?';
    }
    
    flippedCards = [];
}

function checkMemoryGameComplete() {
    const allCards = document.querySelectorAll('#memoryBoard .card');
    const flippedCount = document.querySelectorAll('#memoryBoard .card.flipped').length;
    
    if (flippedCount === allCards.length) {
        setTimeout(() => {
            alert('Congratulations! You completed the memory game in ' + memoryMoves + ' moves!');
            document.getElementById('memoryGame').classList.remove('active');
        }, 500);
    }
}

function updateMemoryScore() {
    document.getElementById('memoryScore').innerHTML = 'Moves: ' + memoryMoves;
}

// Spell Game
const spells = [
    "Expelliarmus", "Lumos", "Nox", "Alohomora", "Expecto Patronum",
    "Avada Kedavra", "Crucio", "Imperio", "Stupefy", "Protego",
    "Wingardium Leviosa", "Accio", "Riddikulus", "Petrificus Totalus"
];

let currentSpell = '';
let spellsCast = 0;
let spellTimeLeft = 30;
let spellTimer;

function startSpellGame() {
    const gameInterface = document.getElementById('spellGame');
    gameInterface.classList.add('active');
    
    spellsCast = 0;
    spellTimeLeft = 30;
    document.getElementById('spellInput').value = '';
    
    nextSpell();
    startSpellTimer();
    
    // Add event listener for spell input
    const input = document.getElementById('spellInput');
    input.onkeyup = checkSpell;
    input.focus();
}

function nextSpell() {
    currentSpell = spells[Math.floor(Math.random() * spells.length)];
    document.getElementById('spellPrompt').innerHTML = 'Cast: <span style="color: var(--golden); font-weight: bold;">' + currentSpell + '</span>';
    updateSpellScore();
}

function checkSpell() {
    const input = document.getElementById('spellInput');
    if (input.value.toLowerCase() === currentSpell.toLowerCase()) {
        spellsCast++;
        input.value = '';
        nextSpell();
        
        // Visual feedback
        input.style.borderColor = 'var(--emerald)';
        setTimeout(() => {
            input.style.borderColor = 'var(--golden)';
        }, 200);
    }
}

function startSpellTimer() {
    spellTimer = setInterval(() => {
        spellTimeLeft--;
        document.getElementById('spellTimer').innerHTML = 'Time: ' + spellTimeLeft + 's';
        
        if (spellTimeLeft <= 0) {
            endSpellGame();
        }
    }, 1000);
}

function endSpellGame() {
    clearInterval(spellTimer);
    alert('Time\'s up! You cast ' + spellsCast + ' spells correctly!');
    document.getElementById('spellGame').classList.remove('active');
}

function updateSpellScore() {
    document.getElementById('spellScore').innerHTML = 'Spells Cast: ' + spellsCast;
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.9)';
    }
});

// Add click effects to magical buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('magical-btn')) {
        // Create sparkle effect
        for (let i = 0; i < 6; i++) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.left = e.clientX + Math.random() * 100 - 50 + 'px';
            sparkle.style.top = e.clientY + Math.random() * 100 - 50 + 'px';
            sparkle.style.fontSize = Math.random() * 20 + 10 + 'px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.color = 'var(--golden)';
            sparkle.style.animation = 'float 2s ease-out forwards';
            document.body.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 2000);
        }
    }
});

// Photo upload functionality
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('heroPhoto').addEventListener('click', function() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const heroPhoto = document.getElementById('heroPhoto');
                    heroPhoto.style.backgroundImage = 'url(' + e.target.result + ')';
                    heroPhoto.style.backgroundSize = 'cover';
                    heroPhoto.style.backgroundPosition = 'center';
                    heroPhoto.innerHTML = '';
                };
                reader.readAsDataURL(file);
            }
        };
        input.click();
    });
});

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Add magical sound effects (optional)
function playMagicalSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (error) {
        console.log('Audio not supported');
    }
}

// Random magical quotes
const magicalQuotes = [
    "It is our choices that show what we truly are, far more than our abilities. - Albus Dumbledore",
    "Happiness can be found even in the darkest of times, if one only remembers to turn on the light. - Albus Dumbledore",
    "You're a wizard, Harry. - Hagrid",
    "After all this time? Always. - Severus Snape",
    "I solemnly swear I am up to no good. - The Marauder's Map",
    "Mischief managed. - The Marauder's Map",
    "It does not do to dwell on dreams and forget to live. - Albus Dumbledore",
    "Words are, in my not-so-humble opinion, our most inexhaustible source of magic. - Albus Dumbledore"
];

// Change quote periodically
setInterval(() => {
    const subtitle = document.querySelector('.hero-subtitle');
    if (subtitle) {
        const randomQuote = magicalQuotes[Math.floor(Math.random() * magicalQuotes.length)];
        subtitle.style.opacity = '0';
        setTimeout(() => {
            subtitle.textContent = randomQuote;
            subtitle.style.opacity = '1';
        }, 500);
    }
}, 10000);

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroPhoto = document.getElementById('heroPhoto');
    if (heroPhoto) {
        heroPhoto.style.transform = 'translateY(' + scrolled * 0.2 + 'px) rotate(' + scrolled * 0.05 + 'deg)';
    }
});

// Initialize tooltip functionality
document.addEventListener('DOMContentLoaded', function() {
    // Add tooltips to game cards
    const gameCards = document.querySelectorAll('.game-card h3');
    gameCards.forEach(card => {
        card.title = 'Click to play this magical game!';
    });
});

// Console welcome message
console.log(`
🧙‍♀️ Welcome to the Magical World! 🧙‍♀️

⚡ You've discovered the developer console! ⚡

🔮 This website is enchanted with:
- Interactive magical games
- Stunning animations
- Responsive design magic
- Pure CSS & JavaScript spells

✨ May your code be bug-free and your magic strong! ✨
`);