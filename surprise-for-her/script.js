let openedGifts = 0;
const totalGifts = 4;

function startSurprise() {
    document.getElementById('welcome-screen').classList.remove('active');
    document.getElementById('gifts-screen').classList.add('active');
    
    // Simple confetti effect
    confettiRain();
}

function openGift(num) {
    const gift = event.target;
    if (gift.classList.contains('opened')) return;
    
    gift.classList.add('opened');
    document.getElementById('message' + num).style.display = 'block';
    
    setTimeout(() => {
        document.getElementById('message' + num).style.display = 'none';
    }, 4000);
    
    openedGifts++;
    if (openedGifts === totalGifts) {
        document.getElementById('final-btn').style.display = 'block';
    }
}

function showWish() {
    document.getElementById('gifts-screen').classList.remove('active');
    document.getElementById('wish-screen').classList.add('active');
    confettiRain();
}

// Click anywhere on welcome screen to start
document.getElementById('welcome-screen').addEventListener('click', startSurprise);

// Simple confetti function
function confettiRain() {
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.innerHTML = ['❤️','🎉','✨','🌟','🎈'][Math.floor(Math.random()*5)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.fontSize = '2rem';
        confetti.style.pointerEvents = 'none';
        confetti.style.animation = 'fall 4s linear forwards';
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 4000);
    }
}

// Add fall animation in CSS (tu styles.css ke end mein ye add kar dena)
const style = document.createElement('style');
style.innerHTML = `
@keyframes fall {
    to {
        transform: translateY(100vh) rotate(720deg);
    }
}`;
document.head.appendChild(style);