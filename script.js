// Global State
let cardData = {
    recipientName: '',
    message: '',
    senderName: '',
    themeColor: '#FF6B9D',
    backgroundType: 'gradient',
    musicURL: ''
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadFromURL();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    document.getElementById('themeColor').addEventListener('change', (e) => {
        cardData.themeColor = e.target.value;
        document.getElementById('colorValue').textContent = e.target.value;
    });

    document.getElementById('recipientName').addEventListener('input', (e) => {
        cardData.recipientName = e.target.value;
    });

    document.getElementById('message').addEventListener('input', (e) => {
        cardData.message = e.target.value;
    });

    document.getElementById('senderName').addEventListener('input', (e) => {
        cardData.senderName = e.target.value;
    });

    document.getElementById('backgroundType').addEventListener('change', (e) => {
        cardData.backgroundType = e.target.value;
    });

    document.getElementById('musicURL').addEventListener('input', (e) => {
        cardData.musicURL = e.target.value;
    });
}

// Preview Function
function previewBirthday() {
    if (!cardData.recipientName.trim()) {
        alert('Please enter the recipient\'s name');
        return;
    }

    // Update preview content
    document.getElementById('previewName').textContent = cardData.recipientName;
    document.getElementById('previewMessage').textContent = cardData.message || '🎉 Wishing you the happiest birthday!';
    document.getElementById('previewSender').textContent = `With love,\n${cardData.senderName || 'Your Friend'}`;

    // Apply theme color
    const bgColor = cardData.themeColor;
    const darkColor = adjustBrightness(bgColor, -20);
    document.getElementById('cardBackground').style.background = `linear-gradient(135deg, ${bgColor} 0%, ${darkColor} 100%)`;

    // Handle different background types
    const canvas = document.getElementById('confettiCanvas');
    if (cardData.backgroundType === 'particles') {
        createParticles(canvas, bgColor);
    } else if (cardData.backgroundType === 'solid') {
        document.getElementById('cardBackground').style.background = bgColor;
    }

    // Load music if provided
    if (cardData.musicURL) {
        const audio = document.getElementById('bgMusic');
        const source = document.getElementById('musicSource');
        source.src = cardData.musicURL;
        audio.load();
    }

    // Switch to preview mode
    document.getElementById('editorMode').classList.add('hidden');
    document.getElementById('previewMode').classList.remove('hidden');

    // Start confetti animation
    createConfetti(canvas, bgColor);
}

// Generate Shareable Link
function generateLink() {
    const params = new URLSearchParams({
        name: cardData.recipientName,
        message: cardData.message,
        sender: cardData.senderName,
        color: cardData.themeColor,
        bg: cardData.backgroundType,
        music: cardData.musicURL
    });

    const shareLink = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    document.getElementById('shareLink').value = shareLink;
    
    previewBirthday();
}

// Copy to Clipboard
function copyToClipboard() {
    const input = document.getElementById('shareLink');
    input.select();
    document.execCommand('copy');
    
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = '✅ Copied!';
    setTimeout(() => {
        btn.textContent = originalText;
    }, 2000);
}

// Back to Editor
function backToEditor() {
    document.getElementById('previewMode').classList.add('hidden');
    document.getElementById('editorMode').classList.remove('hidden');
}

// Load from URL Parameters
function loadFromURL() {
    const params = new URLSearchParams(window.location.search);
    
    if (params.has('name')) {
        cardData.recipientName = params.get('name');
        document.getElementById('recipientName').value = cardData.recipientName;
    }
    
    if (params.has('message')) {
        cardData.message = params.get('message');
        document.getElementById('message').value = cardData.message;
    }
    
    if (params.has('sender')) {
        cardData.senderName = params.get('sender');
        document.getElementById('senderName').value = cardData.senderName;
    }
    
    if (params.has('color')) {
        cardData.themeColor = params.get('color');
        document.getElementById('themeColor').value = cardData.themeColor;
        document.getElementById('colorValue').textContent = cardData.themeColor;
    }
    
    if (params.has('bg')) {
        cardData.backgroundType = params.get('bg');
        document.getElementById('backgroundType').value = cardData.backgroundType;
    }
    
    if (params.has('music')) {
        cardData.musicURL = params.get('music');
        document.getElementById('musicURL').value = cardData.musicURL;
    }

    // Auto-preview if parameters exist
    if (params.has('name')) {
        previewBirthday();
    }
}

// Confetti Animation
function createConfetti(canvas, color) {
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const confetti = [];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            width: Math.random() * 8 + 4,
            height: Math.random() * 8 + 4,
            opacity: Math.random() * 0.5 + 0.5,
            vx: Math.random() * 4 - 2,
            vy: Math.random() * 5 + 3,
            rotation: Math.random() * Math.PI * 2
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confetti.forEach((piece, index) => {
            piece.x += piece.vx;
            piece.y += piece.vy;
            piece.opacity -= 0.01;
            piece.rotation += 0.05;

            ctx.save();
            ctx.globalAlpha = piece.opacity;
            ctx.fillStyle = color;
            ctx.translate(piece.x, piece.y);
            ctx.rotate(piece.rotation);
            ctx.fillRect(-piece.width / 2, -piece.height / 2, piece.width, piece.height);
            ctx.restore();

            if (piece.opacity <= 0) {
                confetti.splice(index, 1);
            }
        });

        if (confetti.length > 0) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}

// Particle Background
function createParticles(canvas, color) {
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = [];

    for (let i = 0; i < 100; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2 + 1,
            vx: Math.random() * 1 - 0.5,
            vy: Math.random() * 1 - 0.5
        });
    }

    function animate() {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0) particle.x = canvas.width;
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = canvas.height;
            if (particle.y > canvas.height) particle.y = 0;

            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// Adjust Brightness Function
function adjustBrightness(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.max(0, Math.min(255, (num >> 16) + amt));
    const G = Math.max(0, Math.min(255, (num >> 8 & 0x00FF) + amt));
    const B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));

    return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}

// Download Card as Image
async function downloadCard() {
    const card = document.getElementById('birthdayCard');
    
    try {
        // Using html2canvas library (needs to be added to index.html)
        const canvas = await html2canvas(card);
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = `birthday-${cardData.recipientName || 'wish'}.png`;
        link.click();
    } catch (error) {
        alert('To download the card, please use the browser print function (Ctrl+P / Cmd+P) and save as PDF');
    }
}
