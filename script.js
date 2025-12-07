// script.js
let hugCount = 0;
const hugBar = document.getElementById('hugBar');
const hugCountSpan = document.getElementById('hugCount');
const emojiContainer = document.getElementById('emojiContainer');
const cheerSound = document.getElementById('cheerSound');

function sendHug() {
    hugCount++;
    hugCountSpan.textContent = hugCount;
    
    // Animate progress bar
    const progress = Math.min(hugCount * 10, 100);
    hugBar.style.width = progress + '%';
    
    // Create floating emoji
    createFloatingEmoji('🤗');
    
    // Shake effect
    document.querySelector('.content').style.animation = 'shake 0.5s';
    setTimeout(() => {
        document.querySelector('.content').style.animation = '';
    }, 500);
}

// Cheer function (simple visual cheer since audio needs external file)
function playCheer() {
    // Multiple hearts animation
    for(let i = 0; i < 8; i++) {
        setTimeout(() => createFloatingEmoji('💖'), i * 200);
    }
    
    // Screen flash effect
    document.body.style.animation = 'flash 0.6s';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 600);
}

function createFloatingEmoji(emoji) {
    const emojiEl = document.createElement('div');
    emojiEl.className = 'emoji';
    emojiEl.textContent = emoji;
    emojiEl.style.left = Math.random() * 100 + '%';
    emojiEl.style.animationDuration = (Math.random() * 2 + 3) + 's';
    emojiContainer.appendChild(emojiEl);
    
    setTimeout(() => {
        emojiEl.remove();
    }, 5000);
}

// Add shake and flash animations via JS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    @keyframes flash {
        0%, 100% { background: linear-gradient(135deg, #ffeef8 0%, #f8d7e9 50%, #e8c7d9 100%); }
        50% { background: linear-gradient(135deg, #fff3f3, #ffe6f6); }
    }
`;
document.head.appendChild(style);

// Auto hugs every 10 seconds
setInterval(() => {
    if(hugCount < 10) {
        sendHug();
    }
}, 10000);

// Welcome hug
setTimeout(() => sendHug(), 1000);

function playCheer() {
    // Visual hearts
    for (let i = 0; i < 8; i++) {
        setTimeout(() => createFloatingEmoji('💖'), i * 200);
    }

    // Screen flash effect
    document.body.style.animation = 'flash 0.6s';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 600);

    // Play the full 4-minute song
    if (cheerSound) {
        cheerSound.currentTime = 0;
        cheerSound.play().catch(() => {
            // Some browsers might still block it if they think there's no user gesture
        });
    }
}
